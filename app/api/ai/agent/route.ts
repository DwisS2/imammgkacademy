import { randomUUID } from "node:crypto";
import { auth } from "@/auth";
import { db } from "@/db";
import {
  aiAgentLearningSessions,
  aiAgentRuns,
  aiAgentSuggestions,
  aiAgentToolEvents,
  aiConversations,
  aiMessages,
  aiProviderConfigs,
  aiUsageEvents,
} from "@/db/schema";
import { and, eq, gt } from "drizzle-orm";
import { isMogiExamSurface } from "@/lib/ai/mogi-access";
import { AI_ACCESS_REQUIRED, resolveAiEntitlement, resolveAiTutorAccess } from "@/lib/ai/entitlements";
import { isAiGloballyEnabled, resolveAiFeatureConfig } from "@/lib/ai/config";
import { effectiveAiLimits } from "@/lib/ai/limits";
import { reserveAiUsage } from "@/lib/ai/quotas";
import {
  assertProviderReadyForActivation,
  assertSafeProviderConfig,
} from "@/lib/ai/provider/security";
import { OpenAiCompatibleProvider } from "@/lib/ai/provider/openai-compatible";
import {
  classifyAiGenerationFailure,
  reliableGenerate,
} from "@/lib/ai/provider/reliability";
import { parseProviderJson } from "@/lib/ai/provider/structured-output";
import { buildAgentSystemPrompt } from "@/lib/ai/prompt";
import {
  agentHttpRequestSchema,
  agentModelOutputSchema,
  agentRequestSchema,
  agentResponseSchema,
  sanitizeAgentContext,
} from "@/lib/ai/agent/contracts";
import { runAgent } from "@/lib/ai/agent/runtime";
import {
  createLearningActionTools,
  createNavigationTools,
  createReadOnlyContextTools,
  ToolRegistry,
} from "@/lib/ai/agent/tools";
import { buildDeterministicSuggestions } from "@/lib/ai/agent/suggestions";
import { buildConversationTitle } from "@/lib/ai/conversation-title";
import { isSameRequestOrigin } from "@/lib/security/request-origin";

export const runtime = "nodejs";
const response = (body: unknown, status = 200) =>
  Response.json(body, {
    status,
    headers: { "Cache-Control": "private, no-store" },
  });

export async function POST(request: Request) {
  const requestId = randomUUID();
  if (!isSameRequestOrigin(request))
    return response({ error: "origin_not_allowed", requestId }, 403);
  const session = await auth();
  const userId = session?.user?.id;
  if (!userId) return response({ error: "unauthorized", requestId }, 401);
  if (!(await resolveAiTutorAccess(db, userId))) return response({ error: AI_ACCESS_REQUIRED, requestId }, 403);
  const body = await request.json().catch(() => null);
  const parsed = agentHttpRequestSchema.safeParse(body);
  if (!parsed.success)
    return response({ error: "invalid_request", requestId }, 400);
  const context = sanitizeAgentContext(
    parsed.data.context ?? { surface: "other", route: "/" },
  );
  if (isMogiExamSurface({ route: context.route }))
    return response({ error: "active_exam", requestId }, 403);
  const usageFeature =
    parsed.data.mode === "practice" ? "generated_practice" : parsed.data.mode;
  const entitlement = await resolveAiEntitlement(db, userId, "tutor");
  const feature = await resolveAiFeatureConfig(
    db,
    "tutor",
    entitlement.packageId,
  );
  if (!(await isAiGloballyEnabled(db)) || !entitlement.entitled || !feature)
    return response({ error: "feature_disabled", requestId }, 403);
  const limits = effectiveAiLimits(feature, entitlement);
  const [existingConversation] = parsed.data.conversationId
    ? await db
        .select()
        .from(aiConversations)
        .where(
          and(
            eq(aiConversations.id, parsed.data.conversationId),
            eq(aiConversations.userId, userId),
            gt(aiConversations.expiresAt, new Date()),
          ),
        )
        .limit(1)
    : [];
  if (parsed.data.conversationId && !existingConversation)
    return response({ error: "conversation_not_found", requestId }, 404);
  const reservation = await reserveAiUsage(db, {
    requestId,
    userId,
    feature: "tutor",
    provider: "agent",
    model: "agent",
    estimatedInputTokens: 1_000,
    reservedOutputTokens: 1_536,
    dailyLimits: limits,
  });
  if (!reservation.allowed)
    return response({ error: reservation.reason, requestId }, 429);
  await db
    .update(aiUsageEvents)
    .set({ feature: usageFeature })
    .where(eq(aiUsageEvents.requestId, requestId))
    .catch(() => undefined);
  const startedAt = Date.now();
  let observedUsage: {
    inputTokens: number;
    outputTokens: number;
    usageKind: "verified" | "estimated";
  } | null = null;
  const finalizeUsage = async (
    status: "success" | "error",
    errorClass?: string,
  ) => {
    await db
      .update(aiUsageEvents)
      .set({
        status,
        provider: "agent",
        model: "agent",
        latencyMs: Date.now() - startedAt,
        errorClass: errorClass ?? null,
        ...(observedUsage ?? {}),
      })
      .where(eq(aiUsageEvents.requestId, requestId))
      .catch(() => undefined);
  };
  const [providerConfig] = await db
    .select()
    .from(aiProviderConfigs)
    .where(
      and(
        eq(aiProviderConfigs.id, feature.providerConfigId!),
        eq(aiProviderConfigs.enabled, true),
      ),
    )
    .limit(1);
  if (!providerConfig || !process.env[providerConfig.secretEnvKey]) {
    await finalizeUsage("error", "AI_PROVIDER_UNAVAILABLE");
    return response({ error: "provider_unavailable", requestId }, 503);
  }
  try {
    assertSafeProviderConfig(providerConfig);
    assertProviderReadyForActivation(providerConfig.capabilities);
  } catch {
    await finalizeUsage("error", "AI_PROVIDER_CONFIG_INVALID");
    return response({ error: "provider_unavailable", requestId }, 503);
  }
  let agentRequest;
  let agentRun: { id: string } | undefined;
  try {
    agentRequest = agentRequestSchema.parse({
      requestId,
      conversationId: parsed.data.conversationId,
      userId,
      message: parsed.data.message,
      mode: parsed.data.mode,
      context,
      history: [],
    });
    [agentRun] = await db
      .insert(aiAgentRuns)
      .values({
        requestId,
        userId,
        conversationId: parsed.data.conversationId,
        mode: parsed.data.mode,
        message: parsed.data.message,
        contextSnapshot: context,
        status: "running",
      })
      .returning({ id: aiAgentRuns.id });
  } catch (error) {
    await finalizeUsage(
      "error",
      error instanceof Error
        ? error.message.slice(0, 120)
        : "AI_AGENT_RUN_CREATE_FAILED",
    );
    return response({ error: "agent_unavailable", requestId }, 503);
  }
  const getOrCreateLearningSession = async (input: {
    type: string;
    topics?: string[];
    scenario?: string;
    count?: number;
    idempotencyKey: string;
  }) => {
    const values = {
      userId,
      idempotencyKey: input.idempotencyKey,
      sessionType: input.type,
      topics: input.topics ?? [],
      scenario: input.scenario,
      questionCount: input.count ?? 10,
      status: "created",
    } as const;
    const [created] = await db
      .insert(aiAgentLearningSessions)
      .values(values)
      .onConflictDoNothing({ target: aiAgentLearningSessions.idempotencyKey })
      .returning({ id: aiAgentLearningSessions.id });
    const id =
      created?.id ??
      (
        await db
          .select({ id: aiAgentLearningSessions.id })
          .from(aiAgentLearningSessions)
          .where(
            eq(aiAgentLearningSessions.idempotencyKey, input.idempotencyKey),
          )
          .limit(1)
      )[0]?.id;
    if (!id) throw new Error("AI_LEARNING_SESSION_CREATE_FAILED");
    const mode =
      input.type === "conversation"
        ? "conversation"
        : input.type === "flashcard_review"
          ? "review"
          : "practice";
    return {
      sessionId: id,
      href: `/ai-tutor?mode=${mode}&sessionId=${id}`,
      label:
        input.type === "conversation"
          ? "Mulai percakapan"
          : input.type === "flashcard_review"
            ? "Mulai review flashcard"
            : "Mulai latihan",
    };
  };
  const actionTools = createLearningActionTools({
    createPracticeSession: (input) =>
      getOrCreateLearningSession({
        type: "practice",
        topics: input.topics,
        count: input.count,
        idempotencyKey: input.idempotencyKey,
      }),
    createFlashcardReview: (input) =>
      getOrCreateLearningSession({
        type: "flashcard_review",
        topics: input.topics,
        idempotencyKey: input.idempotencyKey,
      }),
    startConversationPractice: (input) =>
      getOrCreateLearningSession({
        type: "conversation",
        scenario: input.scenario,
        idempotencyKey: input.idempotencyKey,
      }),
  });
  const registry = new ToolRegistry();
  for (const tool of [
    ...createReadOnlyContextTools().list(parsed.data.mode),
    ...createNavigationTools().list(parsed.data.mode),
    ...actionTools.list(parsed.data.mode),
  ])
    registry.register(tool);
  const model = new OpenAiCompatibleProvider({
    baseUrl: providerConfig.baseUrl,
    apiKey: process.env[providerConfig.secretEnvKey]!,
    model: feature.modelOverride ?? providerConfig.model,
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
  try {
    const result = await runAgent({
      request: agentRequest,
      tools: registry,
      model: async ({ request: input, tools, toolResults }) => {
        const generated = await reliableGenerate(
          model,
          {
            maxTokens: 1_536,
            reasoningMode: "disabled",
            messages: [
              {
                role: "system",
                content: buildAgentSystemPrompt({
                  mode: input.mode,
                  level: input.context.level,
                  tools,
                }),
              },
              {
                role: "user",
                content: JSON.stringify({
                  message: input.message,
                  context: input.context,
                  toolResults,
                }),
              },
            ],
          },
          providerConfig.id,
        );
        observedUsage = {
          inputTokens: generated.inputTokens,
          outputTokens: generated.outputTokens,
          usageKind: generated.usageKind,
        };
        try {
          return parseProviderJson(generated.content, agentModelOutputSchema);
        } catch (error) {
          const rawText = generated.content
            .trim()
            .replace(/^```(?:json|text)?\s*/i, "")
            .replace(/\s*```$/i, "")
            .trim();
          const answerField = /"answer"\s*:\s*"((?:\\.|[^"\\])*)"/.exec(
            rawText,
          )?.[1];
          let fallbackAnswer = rawText;
          if (answerField) {
            try {
              fallbackAnswer = JSON.parse(`"${answerField}"`) as string;
            } catch {
              fallbackAnswer = rawText;
            }
          }
          if (!fallbackAnswer || (rawText.startsWith("{") && !answerField))
            throw error;
          return {
            type: "final" as const,
            response: agentResponseSchema.parse({
              answer: fallbackAnswer,
              citations: [],
              scopesUsed: ["general_japanese"],
              suggestions: [],
            }),
          };
        }
      },
    });
    const suggestions = [
      ...buildDeterministicSuggestions(context),
      ...result.response.suggestions,
    ].slice(0, 8);
    let persistedConversationId = "";
    let persistedMessageId = "";
    await db.transaction(async (tx) => {
      const expiresAt = new Date(Date.now() + 30 * 86_400_000);
      const activeConversation =
        existingConversation ??
        (
          await tx
            .insert(aiConversations)
            .values({
              userId,
              feature: usageFeature,
              title: buildConversationTitle(
                parsed.data.message,
                parsed.data.mode,
              ),
              context,
              expiresAt,
            })
            .returning()
        )[0];
      await tx.insert(aiMessages).values({
        conversationId: activeConversation.id,
        role: "user",
        content: parsed.data.message,
        expiresAt,
      });
      const [assistantMessage] = await tx
        .insert(aiMessages)
        .values({
          conversationId: activeConversation.id,
          role: "assistant",
          content: result.response.answer,
          expiresAt,
        })
        .returning({ id: aiMessages.id });
      persistedConversationId = activeConversation.id;
      persistedMessageId = assistantMessage.id;
      await tx
        .update(aiConversations)
        .set({ expiresAt, updatedAt: new Date() })
        .where(eq(aiConversations.id, activeConversation.id));
      await tx
        .update(aiAgentRuns)
        .set({
          conversationId: activeConversation.id,
          status: "completed",
          response: result.response,
          completedAt: new Date(),
        })
        .where(eq(aiAgentRuns.id, agentRun!.id));
      const calls = new Map<
        string,
        { name: string; input?: unknown; output?: unknown; errorClass?: string }
      >();
      for (const event of result.events) {
        const current = calls.get(event.id) ?? { name: event.name };
        if (event.type === "tool_call") current.input = event.payload;
        else {
          current.output = event.payload;
          current.errorClass = event.error;
        }
        calls.set(event.id, current);
      }
      if (calls.size)
        await tx.insert(aiAgentToolEvents).values(
          [...calls.entries()].map(([callId, event]) => ({
            runId: agentRun!.id,
            callId,
            toolName: event.name,
            kind: event.name.startsWith("navigate")
              ? "learning_action"
              : "read",
            input: event.input,
            output: event.output,
            errorClass: event.errorClass,
            idempotencyKey: `${requestId}:${callId}`,
          })),
        );
      if (suggestions.length)
        await tx.insert(aiAgentSuggestions).values(
          suggestions.map((suggestion) => ({
            runId: agentRun!.id,
            suggestionKey: suggestion.id,
            label: suggestion.label,
            description: suggestion.description,
            toolName: suggestion.toolName,
            input: suggestion.input,
            href: suggestion.href,
          })),
        );
    });
    await finalizeUsage("success");
    return response({
      requestId,
      ...result.response,
      messageId: persistedMessageId,
      conversationId: persistedConversationId,
      suggestions,
      toolEvents: result.events,
    });
  } catch (error) {
    const errorClass =
      error instanceof Error ? error.message.slice(0, 120) : "AI_AGENT_FAILED";
    await finalizeUsage("error", errorClass);
    await db
      .update(aiAgentRuns)
      .set({ status: "failed", errorClass, completedAt: new Date() })
      .where(eq(aiAgentRuns.id, agentRun!.id))
      .catch(() => undefined);
    const failure = classifyAiGenerationFailure(error);
    return response(
      { error: failure, requestId },
      failure === "timeout"
        ? 504
        : failure === "provider_unavailable"
          ? 503
          : 502,
    );
  }
}
