import { randomUUID } from "node:crypto";
import { TRPCError } from "@trpc/server";
import { and, desc, eq, gt, inArray, isNull, or, sql } from "drizzle-orm";
import { z } from "zod";
import { router, activeProcedure } from "../trpc";
import {
  aiConversations,
  aiFeedback,
  aiGeneratedAttempts,
  aiGeneratedExercises,
  aiGeneratedQuestions,
  aiKnowledgeSources,
  aiMessages,
  aiPromptVersions,
  aiProviderConfigs,
  aiQuestionLocks,
  aiStudyPlans,
  aiUsageEvents,
  jlptMockExamAnswers,
  jlptMockExamAttemptQuestions,
  jlptMockExamAttempts,
  jlptPracticeSessions,
  jlptQuestions,
  jlptSessionQuestions,
  jlptUserAnswers,
} from "@/db/schema";
import {
  resolveAiEntitlement,
  resolveKnowledgeFeatureKeys,
} from "@/lib/ai/entitlements";
import { checkDailyQuota, reserveAiUsage } from "@/lib/ai/quotas";
import {
  calculateLearningProfile,
  weaknessForModule,
} from "@/lib/ai/learning/profile";
import { buildStudyPlan } from "@/lib/ai/learning/planner";
import {
  retrieveDirectQuestionContext,
  retrieveKnowledge,
} from "@/lib/ai/knowledge/retrieval";
import { OpenAiCompatibleProvider } from "@/lib/ai/provider/openai-compatible";
import { generatedExerciseSchema } from "@/lib/ai/contracts";
import { parseProviderJson } from "@/lib/ai/provider/structured-output";
import { loadLearningEvidence } from "@/lib/ai/learning/evidence-repository";
import { isAiGloballyEnabled, resolveAiFeatureConfig } from "@/lib/ai/config";
import {
  classifyAiGenerationFailure,
  reliableGenerate,
} from "@/lib/ai/provider/reliability";
import { getActiveExam, hasActiveExam } from "@/lib/ai/active-exam";
import {
  assertProviderReadyForActivation,
  assertSafeProviderConfig,
} from "@/lib/ai/provider/security";
import { selectAdaptiveQuestions } from "@/lib/ai/learning/adaptive";
import { knowledgeSourceHref } from "@/lib/ai/knowledge/visibility";
import {
  GENERATED_EXERCISE_MAX_TOKENS,
  validateGeneratedAttemptAnswers,
  validateGeneratedExercise,
} from "@/lib/ai/generated-exercise";
import { buildGeneratedExerciseMessages } from "@/lib/ai/prompt";
import { feedbackDisclosure } from "@/lib/ai/feedback";
import { effectiveAiLimits } from "@/lib/ai/limits";

function throwUsageLimit(reason: string): never {
  if (reason === "global_budget_exceeded")
    throw new TRPCError({
      code: "SERVICE_UNAVAILABLE",
      message: "Anggaran AI global tercapai",
    });
  if (reason === "token_limit")
    throw new TRPCError({
      code: "TOO_MANY_REQUESTS",
      message: "Batas token harian tercapai",
    });
  throw new TRPCError({
    code: "TOO_MANY_REQUESTS",
    message:
      reason === "concurrency_limit"
        ? "Masih ada permintaan AI yang diproses"
        : "Batas permintaan AI harian tercapai",
  });
}

export const aiRouter = router({
  getGlobalStatus: activeProcedure.query(async ({ ctx }) => ({
    enabled: await isAiGloballyEnabled(ctx.db),
  })),

  cancelActiveExam: activeProcedure.mutation(async ({ ctx }) => {
    const exam = await getActiveExam(ctx.db, ctx.user.id);
    if (!exam) return { cancelled: false };

    if (exam.kind === "kaigo_tryout") {
      await ctx.db.execute(sql`
        update tryout_sessions
        set status = 'abandoned', last_activity_at = now()
        where id = ${exam.attempt_id}
          and user_id = ${ctx.user.id}
          and status = 'active'
      `);
    } else if (exam.kind === "kaigo_mogi") {
      await ctx.db.execute(sql`
        update mogi_sessions
        set status = 'abandoned', last_activity_at = now()
        where id = ${exam.attempt_id}::uuid
          and user_id = ${ctx.user.id}
          and status = 'active'
      `);
    } else if (exam.kind === "jlpt_mock") {
      await ctx.db.execute(sql`
        update jlpt_mock_exam_attempts
        set status = 'abandoned', abandoned_at = now(), last_activity_at = now()
        where id = ${exam.attempt_id}::uuid
          and user_id = ${ctx.user.id}
          and status = 'active'
          and mode = 'exam'
      `);
    }

    return { cancelled: true, kind: exam.kind };
  }),

  getCapabilities: activeProcedure.query(async ({ ctx }) => {
    const globalEnabled = await isAiGloballyEnabled(ctx.db);
    const activeExamInfo = await getActiveExam(ctx.db, ctx.user.id);
    const activeExam = Boolean(activeExamInfo);
    const features = await Promise.all(
      ["tutor", "ask_question", "planner", "generated_practice"].map(
        async (feature) => {
          const entitlement = await resolveAiEntitlement(
            ctx.db,
            ctx.user.id,
            feature,
          );
          const featureConfig = await resolveAiFeatureConfig(
            ctx.db,
            feature,
            entitlement.packageId,
          );
          const limits = featureConfig
            ? effectiveAiLimits(featureConfig, entitlement)
            : null;
          const quota =
            entitlement.entitled && limits
              ? await checkDailyQuota(ctx.db, {
                  userId: ctx.user.id,
                  feature,
                  overrides: limits,
                })
              : null;
          return {
            feature,
            enabled:
              !activeExam &&
              globalEnabled &&
              entitlement.entitled &&
              Boolean(featureConfig),
            entitlementSource: entitlement.source,
            quota,
          };
        },
      ),
    );
    return {
      globalEnabled,
      activeExam,
      activeExamInfo,
      retentionDays: 30,
      features,
    };
  }),

  listConversations: activeProcedure.query(({ ctx }) =>
    ctx.db
      .select({
        id: aiConversations.id,
        feature: aiConversations.feature,
        title: aiConversations.title,
        updatedAt: aiConversations.updatedAt,
      })
      .from(aiConversations)
      .where(
        and(
          eq(aiConversations.userId, ctx.user.id),
          gt(aiConversations.expiresAt, new Date()),
        ),
      )
      .orderBy(desc(aiConversations.updatedAt))
      .limit(50),
  ),

  createConversation: activeProcedure
    .input(
      z.object({
        feature: z.enum(["tutor", "ask_question"]),
        title: z.string().trim().max(100).optional(),
        context: z.record(z.string(), z.unknown()).default({}),
      }),
    )
    .mutation(async ({ ctx, input }) => {
      if (await hasActiveExam(ctx.db, ctx.user.id))
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "AI tidak tersedia selama ujian aktif",
        });
      const entitlement = await resolveAiEntitlement(
        ctx.db,
        ctx.user.id,
        input.feature,
      );
      const featureConfig = await resolveAiFeatureConfig(
        ctx.db,
        input.feature,
        entitlement.packageId,
      );
      if (
        !(await isAiGloballyEnabled(ctx.db)) ||
        !entitlement.entitled ||
        !featureConfig
      )
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "Fitur AI belum tersedia",
        });
      const [conversation] = await ctx.db
        .insert(aiConversations)
        .values({
          userId: ctx.user.id,
          feature: input.feature,
          title: input.title,
          context: input.context,
          expiresAt: new Date(Date.now() + 30 * 86_400_000),
        })
        .returning();
      return conversation;
    }),

  deleteConversation: activeProcedure
    .input(z.object({ conversationId: z.string().uuid() }))
    .mutation(async ({ ctx, input }) => {
      const [deleted] = await ctx.db
        .delete(aiConversations)
        .where(
          and(
            eq(aiConversations.id, input.conversationId),
            eq(aiConversations.userId, ctx.user.id),
          ),
        )
        .returning({ id: aiConversations.id });
      if (!deleted)
        throw new TRPCError({
          code: "NOT_FOUND",
          message: "Percakapan tidak ditemukan",
        });
      return { success: true };
    }),

  prepareQuestionLock: activeProcedure
    .input(
      z.object({
        attemptType: z.enum(["jlpt_practice", "jlpt_mock_practice", "jlpt_mock_review"]),
        attemptId: z.string(),
        questionId: z.string(),
      }),
    )
    .mutation(async ({ ctx, input }) => {
      if (await hasActiveExam(ctx.db, ctx.user.id))
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "AI tidak tersedia selama ujian aktif",
        });
      const entitlement = await resolveAiEntitlement(
        ctx.db,
        ctx.user.id,
        "ask_question",
      );
      const featureConfig = await resolveAiFeatureConfig(
        ctx.db,
        "ask_question",
        entitlement.packageId,
      );
      if (
        !(await isAiGloballyEnabled(ctx.db)) ||
        !entitlement.entitled ||
        !featureConfig
      )
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "Tanya AI belum tersedia untuk akun ini",
        });
      const [[providerConfig], [promptVersion]] = await Promise.all([
        featureConfig.providerConfigId
          ? ctx.db
              .select()
              .from(aiProviderConfigs)
              .where(
                and(
                  eq(aiProviderConfigs.id, featureConfig.providerConfigId),
                  eq(aiProviderConfigs.enabled, true),
                ),
              )
              .limit(1)
          : Promise.resolve([]),
        featureConfig.promptVersionId
          ? ctx.db
              .select()
              .from(aiPromptVersions)
              .where(
                and(
                  eq(aiPromptVersions.id, featureConfig.promptVersionId),
                  eq(aiPromptVersions.feature, "ask_question"),
                  eq(aiPromptVersions.status, "active"),
                ),
              )
              .limit(1)
          : Promise.resolve([]),
      ]);
      if (!providerConfig || !promptVersion)
        throw new TRPCError({
          code: "PRECONDITION_FAILED",
          message: "Runtime Tanya AI belum siap",
        });
      const evalRuntime = {
        evaluatorKind: "ask_question_locked_v1",
        featureConfigId: featureConfig.id,
        feature: "ask_question",
        providerConfigId: providerConfig.id,
        model: featureConfig.modelOverride ?? providerConfig.model,
        promptVersionId: promptVersion.id,
        promptChecksum: promptVersion.checksum,
      };
      const parentKey = `${input.attemptType === "jlpt_practice" ? "jlpt-practice" : "jlpt-mock"}:${input.questionId}`;
      const knowledgeFeatures = await resolveKnowledgeFeatureKeys(
        ctx.db,
        ctx.user.id,
      );
      return ctx.db.transaction(async (tx) => {
        if (input.attemptType === "jlpt_practice")
          await tx.execute(
            sql`select id from ${jlptPracticeSessions} where ${jlptPracticeSessions.id} = ${input.attemptId} and ${jlptPracticeSessions.userId} = ${ctx.user.id} for update`,
          );
        else
          await tx.execute(
            sql`select id from ${jlptMockExamAttempts} where ${jlptMockExamAttempts.id}::text = ${input.attemptId} and ${jlptMockExamAttempts.userId} = ${ctx.user.id} for update`,
          );
        let valid = false;
        if (input.attemptType === "jlpt_practice") {
          const [row] = await tx
            .select({ id: jlptUserAnswers.id })
            .from(jlptUserAnswers)
            .innerJoin(
              jlptPracticeSessions,
              eq(jlptUserAnswers.sessionId, jlptPracticeSessions.id),
            )
            .innerJoin(jlptSessionQuestions,
              and(
                eq(jlptSessionQuestions.sessionId, jlptUserAnswers.sessionId),
                eq(jlptSessionQuestions.questionId, jlptUserAnswers.questionId),
              ),
            )
            .where(
              and(
                eq(jlptUserAnswers.userId, ctx.user.id),
                eq(jlptUserAnswers.sessionId, input.attemptId),
                eq(jlptUserAnswers.questionId, input.questionId),
                eq(jlptPracticeSessions.userId, ctx.user.id),
                eq(jlptPracticeSessions.status, "active"),
              ),
            )
            .limit(1);
          valid = Boolean(row);
        } else if (input.attemptType === "jlpt_mock_practice") {
          const [row] = await tx
            .select({ id: jlptMockExamAnswers.id })
            .from(jlptMockExamAnswers)
            .innerJoin(
              jlptMockExamAttempts,
              eq(jlptMockExamAnswers.attemptId, jlptMockExamAttempts.id),
            )
            .innerJoin(
              jlptMockExamAttemptQuestions,
              eq(
                jlptMockExamAnswers.attemptQuestionId,
                jlptMockExamAttemptQuestions.id,
              ),
            )
            .where(
              and(
                eq(jlptMockExamAttempts.userId, ctx.user.id),
                eq(jlptMockExamAttempts.id, input.attemptId),
                eq(jlptMockExamAttempts.mode, "practice"),
                eq(jlptMockExamAttempts.status, "active"),
                eq(
                  jlptMockExamAttemptQuestions.sourceQuestionId,
                  input.questionId,
                ),
              ),
            )
            .limit(1);
          valid = Boolean(row);
        } else {
          const [row] = await tx
            .select({ id: jlptMockExamAttemptQuestions.id })
            .from(jlptMockExamAttemptQuestions)
            .innerJoin(
              jlptMockExamAttempts,
              eq(jlptMockExamAttemptQuestions.attemptId, jlptMockExamAttempts.id),
            )
            .where(
              and(
                eq(jlptMockExamAttempts.userId, ctx.user.id),
                eq(jlptMockExamAttempts.id, input.attemptId),
                eq(jlptMockExamAttempts.mode, "exam"),
                eq(jlptMockExamAttempts.status, "completed"),
                eq(jlptMockExamAttemptQuestions.sourceQuestionId, input.questionId),
              ),
            )
            .limit(1);
          valid = Boolean(row);
        }
        if (!valid)
          throw new TRPCError({
            code: "PRECONDITION_FAILED",
            message: "Jawaban harus dikunci sebelum bertanya kepada AI",
          });
        const directContext = await retrieveDirectQuestionContext(tx, {
          parentKey,
          packageFeatures: knowledgeFeatures,
          evalRuntime,
        });
        if (!directContext.length)
          throw new TRPCError({
            code: "PRECONDITION_FAILED",
            message: "Materi soal ini belum eligible untuk Tanya AI",
          });
        const [lock] = await tx
          .insert(aiQuestionLocks)
          .values({ userId: ctx.user.id, ...input })
          .onConflictDoNothing()
          .returning();
        return lock ?? { userId: ctx.user.id, ...input, reason: "ask_ai" };
      });
    }),

  getLearningProfile: activeProcedure.query(async ({ ctx }) => {
    const rows = await loadLearningEvidence(ctx.db, ctx.user.id);
    const profile = calculateLearningProfile(rows);
    return {
      ...profile,
      weaknesses: profile.weaknesses.map((weakness) => ({
        ...weakness,
        evidenceKind: "calculation" as const,
      })),
      evidenceKind: "calculation" as const,
      evidenceLabels: {
        confidence: "calculation",
        sampleSize: "calculation",
        accuracy: "calculation",
        weaknesses: "calculation",
        evidenceWindow: "fact",
      } as const,
      evidenceWindow: rows.length
        ? {
            from: rows.at(-1)!.occurredAt,
            to: rows[0].occurredAt,
            evidenceKind: "fact" as const,
          }
        : null,
    };
  }),

  listRecommendations: activeProcedure.query(async ({ ctx }) => {
    const evidence = await loadLearningEvidence(ctx.db, ctx.user.id);
    const profile = calculateLearningProfile(evidence);
    if (
      profile.confidence === "insufficient_data" ||
      !profile.weaknesses.length
    )
      return [];
    const featureKeys = await resolveKnowledgeFeatureKeys(ctx.db, ctx.user.id);
    const sources = await ctx.db
      .select({
        id: aiKnowledgeSources.id,
        title: aiKnowledgeSources.title,
        module: aiKnowledgeSources.module,
        jlptLevel: aiKnowledgeSources.metadata,
      })
      .from(aiKnowledgeSources)
      .where(
        and(
          eq(aiKnowledgeSources.rightsStatus, "verified"),
          eq(aiKnowledgeSources.indexEligible, true),
          eq(aiKnowledgeSources.published, true),
          sql`${aiKnowledgeSources.metadata}->'rightsAttestation'->'permittedOperations' @> '["inference"]'::jsonb`,
          sql`${aiKnowledgeSources.metadata}->'rightsAttestation'->>'effectiveDate' <= current_date::text`,
          sql`${aiKnowledgeSources.metadata}->'rightsAttestation'->>'reviewDate' > current_date::text`,
          or(
            isNull(aiKnowledgeSources.packageFeature),
            featureKeys.length
              ? inArray(aiKnowledgeSources.packageFeature, featureKeys)
              : undefined,
          ),
        ),
      )
      .limit(20);
    const ranked = sources
      .map((source) => {
        const weakness = weaknessForModule(profile.weaknesses, source.module);
        if (!weakness) return null;
        return {
          source,
          weakness,
          score: (100 - weakness.accuracy) * weakness.attempts,
        };
      })
      .filter((item): item is NonNullable<typeof item> => Boolean(item))
      .sort(
        (a, b) => b.score - a.score || a.source.id.localeCompare(b.source.id),
      );
    return ranked.map((item, rank) => ({
      ...item.source,
      href: knowledgeSourceHref(item.source.module),
      rank: rank + 1,
      evidenceKind: "calculation" as const,
      weakness: item.weakness.category,
      evidenceWindow: evidence.length
        ? { from: evidence.at(-1)!.occurredAt, to: evidence[0].occurredAt }
        : null,
      reason: `${item.weakness.category}: akurasi ${item.weakness.accuracy}% dari ${item.weakness.attempts} attempt`,
    }));
  }),

  generateAdaptiveSession: activeProcedure
    .input(
      z.object({
        level: z.enum(["N1", "N2", "N3", "N4", "N5"]),
        limit: z.number().int().min(1).max(20).default(10),
      }),
    )
    .mutation(async ({ ctx, input }) => {
      if (await hasActiveExam(ctx.db, ctx.user.id))
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "AI tidak tersedia selama ujian aktif",
        });
      const entitlement = await resolveAiEntitlement(
        ctx.db,
        ctx.user.id,
        "generated_practice",
      );
      const feature = await resolveAiFeatureConfig(
        ctx.db,
        "generated_practice",
        entitlement.packageId,
      );
      if (
        !(await isAiGloballyEnabled(ctx.db)) ||
        !entitlement.entitled ||
        !feature
      )
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "Latihan adaptif belum tersedia",
        });
      const limits = effectiveAiLimits(feature, entitlement);
      const sourceFeatures = await resolveKnowledgeFeatureKeys(
        ctx.db,
        ctx.user.id,
      );
      const evidence = await loadLearningEvidence(ctx.db, ctx.user.id);
      const profile = calculateLearningProfile(evidence);
      const categories = profile.weaknesses
        .filter((item) => item.category.startsWith("jlpt:"))
        .map((item) => item.category.slice("jlpt:".length));
      if (profile.confidence === "insufficient_data" || !categories.length)
        throw new TRPCError({
          code: "PRECONDITION_FAILED",
          message: "Evidence JLPT belum cukup untuk membuat latihan adaptif",
        });
      const eligibleSources = await ctx.db
        .select({
          id: aiKnowledgeSources.id,
          sourceKey: aiKnowledgeSources.sourceKey,
        })
        .from(aiKnowledgeSources)
        .where(
          and(
            eq(aiKnowledgeSources.module, "jlpt_practice"),
            eq(aiKnowledgeSources.rightsStatus, "verified"),
            eq(aiKnowledgeSources.indexEligible, true),
            eq(aiKnowledgeSources.published, true),
            sql`${aiKnowledgeSources.metadata}->'rightsAttestation'->'permittedOperations' @> '["inference"]'::jsonb`,
            sql`${aiKnowledgeSources.metadata}->'rightsAttestation'->>'effectiveDate' <= current_date::text`,
            sql`${aiKnowledgeSources.metadata}->'rightsAttestation'->>'reviewDate' > current_date::text`,
            sql`${aiKnowledgeSources.packageFeature} is null or ${aiKnowledgeSources.packageFeature} = any(${sourceFeatures})`,
          ),
        );
      if (!eligibleSources.length)
        throw new TRPCError({
          code: "PRECONDITION_FAILED",
          message: "Belum ada bank soal yang lolos eligibility gate",
        });
      const questions = await ctx.db
        .select({
          id: jlptQuestions.id,
          section: jlptQuestions.section,
          level: jlptQuestions.level,
        })
        .from(jlptQuestions)
        .where(
          and(
            eq(jlptQuestions.status, "published"),
            eq(jlptQuestions.level, input.level),
            inArray(
              jlptQuestions.dataSource,
              eligibleSources.map((source) => source.sourceKey),
            ),
            sql`not exists (select 1 from jlpt_user_answers recent where recent.user_id = ${ctx.user.id} and recent.question_id = ${jlptQuestions.id} and recent.answered_at > now() - interval '14 days')`,
          ),
        )
        .orderBy(sql`md5(${jlptQuestions.id} || ${ctx.user.id})`)
        .limit(input.limit * 3);
      const ranked = selectAdaptiveQuestions(
        questions,
        categories,
        input.limit,
      );
      if (!ranked.length)
        throw new TRPCError({
          code: "PRECONDITION_FAILED",
          message:
            "Tidak ada soal eligible yang belum dikerjakan baru-baru ini",
        });
      const started = Date.now();
      const requestId = randomUUID();
      const reservation = await reserveAiUsage(ctx.db, {
        requestId,
        userId: ctx.user.id,
        feature: "generated_practice",
        provider: "deterministic",
        model: "selector-v1",
        estimatedInputTokens: 0,
        reservedOutputTokens: 0,
        dailyLimits: limits,
      });
      if (!reservation.allowed) throwUsageLimit(reservation.reason);
      const sessionId = randomUUID();
      try {
        await ctx.db.transaction(async (tx) => {
          await tx
            .insert(jlptPracticeSessions)
            .values({
              id: sessionId,
              userId: ctx.user.id,
              level: input.level,
              sections: [
                ...new Set(ranked.map((question) => question.section)),
              ],
              totalQuestions: ranked.length,
              status: "active",
              answered: 0,
              correct: 0,
              skipped: 0,
              scorePercent: 0,
              timeSpentSeconds: 0,
            });
          await tx
            .insert(jlptSessionQuestions)
            .values(
              ranked.map((question, orderIndex) => ({
                sessionId,
                questionId: question.id,
                orderIndex,
              })),
            );
          await tx
            .update(aiUsageEvents)
            .set({
              latencyMs: Date.now() - started,
              status: "success",
              usageKind: "verified",
              sourceIds: eligibleSources.map((source) => source.id),
            })
            .where(eq(aiUsageEvents.requestId, requestId));
        });
      } catch (error) {
        await ctx.db
          .update(aiUsageEvents)
          .set({
            latencyMs: Date.now() - started,
            status: "error",
            errorClass: "AI_ADAPTIVE_SESSION_PERSIST_FAILED",
          })
          .where(eq(aiUsageEvents.requestId, requestId))
          .catch(() => undefined);
        throw error;
      }
      return {
        sessionId,
        href: `/practice-test/quiz?sessionId=${sessionId}`,
        source: "official_verified",
        questionCount: ranked.length,
        deterministicInputs: {
          level: input.level,
          categories: [...categories].sort(),
          profileSampleSize: profile.sampleSize,
        },
      };
    }),

  generateSupplementaryExercise: activeProcedure
    .input(
      z.object({
        topic: z.string().trim().min(1).max(200),
        level: z.enum(["N1", "N2", "N3", "N4", "N5"]),
        count: z.number().int().min(1).max(10).default(5),
      }),
    )
    .mutation(async ({ ctx, input }) => {
      if (await hasActiveExam(ctx.db, ctx.user.id))
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "AI tidak tersedia selama ujian aktif",
        });
      const entitlement = await resolveAiEntitlement(
        ctx.db,
        ctx.user.id,
        "generated_practice",
      );
      if (!(await isAiGloballyEnabled(ctx.db)) || !entitlement.entitled)
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "Latihan buatan AI belum tersedia",
        });
      const feature = await resolveAiFeatureConfig(
        ctx.db,
        "generated_practice",
        entitlement.packageId,
      );
      if (!feature) throw new TRPCError({ code: "FORBIDDEN", message: "Latihan buatan AI belum tersedia" });
      if (!feature.providerConfigId)
        throw new TRPCError({
          code: "PRECONDITION_FAILED",
          message: "Provider belum dikonfigurasi",
        });
      const limits = effectiveAiLimits(feature, entitlement);
      const [providerConfig] = await ctx.db
        .select()
        .from(aiProviderConfigs)
        .where(
          and(
            eq(aiProviderConfigs.id, feature.providerConfigId),
            eq(aiProviderConfigs.enabled, true),
          ),
        )
        .limit(1);
      const [promptVersion] = feature.promptVersionId
        ? await ctx.db
            .select()
            .from(aiPromptVersions)
            .where(
              and(
                eq(aiPromptVersions.id, feature.promptVersionId),
                eq(aiPromptVersions.feature, "generated_practice"),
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
          throw new TRPCError({
            code: "SERVICE_UNAVAILABLE",
            message: "Provider tidak tersedia",
          });
        }
      }
      const apiKey = providerConfig
        ? process.env[providerConfig.secretEnvKey]
        : undefined;
      if (!providerConfig || !apiKey || !promptVersion)
        throw new TRPCError({
          code: "SERVICE_UNAVAILABLE",
          message: "Provider atau prompt aktif tidak tersedia",
        });
      const sourceFeatures = await resolveKnowledgeFeatureKeys(
        ctx.db,
        ctx.user.id,
      );
      const evalRuntime = {
        evaluatorKind: "generated_practice_v1",
        featureConfigId: feature.id,
        feature: "generated_practice",
        providerConfigId: providerConfig.id,
        model: feature.modelOverride ?? providerConfig.model,
        promptVersionId: promptVersion.id,
        promptChecksum: promptVersion.checksum,
      };
      const chunks = await retrieveKnowledge(ctx.db, {
        query: input.topic,
        packageFeatures: sourceFeatures,
        requiredOperation: "derivative",
        evalRuntime,
        limit: 5,
      });
      if (!chunks.length)
        throw new TRPCError({
          code: "PRECONDITION_FAILED",
          message: "Materi tidak cukup untuk membuat latihan",
        });
      const provider = new OpenAiCompatibleProvider({
        baseUrl: providerConfig.baseUrl,
        apiKey,
        model: feature.modelOverride ?? providerConfig.model,
        capabilities: {
          streaming: false,
          structuredOutput: Boolean(
            providerConfig.capabilities.structuredOutput,
          ),
          usage: Boolean(providerConfig.capabilities.usage),
          contextLimit: null,
        },
      });
      const started = Date.now();
      const requestId = randomUUID();
      const messages = buildGeneratedExerciseMessages({
        ...input,
        version: promptVersion.version,
        prompt: promptVersion.prompt,
        chunks,
      });
      const baseInputEstimate = Math.ceil(JSON.stringify(messages).length / 4);
      const reservedInputTokens = baseInputEstimate * 2;
      const reservedOutputTokens = 6_000;
      const reservation = await reserveAiUsage(ctx.db, {
        requestId,
        userId: ctx.user.id,
        feature: "generated_practice",
        provider: providerConfig.name,
        model: feature.modelOverride ?? providerConfig.model,
        estimatedInputTokens: reservedInputTokens,
        reservedOutputTokens,
        dailyLimits: limits,
      });
      if (!reservation.allowed)
        throw new TRPCError({
          code: "TOO_MANY_REQUESTS",
          message:
            reservation.reason === "token_limit"
              ? "Batas token harian tercapai"
              : reservation.reason === "global_budget_exceeded"
                ? "Anggaran AI global tercapai"
                : "Batas permintaan AI tercapai",
        });
      let result;
      try {
        result = await reliableGenerate(
          provider,
          { maxTokens: GENERATED_EXERCISE_MAX_TOKENS, messages },
          providerConfig.id,
        );
      } catch (error) {
        await ctx.db
          .update(aiUsageEvents)
          .set({
            inputTokens: reservedInputTokens,
            outputTokens: reservedOutputTokens,
            usageKind: "estimated",
            latencyMs: Date.now() - started,
            status: "error",
            errorClass:
              error instanceof Error ? error.message.slice(0, 100) : "unknown",
          })
          .where(eq(aiUsageEvents.requestId, requestId));
        const failure = classifyAiGenerationFailure(error);
        throw new TRPCError({
          code:
            failure === "timeout"
              ? "GATEWAY_TIMEOUT"
              : failure === "provider_unavailable"
                ? "SERVICE_UNAVAILABLE"
                : "BAD_GATEWAY",
          message:
            failure === "timeout"
              ? "Provider melewati batas waktu 20 detik"
              : failure === "provider_unavailable"
                ? "Provider AI sedang tidak tersedia"
                : "Generasi latihan gagal",
        });
      }
      let generated;
      try {
        generated = parseProviderJson(result.content, generatedExerciseSchema);
      } catch {
        await ctx.db
          .update(aiUsageEvents)
          .set({
            inputTokens:
              result.attempts > 1 ? reservedInputTokens : result.inputTokens,
            outputTokens:
              result.attempts > 1 ? reservedOutputTokens : result.outputTokens,
            usageKind: result.attempts > 1 ? "estimated" : result.usageKind,
            latencyMs: Date.now() - started,
            status: "error",
            errorClass: "AI_STRUCTURED_OUTPUT_INVALID",
          })
          .where(eq(aiUsageEvents.requestId, requestId));
        throw new TRPCError({
          code: "BAD_GATEWAY",
          message: "Latihan gagal melewati validasi output",
        });
      }
      const valid = validateGeneratedExercise(
        generated,
        chunks.map((chunk) => chunk.id),
        input.count,
      );
      if (!valid) {
        await ctx.db
          .update(aiUsageEvents)
          .set({
            inputTokens:
              result.attempts > 1 ? reservedInputTokens : result.inputTokens,
            outputTokens:
              result.attempts > 1 ? reservedOutputTokens : result.outputTokens,
            usageKind: result.attempts > 1 ? "estimated" : result.usageKind,
            latencyMs: Date.now() - started,
            status: "error",
            errorClass: "AI_EXERCISE_VALIDATION_FAILED",
          })
          .where(eq(aiUsageEvents.requestId, requestId));
        throw new TRPCError({
          code: "BAD_GATEWAY",
          message: "Latihan gagal melewati validator",
        });
      }
      let saved;
      try {
        saved = await ctx.db.transaction(async (tx) => {
          const [exercise] = await tx
            .insert(aiGeneratedExercises)
            .values({
              userId: ctx.user.id,
              validationStatus: "validated",
              sourceCitations: generated.sourceCitations,
            })
            .returning();
          await tx
            .insert(aiGeneratedQuestions)
            .values(
              generated.questions.map((question, orderIndex) => ({
                exerciseId: exercise.id,
                orderIndex,
                prompt: question.prompt,
                options: question.options,
                correctAnswer: question.correctAnswer,
                explanation: question.explanation,
                citationChunkIds: question.citationChunkIds,
              })),
            );
          await tx
            .update(aiUsageEvents)
            .set({
              model: result.model,
              inputTokens:
                result.attempts > 1 ? reservedInputTokens : result.inputTokens,
              outputTokens:
                result.attempts > 1
                  ? reservedOutputTokens
                  : result.outputTokens,
              usageKind: result.attempts > 1 ? "estimated" : result.usageKind,
              latencyMs: Date.now() - started,
              status: "success",
              sourceIds: [...new Set(chunks.map((chunk) => chunk.sourceId))],
            })
            .where(eq(aiUsageEvents.requestId, requestId));
          return exercise;
        });
      } catch (error) {
        await ctx.db
          .update(aiUsageEvents)
          .set({
            inputTokens:
              result.attempts > 1 ? reservedInputTokens : result.inputTokens,
            outputTokens:
              result.attempts > 1 ? reservedOutputTokens : result.outputTokens,
            usageKind: result.attempts > 1 ? "estimated" : result.usageKind,
            latencyMs: Date.now() - started,
            status: "error",
            errorClass: "AI_GENERATED_EXERCISE_PERSIST_FAILED",
          })
          .where(eq(aiUsageEvents.requestId, requestId))
          .catch(() => undefined);
        throw error;
      }
      const citationByChunk = new Map(
        chunks.map((chunk) => [
          chunk.id,
          {
            chunkId: chunk.id,
            sourceTitle: chunk.sourceTitle,
            sourceHref: knowledgeSourceHref(chunk.sourceModule),
            page: chunk.pageFrom,
            timestampSeconds: chunk.timestampFrom,
          },
        ]),
      );
      return {
        id: saved.id,
        label: saved.label,
        title: generated.title,
        sourceCitations: generated.sourceCitations.map((id) =>
          citationByChunk.get(id)!,
        ),
        questions: generated.questions.map((question, index) => ({
          id: index,
          prompt: question.prompt,
          options: question.options,
          citations: question.citationChunkIds.map((id) =>
            citationByChunk.get(id)!,
          ),
        })),
      };
    }),

  submitGeneratedAttempt: activeProcedure
    .input(
      z.object({
        exerciseId: z.string().uuid(),
        answers: z.record(z.string(), z.string()),
      }),
    )
    .mutation(async ({ ctx, input }) => {
      if (await hasActiveExam(ctx.db, ctx.user.id))
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "AI tidak tersedia selama ujian aktif",
        });
      const [exercise] = await ctx.db
        .select({ id: aiGeneratedExercises.id })
        .from(aiGeneratedExercises)
        .where(
          and(
            eq(aiGeneratedExercises.id, input.exerciseId),
            eq(aiGeneratedExercises.userId, ctx.user.id),
            eq(aiGeneratedExercises.validationStatus, "validated"),
          ),
        )
        .limit(1);
      if (!exercise)
        throw new TRPCError({
          code: "NOT_FOUND",
          message: "Latihan tidak ditemukan",
        });
      const questions = await ctx.db
        .select({
          id: aiGeneratedQuestions.id,
          orderIndex: aiGeneratedQuestions.orderIndex,
          options: aiGeneratedQuestions.options,
          correctAnswer: aiGeneratedQuestions.correctAnswer,
          explanation: aiGeneratedQuestions.explanation,
        })
        .from(aiGeneratedQuestions)
        .where(eq(aiGeneratedQuestions.exerciseId, input.exerciseId))
        .orderBy(aiGeneratedQuestions.orderIndex);
      if (!validateGeneratedAttemptAnswers(questions, input.answers))
        throw new TRPCError({
          code: "BAD_REQUEST",
          message:
            "Semua soal harus dijawab dengan opsi yang tersedia sebelum pembahasan dibuka",
        });
      const correct = questions.reduce(
        (sum, question) =>
          sum +
          (input.answers[String(question.orderIndex)] === question.correctAnswer
            ? 1
            : 0),
        0,
      );
      const score = questions.length
        ? Math.round((correct / questions.length) * 100)
        : 0;
      const [attempt] = await ctx.db
        .insert(aiGeneratedAttempts)
        .values({
          exerciseId: input.exerciseId,
          userId: ctx.user.id,
          answers: input.answers,
          score,
        })
        .returning();
      return {
        attemptId: attempt.id,
        score,
        officialScore: false,
        results: questions.map((question) => ({
          orderIndex: question.orderIndex,
          correct:
            input.answers[String(question.orderIndex)] ===
            question.correctAnswer,
          correctAnswer: question.correctAnswer,
          explanation: question.explanation,
        })),
      };
    }),

  generateStudyPlan: activeProcedure
    .input(
      z
        .object({
          targetLevel: z.enum(["N1", "N2", "N3", "N4", "N5"]),
          targetDate: z.string().date(),
          startDate: z.string().date(),
          availableWeekdays: z.array(z.number().int().min(0).max(6)).min(1),
          minutesPerSession: z.number().int().min(10).max(240),
        })
        .refine((value) => value.targetDate >= value.startDate, {
          path: ["targetDate"],
          message: "Target date must not precede start date",
        }),
    )
    .mutation(async ({ ctx, input }) => {
      if (await hasActiveExam(ctx.db, ctx.user.id))
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "AI tidak tersedia selama ujian aktif",
        });
      const entitlement = await resolveAiEntitlement(
        ctx.db,
        ctx.user.id,
        "planner",
      );
      const feature = await resolveAiFeatureConfig(
        ctx.db,
        "planner",
        entitlement.packageId,
      );
      if (
        !(await isAiGloballyEnabled(ctx.db)) ||
        !entitlement.entitled ||
        !feature
      )
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "Planner AI belum tersedia",
        });
      const limits = effectiveAiLimits(feature, entitlement);
      const evidence = await loadLearningEvidence(ctx.db, ctx.user.id);
      const profile = calculateLearningProfile(evidence);
      if (
        profile.confidence === "insufficient_data" ||
        !profile.weaknesses.length
      )
        throw new TRPCError({
          code: "PRECONDITION_FAILED",
          message: "Data belajar belum cukup untuk membuat planner personal",
        });
      const featureKeys = await resolveKnowledgeFeatureKeys(
        ctx.db,
        ctx.user.id,
      );
      const sources = await ctx.db
        .select({
          sourceId: aiKnowledgeSources.id,
          title: aiKnowledgeSources.title,
          module: aiKnowledgeSources.module,
        })
        .from(aiKnowledgeSources)
        .where(
          and(
            eq(aiKnowledgeSources.rightsStatus, "verified"),
            eq(aiKnowledgeSources.indexEligible, true),
            eq(aiKnowledgeSources.published, true),
            sql`${aiKnowledgeSources.metadata}->'rightsAttestation'->'permittedOperations' @> '["inference"]'::jsonb`,
            sql`${aiKnowledgeSources.metadata}->'rightsAttestation'->>'effectiveDate' <= current_date::text`,
            sql`${aiKnowledgeSources.metadata}->'rightsAttestation'->>'reviewDate' > current_date::text`,
            sql`${aiKnowledgeSources.packageFeature} is null or ${aiKnowledgeSources.packageFeature} = any(${featureKeys})`,
            sql`exists (select 1 from ai_knowledge_chunks c where c.source_id = ${aiKnowledgeSources.id} and (c.jlpt_level is null or lower(c.jlpt_level) = lower(${input.targetLevel})))`,
          ),
        )
        .limit(30);
      if (!sources.length)
        throw new TRPCError({
          code: "PRECONDITION_FAILED",
          message: "Tidak ada materi berizin untuk target level ini",
        });
      const recommendations = sources
        .map((source) => {
          const weakness = weaknessForModule(profile.weaknesses, source.module);
          if (!weakness) return null;
          return {
            sourceId: source.sourceId,
            title: source.title,
            priority: (100 - weakness.accuracy) * weakness.attempts,
          };
        })
        .filter((item): item is NonNullable<typeof item> => Boolean(item));
      if (!recommendations.length)
        throw new TRPCError({
          code: "PRECONDITION_FAILED",
          message: "Belum ada materi berizin yang relevan dengan weakness Anda",
        });
      const plan = buildStudyPlan({ ...input, recommendations });
      const started = Date.now();
      const requestId = randomUUID();
      const reservation = await reserveAiUsage(ctx.db, {
        requestId,
        userId: ctx.user.id,
        feature: "planner",
        provider: "deterministic",
        model: "scheduler-v1",
        estimatedInputTokens: 0,
        reservedOutputTokens: 0,
        dailyLimits: limits,
      });
      if (!reservation.allowed) throwUsageLimit(reservation.reason);
      try {
        return await ctx.db.transaction(async (tx) => {
          const [saved] = await tx
            .insert(aiStudyPlans)
            .values({
              userId: ctx.user.id,
              targetLevel: input.targetLevel,
              targetDate: input.targetDate,
              availability: {
                availableWeekdays: input.availableWeekdays,
                minutesPerSession: input.minutesPerSession,
              },
              schedule: plan,
            })
            .returning();
          await tx
            .update(aiUsageEvents)
            .set({
              latencyMs: Date.now() - started,
              status: "success",
              usageKind: "verified",
              sourceIds: sources.map((source) => source.sourceId),
            })
            .where(eq(aiUsageEvents.requestId, requestId));
          return saved;
        });
      } catch (error) {
        await ctx.db
          .update(aiUsageEvents)
          .set({
            latencyMs: Date.now() - started,
            status: "error",
            errorClass: "AI_STUDY_PLAN_PERSIST_FAILED",
          })
          .where(eq(aiUsageEvents.requestId, requestId))
          .catch(() => undefined);
        throw error;
      }
    }),

  submitFeedback: activeProcedure
    .input(
      z.object({
        messageId: z.string().uuid(),
        rating: z.number().int().min(1).max(5),
        reason: z.string().trim().max(500).optional(),
        consentToShare: z.boolean().default(false),
      }),
    )
    .mutation(async ({ ctx, input }) => {
      const [message] = await ctx.db
        .select({ id: aiMessages.id })
        .from(aiMessages)
        .innerJoin(
          aiConversations,
          eq(aiMessages.conversationId, aiConversations.id),
        )
        .where(
          and(
            eq(aiMessages.id, input.messageId),
            eq(aiConversations.userId, ctx.user.id),
          ),
        )
        .limit(1);
      if (!message)
        throw new TRPCError({
          code: "NOT_FOUND",
          message: "Pesan tidak ditemukan",
        });
      const values = {
        userId: ctx.user.id,
        messageId: input.messageId,
        rating: input.rating,
        consentToShare: input.consentToShare,
        ...feedbackDisclosure(input),
        status: "new",
        resolvedAt: null,
      };
      const [feedback] = await ctx.db
        .insert(aiFeedback)
        .values(values)
        .onConflictDoUpdate({ target: aiFeedback.messageId, set: values })
        .returning();
      return feedback;
    }),
});
