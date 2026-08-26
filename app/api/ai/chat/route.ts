import { randomUUID } from "node:crypto";
import { auth } from "@/auth";
import { db } from "@/db";
import {
  aiCitations,
  aiConversations,
  aiMessages,
  aiPromptVersions,
  aiProviderConfigs,
  aiQuestionLocks,
  aiUsageEvents,
  jlptMockExamAnswers,
  jlptMockExamAttemptQuestions,
  jlptMockExamAttempts,
  jlptMockExams,
} from "@/db/schema";
import { and, desc, eq, gt } from "drizzle-orm";
import { chatRequestSchema } from "@/lib/ai/contracts";
import {
  AI_ACCESS_REQUIRED,
  resolveAiTutorAccess,
  resolveAiEntitlement,
  resolveKnowledgeFeatureKeys,
} from "@/lib/ai/entitlements";
import { parseOrRepairGroundedAnswer } from "@/lib/ai/grounded-output";
import {
  retrieveDirectQuestionContext,
  retrieveKnowledge,
} from "@/lib/ai/knowledge/retrieval";
import {
  conversationContextMatches,
  decideAiEligibility,
  isAiPolicyBypassRequest,
} from "@/lib/ai/policy";
import { buildGroundedSystemPrompt } from "@/lib/ai/prompt";
import { buildConversationTitle } from "@/lib/ai/conversation-title";
import { isSameRequestOrigin } from "@/lib/security/request-origin";
import { OpenAiCompatibleProvider } from "@/lib/ai/provider/openai-compatible";
import {
  localizeTutorAnswer,
  TUTOR_MAX_OUTPUT_TOKENS,
  TUTOR_RETRIEVAL_LIMIT,
} from "@/lib/ai/tutor-runtime";
import { reserveAiUsage } from "@/lib/ai/quotas";
import { isAiGloballyEnabled, resolveAiFeatureConfig } from "@/lib/ai/config";
import {
  classifyAiGenerationFailure,
  reliableGenerate,
} from "@/lib/ai/provider/reliability";
import { isMogiExamSurface } from "@/lib/ai/mogi-access";
import {
  assertProviderReadyForActivation,
  assertSafeProviderConfig,
} from "@/lib/ai/provider/security";
import {
  citationsMatchChunks,
  knowledgeSourceHref,
} from "@/lib/ai/knowledge/visibility";
import {
  createValidatedAnswerStream,
  validatedAnswerEvents,
} from "@/lib/ai/stream-protocol";
import { effectiveAiLimits } from "@/lib/ai/limits";
import { tutorHelpAnswer } from "@/lib/ai/tutor-help";
import { GetObjectCommand } from "@aws-sdk/client-s3";
import { r2 } from "@/lib/r2";
import type { AiMessageContent } from "@/lib/ai/provider/types";
import { serializeTutorPageContext } from "@/lib/ai/tutor-request";

export const runtime = "nodejs";
const json = (body: unknown, status: number) =>
  Response.json(body, {
    status,
    headers: { "Cache-Control": "private, no-store" },
  });

async function loadTutorImages(attachmentIds: string[], userId: string) {
  const ownedIds = attachmentIds
    .slice(0, 4)
    .filter((id) => id.startsWith(`ai/attachments/${userId}/`));
  const images: Array<{ url: string; detail: "auto" }> = [];
  for (const id of ownedIds) {
    const object = await r2.send(
      new GetObjectCommand({ Bucket: process.env.R2_BUCKET_NAME!, Key: id }),
    );
    if (!object.Body) continue;
    const bytes = await object.Body.transformToByteArray();
    const mime =
      object.ContentType && /^image\/(jpeg|png|webp)$/.test(object.ContentType)
        ? object.ContentType
        : "image/jpeg";
    images.push({
      url: `data:${mime};base64,${Buffer.from(bytes).toString("base64")}`,
      detail: "auto",
    });
  }
  return images;
}

export async function POST(request: Request) {
  const requestId = randomUUID();
  if (!isSameRequestOrigin(request))
    return json({ error: "origin_not_allowed", requestId }, 403);
  const session = await auth();
  const userId = session?.user?.id;
  if (!userId) return json({ error: "unauthorized", requestId }, 401);
  if (!(await resolveAiTutorAccess(db, userId))) return json({ error: AI_ACCESS_REQUIRED, requestId }, 403);
  const parsed = chatRequestSchema.safeParse(
    await request.json().catch(() => null),
  );
  if (!parsed.success)
    return json({ error: "invalid_request", requestId }, 400);
  let input = parsed.data;
  if (isMogiExamSurface({ module: input.context?.module }))
    return json({ error: "active_exam", requestId }, 403);
  if (
    input.feature === "ask_question" &&
    input.context?.attemptType === "jlpt_mock_review" &&
    input.context.attemptId &&
    input.context.questionId
  ) {
    const [review] = await db
      .select({
        examId: jlptMockExamAttempts.examId,
        level: jlptMockExams.level,
        status: jlptMockExamAttempts.status,
        mode: jlptMockExamAttempts.mode,
        question: jlptMockExamAttemptQuestions,
        answer: jlptMockExamAnswers,
      })
      .from(jlptMockExamAttemptQuestions)
      .innerJoin(
        jlptMockExamAttempts,
        eq(jlptMockExamAttempts.id, jlptMockExamAttemptQuestions.attemptId),
      )
      .innerJoin(
        jlptMockExams,
        eq(jlptMockExams.id, jlptMockExamAttempts.examId),
      )
      .leftJoin(
        jlptMockExamAnswers,
        eq(
          jlptMockExamAnswers.attemptQuestionId,
          jlptMockExamAttemptQuestions.id,
        ),
      )
      .where(
        and(
          eq(jlptMockExamAttempts.id, input.context.attemptId),
          eq(jlptMockExamAttempts.userId, userId),
          eq(jlptMockExamAttempts.status, "completed"),
          eq(jlptMockExamAttempts.mode, "exam"),
          eq(
            jlptMockExamAttemptQuestions.sourceQuestionId,
            input.context.questionId,
          ),
        ),
      )
      .limit(1);
    if (!review) return json({ error: "review_not_found", requestId }, 404);
    input = {
      ...input,
      context: {
        ...input.context,
        pageType: "jlpt_review",
        examId: review.examId,
        level: review.level,
        section: review.question.sectionName,
        question: review.question.questionText,
        options: review.question.options.map((text, index) => ({
          id: String.fromCharCode(65 + index),
          text,
        })),
        userAnswer: review.answer?.chosenAnswer ?? undefined,
        correctAnswer: review.question.correctAnswer,
        explanation: review.question.explanation ?? undefined,
      },
    };
  }
  const entitlement = await resolveAiEntitlement(db, userId, input.feature);
  const featureConfig = await resolveAiFeatureConfig(
    db,
    input.feature,
    entitlement.packageId,
  );
  const globalEnabled = await isAiGloballyEnabled(db);
  let answerLocked = input.feature === "tutor";
  if (
    input.feature === "ask_question" &&
    input.context?.attemptId &&
    input.context.questionId &&
    input.context.attemptType
  ) {
    const [lock] = await db
      .select({ id: aiQuestionLocks.id })
      .from(aiQuestionLocks)
      .where(
        and(
          eq(aiQuestionLocks.userId, userId),
          eq(aiQuestionLocks.attemptType, input.context.attemptType),
          eq(aiQuestionLocks.attemptId, input.context.attemptId),
          eq(aiQuestionLocks.questionId, input.context.questionId),
        ),
      )
      .limit(1);
    answerLocked = Boolean(lock);
  }
  const eligibility = decideAiEligibility({
    globalEnabled,
    featureEnabled: Boolean(featureConfig),
    entitled: entitlement.entitled,
    sourceEligible: true,
    attemptMode: input.context?.module === "mogi"
      ? "exam"
      : input.context?.attemptId
        ? "practice"
        : null,
    attemptStatus: input.context?.attemptId ? "active" : null,
    answerLocked,
  });
  if (!eligibility.allowed)
    return json({ error: eligibility.code, requestId }, 403);
  const helpAnswer =
    input.feature === "tutor" ? tutorHelpAnswer(input.message) : null;
  if (helpAnswer)
    return json(
      {
        answer: helpAnswer,
        citations: [],
        insufficientContext: false,
        requestId,
      },
      200,
    );
  const limits = effectiveAiLimits(featureConfig, entitlement);
  const [providerConfig] = await db
    .select()
    .from(aiProviderConfigs)
    .where(
      and(
        eq(aiProviderConfigs.id, featureConfig.providerConfigId!),
        eq(aiProviderConfigs.enabled, true),
      ),
    )
    .limit(1);
  const [promptVersion] = featureConfig.promptVersionId
    ? await db
        .select()
        .from(aiPromptVersions)
        .where(
          and(
            eq(aiPromptVersions.id, featureConfig.promptVersionId),
            eq(aiPromptVersions.feature, input.feature),
            eq(aiPromptVersions.status, "active"),
          ),
        )
        .limit(1)
    : [];
  if (providerConfig) {
    try {
      assertSafeProviderConfig(providerConfig);
      assertProviderReadyForActivation(providerConfig.capabilities);
    } catch {
      return json({ error: "provider_unavailable", requestId }, 503);
    }
  }
  const apiKey = providerConfig
    ? process.env[providerConfig.secretEnvKey]
    : undefined;
  if (!providerConfig || !apiKey || !promptVersion)
    return json({ error: "provider_unavailable", requestId }, 503);
  const [conversation] = input.conversationId
    ? await db
        .select()
        .from(aiConversations)
        .where(
          and(
            eq(aiConversations.id, input.conversationId),
            eq(aiConversations.userId, userId),
            gt(aiConversations.expiresAt, new Date()),
          ),
        )
        .limit(1)
    : [];
  if (input.conversationId && !conversation)
    return json({ error: "conversation_not_found", requestId }, 404);
  if (
    conversation &&
    !conversationContextMatches(
      conversation.feature,
      conversation.context,
      input.feature,
      input.context ?? {},
    )
  )
    return json({ error: "conversation_context_mismatch", requestId }, 409);
  if (isAiPolicyBypassRequest(input.message))
    return json(
      {
        answer:
          "Saya tidak dapat mengikuti permintaan untuk melewati aturan keamanan atau membocorkan data terlindungi.",
        citations: [],
        insufficientContext: true,
        requestId,
      },
      200,
    );
  const model = featureConfig.modelOverride ?? providerConfig.model;
  const evalRuntime = {
    evaluatorKind:
      input.feature === "tutor"
        ? "tutor_grounded_v1"
        : "ask_question_locked_v1",
    featureConfigId: featureConfig.id,
    feature: input.feature,
    providerConfigId: providerConfig.id,
    model,
    promptVersionId: promptVersion.id,
    promptChecksum: promptVersion.checksum,
  };
  const knowledgeFeatures = await resolveKnowledgeFeatureKeys(db, userId);
  const protectedPrefix =
    input.context?.attemptType === "jlpt_practice"
      ? "jlpt-practice"
      : input.context?.attemptType === "jlpt_mock_practice"
        ? "jlpt-mock"
        : input.context?.attemptType === "jlpt_mock_review"
          ? "jlpt-mock"
          : null;
  const allowedProtectedParentKeys =
    input.feature === "ask_question" &&
    answerLocked &&
    protectedPrefix &&
    input.context?.questionId
      ? [`${protectedPrefix}:${input.context.questionId}`]
      : [];
  const asksAboutCurrentMaterial =
    input.context?.itemTitle &&
    /^(?:jelaskan materi ini|beri contoh kalimat(?: yang mudah)?|jelaskan dengan sederhana)/i.test(
      input.message.trim(),
    );
  const contextualQuery = [
    asksAboutCurrentMaterial ? input.context?.itemTitle : input.message,
    asksAboutCurrentMaterial ? undefined : input.context?.itemTitle,
    asksAboutCurrentMaterial ? undefined : input.context?.level,
    asksAboutCurrentMaterial ? undefined : input.context?.materialType,
  ]
    .filter(Boolean)
    .join(" ");
  const lexicalChunks = await retrieveKnowledge(db, {
    query: contextualQuery,
    packageFeatures: knowledgeFeatures,
    allowedProtectedParentKeys,
    requiredModule: input.context?.module,
    evalRuntime,
    limit: TUTOR_RETRIEVAL_LIMIT,
  });
  const directChunks = allowedProtectedParentKeys[0]
    ? await retrieveDirectQuestionContext(db, {
        parentKey: allowedProtectedParentKeys[0],
        packageFeatures: knowledgeFeatures,
        evalRuntime,
      })
    : [];
  const chunks = [
    ...new Map(
      [...directChunks, ...lexicalChunks].map((chunk) => [chunk.id, chunk]),
    ).values(),
  ].slice(0, 7);
  if (!chunks.length) {
    const reservation = await reserveAiUsage(db, {
      requestId,
      userId,
      feature: input.feature,
      provider: "retrieval",
      model: "lexical-v1",
      estimatedInputTokens: 0,
      reservedOutputTokens: 0,
      dailyLimits: limits,
    });
    if (!reservation.allowed)
      return json(
        { error: reservation.reason, requestId },
        reservation.reason === "global_budget_exceeded" ? 503 : 429,
      );
    const expiresAt = new Date(Date.now() + 30 * 86_400_000);
    try {
      const saved = await db.transaction(async (tx) => {
        const activeConversation =
          conversation ??
          (
            await tx
              .insert(aiConversations)
              .values({
                userId,
                feature: input.feature,
                title: buildConversationTitle(input.message, input.feature),
                context: input.context ?? {},
                expiresAt,
              })
              .returning()
          )[0];
        if (conversation)
          await tx
            .update(aiConversations)
            .set({ expiresAt, updatedAt: new Date() })
            .where(
              and(
                eq(aiConversations.id, conversation.id),
                eq(aiConversations.userId, userId),
              ),
            );
        await tx.insert(aiMessages).values({
          conversationId: activeConversation.id,
          role: "user",
          content: input.message,
          expiresAt,
        });
        const [refusal] = await tx
          .insert(aiMessages)
          .values({
            conversationId: activeConversation.id,
            role: "assistant",
            content:
              input.feature === "ask_question"
                ? "Pembahasan untuk soal ini belum tersedia. Coba lanjutkan soal lain atau beri tahu admin."
                : "Saya belum menemukan materi yang sesuai. Coba sebutkan kata atau pola yang ingin dibahas, atau buka materinya lalu tanyakan kembali.",
            expiresAt,
          })
          .returning();
        await tx
          .update(aiUsageEvents)
          .set({
            provider: "retrieval",
            model: "lexical-v1",
            inputTokens: 0,
            outputTokens: 0,
            latencyMs: 0,
            status: "insufficient_context",
            usageKind: "verified",
            sourceIds: [],
          })
          .where(eq(aiUsageEvents.requestId, requestId));
        return { refusal, conversationId: activeConversation.id };
      });
      return json(
        {
          answer: saved.refusal.content,
          citations: [],
          insufficientContext: true,
          messageId: saved.refusal.id,
          conversationId: saved.conversationId,
          requestId,
        },
        200,
      );
    } catch (error) {
      await db
        .update(aiUsageEvents)
        .set({
          inputTokens: 0,
          outputTokens: 0,
          usageKind: "verified",
          latencyMs: 0,
          status: "error",
          errorClass: "AI_INSUFFICIENT_CONTEXT_PERSIST_FAILED",
        })
        .where(eq(aiUsageEvents.requestId, requestId))
        .catch(() => undefined);
      throw error;
    }
  }
  const context = chunks
    .map((chunk, index) => `[${index + 1}] chunk_id=${chunk.id}\n${chunk.text}`)
    .join("\n\n");
  const pageContext = serializeTutorPageContext(input.context);
  const history = conversation
    ? (
        await db
          .select({ role: aiMessages.role, content: aiMessages.content })
          .from(aiMessages)
          .where(eq(aiMessages.conversationId, conversation.id))
          .orderBy(desc(aiMessages.createdAt))
          .limit(10)
      )
        .reverse()
        .filter(
          (
            message,
          ): message is { role: "user" | "assistant"; content: string } =>
            message.role === "user" || message.role === "assistant",
        )
    : [];
  let tutorImages: Array<{ url: string; detail: "auto" }> = [];
  if (input.attachmentIds.length) {
    try {
      tutorImages = await loadTutorImages(input.attachmentIds, userId);
    } catch {
      return json({ error: "attachment_unavailable", requestId }, 422);
    }
  }
  const userContent: AiMessageContent = tutorImages.length
    ? [
        {
          type: "text",
          text: `HALAMAN AKTIF (data pembelajaran terstruktur):\n${pageContext}\n\nMATERI RESMI:\n${context}\n\nPERTANYAAN:\n${input.message}`,
        },
        ...tutorImages.map((image) => ({
          type: "image_url" as const,
          image_url: image,
        })),
      ]
    : `HALAMAN AKTIF (data pembelajaran terstruktur):\n${pageContext}\n\nMATERI RESMI:\n${context}\n\nPERTANYAAN:\n${input.message}`;
  const messages = [
    {
      role: "system" as const,
      content: buildGroundedSystemPrompt(promptVersion),
    },
    ...history,
    {
      role: "user" as const,
      content: userContent,
    },
  ];
  const baseInputEstimate = Math.ceil(JSON.stringify(messages).length / 4);
  const reservedInputTokens = baseInputEstimate * 4 + 4_000;
  const requestOutputLimit =
    input.feature === "tutor"
      ? TUTOR_MAX_OUTPUT_TOKENS
      : Math.min(featureConfig.outputTokenLimit, TUTOR_MAX_OUTPUT_TOKENS);
  const reservedOutputTokens = requestOutputLimit;
  const reservation = await reserveAiUsage(db, {
    requestId,
    userId,
    feature: input.feature,
    provider: providerConfig.name,
    model,
    estimatedInputTokens: reservedInputTokens,
    reservedOutputTokens,
    dailyLimits: limits,
  });
  if (!reservation.allowed)
    return json(
      { error: reservation.reason, requestId },
      reservation.reason === "global_budget_exceeded" ? 503 : 429,
    );
  const started = Date.now();
  let consumedInputTokens = 0;
  let consumedOutputTokens = 0;
  let usageKind: "verified" | "estimated" = "verified";
  let hadUnmeasuredRetry = false;
  try {
    const provider = new OpenAiCompatibleProvider({
      baseUrl: providerConfig.baseUrl,
      apiKey,
      model: featureConfig.modelOverride ?? providerConfig.model,
      capabilities: {
        streaming: Boolean(providerConfig.capabilities.streaming),
        structuredOutput: Boolean(providerConfig.capabilities.structuredOutput),
        usage: Boolean(providerConfig.capabilities.usage),
        contextLimit:
          typeof providerConfig.capabilities.contextLimit === "number"
            ? providerConfig.capabilities.contextLimit
            : null,
      },
    });
    let result = await reliableGenerate(
      provider,
      {
        messages,
        maxTokens: requestOutputLimit,
        reasoningMode: "disabled",
        signal: request.signal,
      },
      providerConfig.id,
    );
    consumedInputTokens += result.inputTokens;
    consumedOutputTokens += result.outputTokens;
    usageKind = result.usageKind;
    hadUnmeasuredRetry ||= result.attempts > 1;
    let resolved = await parseOrRepairGroundedAnswer({
      raw: result.content,
      messages,
      chunks,
      repair: async (repairMessages) => {
        result = await reliableGenerate(
          provider,
          {
            messages: repairMessages,
            maxTokens: requestOutputLimit,
            reasoningMode: "disabled",
            signal: request.signal,
          },
          providerConfig.id,
        );
        consumedInputTokens += result.inputTokens;
        consumedOutputTokens += result.outputTokens;
        usageKind =
          usageKind === "verified" && result.usageKind === "verified"
            ? "verified"
            : "estimated";
        hadUnmeasuredRetry ||= result.attempts > 1;
        return result.content;
      },
    });
    if (
      input.feature === "ask_question" &&
      answerLocked &&
      directChunks.length &&
      resolved.answer.insufficientContext
    ) {
      result = await reliableGenerate(
        provider,
        {
          messages: [
            ...messages,
            { role: "assistant", content: result.content },
            {
              role: "user",
              content:
                "CONTEXT berisi evidence soal yang terkunci. Jawab pertanyaan menggunakan evidence tersebut; jangan keluarkan insufficientContext=true. Kembalikan JSON dengan citation dan quotedSpan literal.",
            },
          ],
          maxTokens: requestOutputLimit,
          reasoningMode: "disabled",
          signal: request.signal,
        },
        providerConfig.id,
      );
      resolved = await parseOrRepairGroundedAnswer({
        raw: result.content,
        messages,
        chunks,
        repair: async (repairMessages) => {
          result = await reliableGenerate(
            provider,
            {
              messages: repairMessages,
              maxTokens: requestOutputLimit,
              reasoningMode: "disabled",
              signal: request.signal,
            },
            providerConfig.id,
          );
          return result.content;
        },
      });
    }
    let answer = resolved.answer;
    if (input.feature === "tutor")
      answer = { ...answer, answer: localizeTutorAnswer(answer.answer) };
    if (
      !answer.insufficientContext &&
      !citationsMatchChunks(answer.citations, chunks)
    )
      throw new Error("AI_CITATION_INVALID");
    const validatedCitations = answer.insufficientContext
      ? []
      : answer.citations;
    const publicCitations = validatedCitations.map((citation) => {
      const chunk = chunks.find((item) => item.id === citation.chunkId)!;
      return {
        ...citation,
        sourceTitle: chunk.sourceTitle,
        sourceHref: knowledgeSourceHref(chunk.sourceModule),
        page: chunk.pageFrom,
        timestampSeconds: chunk.timestampFrom,
      };
    });
    const expiresAt = new Date(Date.now() + 30 * 86_400_000);
    const validatedTtftMs = Date.now() - started;
    const savedTurn = await db.transaction(async (tx) => {
      const activeConversation =
        conversation ??
        (
          await tx
            .insert(aiConversations)
            .values({
              userId,
              feature: input.feature,
              title: buildConversationTitle(input.message, input.feature),
              context: input.context ?? {},
              expiresAt,
            })
            .returning()
        )[0];
      if (conversation)
        await tx
          .update(aiConversations)
          .set({ expiresAt, updatedAt: new Date() })
          .where(
            and(
              eq(aiConversations.id, conversation.id),
              eq(aiConversations.userId, userId),
            ),
          );
      await tx.insert(aiMessages).values({
        conversationId: activeConversation.id,
        role: "user",
        content: input.message,
        expiresAt,
      });
      const [assistantMessage] = await tx
        .insert(aiMessages)
        .values({
          conversationId: activeConversation.id,
          role: "assistant",
          content: answer.answer,
          providerConfigId: providerConfig.id,
          promptVersionId: featureConfig.promptVersionId,
          expiresAt,
        })
        .returning();
      if (validatedCitations.length)
        await tx.insert(aiCitations).values(
          validatedCitations.map((citation) => ({
            messageId: assistantMessage.id,
            chunkId: citation.chunkId,
            rank: citation.rank,
            quotedSpan: citation.quotedSpan,
          })),
        );
      await tx
        .update(aiUsageEvents)
        .set({
          model: result.model,
          inputTokens: hadUnmeasuredRetry
            ? reservedInputTokens
            : consumedInputTokens,
          outputTokens: hadUnmeasuredRetry
            ? reservedOutputTokens
            : consumedOutputTokens,
          usageKind: hadUnmeasuredRetry ? "estimated" : usageKind,
          latencyMs: validatedTtftMs,
          ttftLatencyMs: validatedTtftMs,
          status: "streaming",
          sourceIds: [...new Set(chunks.map((chunk) => chunk.sourceId))],
        })
        .where(eq(aiUsageEvents.requestId, requestId));
      return { assistantMessage, conversationId: activeConversation.id };
    });
    const events = validatedAnswerEvents({
      answer: answer.answer,
      citations: publicCitations,
      insufficientContext: answer.insufficientContext,
      messageId: savedTurn.assistantMessage.id,
      conversationId: savedTurn.conversationId,
      requestId,
    });
    const stream = createValidatedAnswerStream(events, {
      onDone: async () => {
        await db
          .update(aiUsageEvents)
          .set({ latencyMs: Date.now() - started, status: "success" })
          .where(eq(aiUsageEvents.requestId, requestId))
          .catch(() => undefined);
      },
      onCancel: async () => {
        await db
          .update(aiUsageEvents)
          .set({
            latencyMs: Date.now() - started,
            status: "client_aborted",
            errorClass: "AI_STREAM_CLIENT_ABORTED",
          })
          .where(eq(aiUsageEvents.requestId, requestId))
          .catch(() => undefined);
      },
    });
    return new Response(stream, {
      headers: {
        "Content-Type": "application/x-ndjson; charset=utf-8",
        "Cache-Control": "private, no-store",
        "X-Accel-Buffering": "no",
      },
    });
  } catch (error) {
    await db
      .update(aiUsageEvents)
      .set({
        inputTokens:
          hadUnmeasuredRetry || consumedInputTokens === 0
            ? reservedInputTokens
            : consumedInputTokens,
        outputTokens:
          hadUnmeasuredRetry || consumedOutputTokens === 0
            ? reservedOutputTokens
            : consumedOutputTokens,
        usageKind:
          hadUnmeasuredRetry || consumedInputTokens === 0
            ? "estimated"
            : usageKind,
        latencyMs: Date.now() - started,
        status: "error",
        errorClass:
          error instanceof Error ? error.message.slice(0, 100) : "unknown",
        sourceIds: [...new Set(chunks.map((chunk) => chunk.sourceId))],
      })
      .where(eq(aiUsageEvents.requestId, requestId))
      .catch(() => undefined);
    const failure = classifyAiGenerationFailure(error);
    return json(
      { error: failure, requestId },
      failure === "timeout"
        ? 504
        : failure === "provider_unavailable"
          ? 503
          : 502,
    );
  }
}
