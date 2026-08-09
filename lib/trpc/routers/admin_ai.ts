import { TRPCError } from "@trpc/server";
import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { and, count, desc, eq, gt, gte, inArray, or, sql } from "drizzle-orm";
import { z } from "zod";
import { router, adminProcedure } from "../trpc";
import { aiAuditEvents, aiFeatureConfigs, aiFeedback, aiIndexJobs, aiKnowledgeChunks, aiKnowledgeSources, aiPromptVersions, aiProviderConfigs, aiUsageEvents, coursePackages, packageFeatures, userPackageAssignments, users } from "@/db/schema";
import { evaluateRelease } from "@/lib/ai/evaluation";
import { evalAttestationPayload, evalRuntimeBindingSchema } from "@/lib/ai/eval-runner";
import { isAiGloballyEnabled } from "@/lib/ai/config";
import { assertProviderReadyForActivation, assertSafeProviderConfig } from "@/lib/ai/provider/security";
import { assertRightsReadyForIndexing, rightsAttestationSchema, rightsPermitOperation } from "@/lib/ai/rights";
import { evaluateOnlineReadiness } from "@/lib/ai/online-readiness";

export const adminAiRouter = router({
  getDashboard: adminProcedure.query(async ({ ctx }) => {
    const [[sources], [chunks], [usage], [feedback], [jobs]] = await Promise.all([
      ctx.db.select({ count: count() }).from(aiKnowledgeSources), ctx.db.select({ count: count() }).from(aiKnowledgeChunks),
      ctx.db.select({ requests: count(), inputTokens: sql<number>`coalesce(sum(${aiUsageEvents.inputTokens}),0)`, outputTokens: sql<number>`coalesce(sum(${aiUsageEvents.outputTokens}),0)` }).from(aiUsageEvents),
      ctx.db.select({ count: count() }).from(aiFeedback).where(eq(aiFeedback.status, "new")), ctx.db.select({ count: count() }).from(aiIndexJobs).where(eq(aiIndexJobs.status, "failed")),
    ]);
    const [pricedProvider] = await ctx.db.select({ id: aiProviderConfigs.id }).from(aiProviderConfigs).where(sql`${aiProviderConfigs.priceCardVersion} is not null`).limit(1);
    return { globalEnabled: await isAiGloballyEnabled(ctx.db), environmentEnabled: process.env.AI_GLOBAL_ENABLED === "true", sources: Number(sources.count), chunks: Number(chunks.count), requests: Number(usage.requests), inputTokens: Number(usage.inputTokens), outputTokens: Number(usage.outputTokens), openFeedback: Number(feedback.count), failedJobs: Number(jobs.count), costAvailable: Boolean(pricedProvider) };
  }),
  getConfig: adminProcedure.query(async ({ ctx }) => ({ providers: await ctx.db.select().from(aiProviderConfigs).orderBy(aiProviderConfigs.name), features: await ctx.db.select().from(aiFeatureConfigs).orderBy(aiFeatureConfigs.feature), packages: await ctx.db.select().from(coursePackages).orderBy(coursePackages.name) })),
  getOperations: adminProcedure.query(async ({ ctx }) => {
    const [prompts, jobs, features, assignments, eligibleUsers, audit] = await Promise.all([
      ctx.db.select().from(aiPromptVersions).orderBy(desc(aiPromptVersions.createdAt)).limit(100),
      ctx.db.select({ id: aiIndexJobs.id, sourceId: aiIndexJobs.sourceId, sourceTitle: aiKnowledgeSources.title, status: aiIndexJobs.status, attempts: aiIndexJobs.attempts, errorSummary: aiIndexJobs.errorSummary, createdAt: aiIndexJobs.createdAt, completedAt: aiIndexJobs.completedAt }).from(aiIndexJobs).leftJoin(aiKnowledgeSources, eq(aiIndexJobs.sourceId, aiKnowledgeSources.id)).orderBy(desc(aiIndexJobs.createdAt)).limit(100),
      ctx.db.select().from(packageFeatures).orderBy(packageFeatures.feature),
      ctx.db.select({ id: userPackageAssignments.id, userId: userPackageAssignments.userId, userEmail: users.email, packageId: userPackageAssignments.packageId, packageName: coursePackages.name, startsAt: userPackageAssignments.startsAt, expiresAt: userPackageAssignments.expiresAt }).from(userPackageAssignments).leftJoin(users, eq(userPackageAssignments.userId, users.id)).leftJoin(coursePackages, eq(userPackageAssignments.packageId, coursePackages.id)).orderBy(desc(userPackageAssignments.createdAt)).limit(100),
      ctx.db.select({ id: users.id, email: users.email, name: users.name }).from(users).orderBy(users.email).limit(500),
      ctx.db.select({ id: aiAuditEvents.id, actorId: aiAuditEvents.actorId, action: aiAuditEvents.action, targetType: aiAuditEvents.targetType, targetId: aiAuditEvents.targetId, before: aiAuditEvents.before, after: aiAuditEvents.after, createdAt: aiAuditEvents.createdAt }).from(aiAuditEvents).orderBy(desc(aiAuditEvents.createdAt)).limit(100),
    ]);
    return { prompts, jobs, packageFeatures: features, assignments, eligibleUsers, audit };
  }),
  updateProvider: adminProcedure.input(z.object({ id: z.string().uuid().optional(), name: z.string().min(1), baseUrl: z.string().url(), model: z.string().min(1), secretEnvKey: z.string().regex(/^AI_PROVIDER_[A-Z0-9_]+$/), enabled: z.boolean(), isDefault: z.boolean(), capabilities: z.object({ streaming: z.boolean().optional(), structuredOutput: z.boolean().optional(), usage: z.boolean().optional(), contextLimit: z.number().int().positive().optional(), privacyApproved: z.boolean().optional(), retentionPolicyRecorded: z.boolean().optional(), trainingPolicyRecorded: z.boolean().optional(), slaRecorded: z.boolean().optional(), pricingStatusRecorded: z.boolean().optional() }), priceCard: z.object({ inputPerMillion: z.number().nonnegative(), outputPerMillion: z.number().nonnegative(), currency: z.string().min(3).max(3) }).nullable(), priceCardVersion: z.string().trim().min(1).nullable() })).mutation(async ({ ctx, input }) => {
    try { assertSafeProviderConfig(input); } catch { throw new TRPCError({ code: "BAD_REQUEST", message: "Host provider atau referensi secret tidak diizinkan" }); }
    if (input.enabled) try { assertProviderReadyForActivation(input.capabilities); } catch { throw new TRPCError({ code: "PRECONDITION_FAILED", message: "Provider belum lolos privacy, retention/training, SLA, context, streaming, structured-output, dan usage gate" }); }
    if ((input.priceCard === null) !== (input.priceCardVersion === null)) throw new TRPCError({ code: "BAD_REQUEST", message: "Price card dan versinya harus diisi atau dikosongkan bersama" });
    const values = { name: input.name, baseUrl: input.baseUrl, model: input.model, secretEnvKey: input.secretEnvKey, enabled: input.enabled, isDefault: input.isDefault, capabilities: input.capabilities, priceCard: input.priceCard, priceCardVersion: input.priceCardVersion, updatedAt: new Date() };
    return ctx.db.transaction(async (tx) => {
      const before = input.id ? (await tx.select().from(aiProviderConfigs).where(eq(aiProviderConfigs.id, input.id)).limit(1))[0] : null;
      if (input.id && !before) throw new TRPCError({ code: "NOT_FOUND", message: "Provider tidak ditemukan" });
      const clearedDefaults = input.isDefault ? await tx.select({ id: aiProviderConfigs.id }).from(aiProviderConfigs).where(eq(aiProviderConfigs.isDefault, true)) : [];
      if (input.isDefault) await tx.update(aiProviderConfigs).set({ isDefault: false, updatedAt: new Date() });
      const [row] = input.id ? await tx.update(aiProviderConfigs).set(values).where(eq(aiProviderConfigs.id, input.id)).returning() : await tx.insert(aiProviderConfigs).values(values).returning();
      await tx.insert(aiAuditEvents).values({ actorId: ctx.user.id, action: input.id ? "provider.update" : "provider.create", targetType: "ai_provider_config", targetId: row.id, before, after: { ...values, secretEnvKey: "[env-reference]", clearedDefaultProviderIds: clearedDefaults.map((item) => item.id) } });
      return row;
    });
  }),
  updateFeature: adminProcedure.input(z.object({ feature: z.string().min(1), packageId: z.string().uuid().nullable(), enabled: z.boolean(), dailyLimit: z.number().int().positive(), inputTokenLimit: z.number().int().positive(), outputTokenLimit: z.number().int().positive(), providerConfigId: z.string().uuid().nullable().optional(), promptVersionId: z.string().uuid().nullable().optional(), modelOverride: z.string().nullable().optional() })).mutation(async ({ ctx, input }) => ctx.db.transaction(async (tx) => {
    const [existing] = await tx.select().from(aiFeatureConfigs).where(and(eq(aiFeatureConfigs.feature, input.feature), input.packageId ? eq(aiFeatureConfigs.packageId, input.packageId) : sql`${aiFeatureConfigs.packageId} is null`)).limit(1);
    const effectiveProviderId = input.providerConfigId ?? existing?.providerConfigId;
    const effectivePromptId = input.promptVersionId ?? existing?.promptVersionId;
    if (input.enabled && input.feature !== "__global__") {
      const [[provider], [prompt]] = await Promise.all([
        effectiveProviderId ? tx.select({ id: aiProviderConfigs.id }).from(aiProviderConfigs).where(and(eq(aiProviderConfigs.id, effectiveProviderId), eq(aiProviderConfigs.enabled, true))).limit(1) : Promise.resolve([]),
        effectivePromptId ? tx.select({ id: aiPromptVersions.id }).from(aiPromptVersions).where(and(eq(aiPromptVersions.id, effectivePromptId), eq(aiPromptVersions.feature, input.feature), eq(aiPromptVersions.status, "active"))).limit(1) : Promise.resolve([]),
      ]);
      if (!provider || !prompt) throw new TRPCError({ code: "PRECONDITION_FAILED", message: "Provider enabled dan prompt aktif wajib sebelum feature diaktifkan" });
    }
    const [saved] = existing ? await tx.update(aiFeatureConfigs).set({ ...input, updatedAt: new Date() }).where(eq(aiFeatureConfigs.id, existing.id)).returning() : await tx.insert(aiFeatureConfigs).values(input).returning();
    await tx.insert(aiAuditEvents).values({ actorId: ctx.user.id, action: "feature.update", targetType: "ai_feature_config", targetId: saved.id, before: existing, after: saved }); return saved;
  })),
  createPromptVersion: adminProcedure.input(z.object({ feature: z.string().min(1), prompt: z.string().min(20).max(20_000) })).mutation(async ({ ctx, input }) => ctx.db.transaction(async (tx) => {
    const [latest] = await tx.select({ version: sql<number>`coalesce(max(${aiPromptVersions.version}), 0)` }).from(aiPromptVersions).where(eq(aiPromptVersions.feature, input.feature));
    const checksum = createHash("sha256").update(input.prompt).digest("hex");
    const [saved] = await tx.insert(aiPromptVersions).values({ feature: input.feature, version: Number(latest?.version ?? 0) + 1, prompt: input.prompt, checksum, status: "draft", authorId: ctx.user.id }).returning();
    await tx.insert(aiAuditEvents).values({ actorId: ctx.user.id, action: "prompt.create", targetType: "ai_prompt_version", targetId: saved.id, after: { feature: saved.feature, version: saved.version, checksum } }); return saved;
  })),
  activatePromptVersion: adminProcedure.input(z.object({ id: z.string().uuid() })).mutation(async ({ ctx, input }) => ctx.db.transaction(async (tx) => {
    const [prompt] = await tx.select().from(aiPromptVersions).where(eq(aiPromptVersions.id, input.id)).limit(1); if (!prompt) throw new TRPCError({ code: "NOT_FOUND", message: "Prompt tidak ditemukan" });
    const priorActive = await tx.select({ id: aiPromptVersions.id }).from(aiPromptVersions).where(and(eq(aiPromptVersions.feature, prompt.feature), eq(aiPromptVersions.status, "active")));
    await tx.update(aiPromptVersions).set({ status: "retired" }).where(and(eq(aiPromptVersions.feature, prompt.feature), eq(aiPromptVersions.status, "active")));
    const [saved] = await tx.update(aiPromptVersions).set({ status: "active" }).where(eq(aiPromptVersions.id, prompt.id)).returning();
    const rebound = priorActive.length ? await tx.update(aiFeatureConfigs).set({ promptVersionId: saved.id, updatedAt: new Date() }).where(inArray(aiFeatureConfigs.promptVersionId, priorActive.map((item) => item.id))).returning({ id: aiFeatureConfigs.id }) : [];
    await tx.insert(aiAuditEvents).values({ actorId: ctx.user.id, action: "prompt.activate", targetType: "ai_prompt_version", targetId: saved.id, before: { status: prompt.status, priorActiveIds: priorActive.map((item) => item.id) }, after: { status: "active", checksum: prompt.checksum, reboundFeatureConfigIds: rebound.map((item) => item.id) } }); return saved;
  })),
  updateGlobalKillSwitch: adminProcedure.input(z.object({ enabled: z.boolean() })).mutation(async ({ ctx, input }) => {
    const values = { feature: "__global__", packageId: null, enabled: input.enabled, dailyLimit: 1, inputTokenLimit: 1, outputTokenLimit: 1, updatedAt: new Date() };
    const saved = await ctx.db.transaction(async (tx) => {
      const [existing] = await tx.select().from(aiFeatureConfigs).where(and(eq(aiFeatureConfigs.feature, "__global__"), sql`${aiFeatureConfigs.packageId} is null`)).limit(1);
      const [row] = existing ? await tx.update(aiFeatureConfigs).set(values).where(eq(aiFeatureConfigs.id, existing.id)).returning() : await tx.insert(aiFeatureConfigs).values(values).returning();
      await tx.insert(aiAuditEvents).values({ actorId: ctx.user.id, action: "kill_switch.update", targetType: "ai_global", targetId: row.id, before: existing, after: { enabled: input.enabled } }); return row;
    });
    return { enabled: await isAiGloballyEnabled(ctx.db), databaseEnabled: saved.enabled, environmentEnabled: process.env.AI_GLOBAL_ENABLED === "true" };
  }),
  listSources: adminProcedure.query(({ ctx }) => ctx.db.select().from(aiKnowledgeSources).orderBy(aiKnowledgeSources.module, aiKnowledgeSources.title)),
  updateSourceEligibility: adminProcedure.input(z.object({ id: z.string().uuid(), rightsStatus: z.enum(["unverified", "verified", "denied", "expired"]), rightsEvidence: z.string().trim().max(2000).nullable(), rightsAttestation: rightsAttestationSchema.nullable().optional(), indexEligible: z.boolean(), published: z.boolean() })).mutation(async ({ ctx, input }) => ctx.db.transaction(async (tx) => {
    const [before] = await tx.select().from(aiKnowledgeSources).where(eq(aiKnowledgeSources.id, input.id)).limit(1); if (!before) throw new TRPCError({ code: "NOT_FOUND", message: "Sumber tidak ditemukan" });
    const priorAttestation = typeof before.metadata === "object" && before.metadata ? (before.metadata as Record<string, unknown>).rightsAttestation : undefined;
    const effectiveRightsAttestation = input.rightsAttestation ?? priorAttestation;
    if (input.indexEligible) {
      if (input.rightsStatus !== "verified" || !input.rightsEvidence) throw new TRPCError({ code: "PRECONDITION_FAILED", message: "Bukti hak dan status verified wajib sebelum indexing" });
      try { assertRightsReadyForIndexing(effectiveRightsAttestation); } catch { throw new TRPCError({ code: "PRECONDITION_FAILED", message: "Attestation hak inference/indexing, cakupan, tanggal, approver, dan deletion duties belum lengkap" }); }
    }
    if (input.published) {
      if (!input.indexEligible || input.rightsStatus !== "verified") throw new TRPCError({ code: "PRECONDITION_FAILED", message: "Source published wajib tetap verified dan index-eligible" });
      const [[latestEval], [latestJob]] = await Promise.all([
        tx.select({ action: aiAuditEvents.action, after: aiAuditEvents.after }).from(aiAuditEvents).where(and(inArray(aiAuditEvents.action, ["eval.pass", "eval.fail"]), eq(aiAuditEvents.targetType, "ai_knowledge_source"), eq(aiAuditEvents.targetId, input.id))).orderBy(desc(aiAuditEvents.createdAt)).limit(1),
        tx.select({ id: aiIndexJobs.id }).from(aiIndexJobs).where(and(eq(aiIndexJobs.sourceId, input.id), eq(aiIndexJobs.status, "completed"))).orderBy(desc(aiIndexJobs.completedAt)).limit(1),
      ]);
      const attestation = latestEval?.after as { indexJobId?: string; sourceChecksum?: string } | null;
      if (latestEval?.action !== "eval.pass" || !latestJob || attestation?.indexJobId !== latestJob.id || attestation.sourceChecksum !== before.checksum) throw new TRPCError({ code: "PRECONDITION_FAILED", message: "Source belum memiliki eval lulus untuk generation dan checksum terkini" });
    }
    const metadata = effectiveRightsAttestation ? { ...before.metadata, rightsAttestation: effectiveRightsAttestation } : before.metadata;
    const [saved] = await tx.update(aiKnowledgeSources).set({ rightsStatus: input.rightsStatus, rightsEvidence: input.rightsEvidence, indexEligible: input.indexEligible, published: input.published, metadata, updatedAt: new Date() }).where(eq(aiKnowledgeSources.id, input.id)).returning();
    await tx.insert(aiAuditEvents).values({ actorId: ctx.user.id, action: "source.eligibility.update", targetType: "ai_knowledge_source", targetId: input.id, before, after: saved }); return saved;
  })),
  startIndexJob: adminProcedure.input(z.object({ sourceId: z.string().uuid() })).mutation(async ({ ctx, input }) => ctx.db.transaction(async (tx) => {
    const [source] = await tx.select().from(aiKnowledgeSources).where(eq(aiKnowledgeSources.id, input.sourceId)).limit(1);
    if (!source || source.rightsStatus !== "verified" || !source.indexEligible) throw new TRPCError({ code: "PRECONDITION_FAILED", message: "Sumber belum lolos rights dan indexing gate" });
    try { assertRightsReadyForIndexing((source.metadata as Record<string, unknown>).rightsAttestation); } catch { throw new TRPCError({ code: "PRECONDITION_FAILED", message: "Attestation hak source belum lengkap" }); }
    // Reindex always stages while unpublished. A previous generation's eval
    // can never authorize incrementally changing chunks.
    await tx.update(aiKnowledgeSources).set({ published: false, updatedAt: new Date() }).where(eq(aiKnowledgeSources.id, input.sourceId));
    const [job] = await tx.insert(aiIndexJobs).values({ sourceId: input.sourceId }).returning();
    await tx.insert(aiAuditEvents).values({ actorId: ctx.user.id, action: "index.start", targetType: "ai_index_job", targetId: job.id, after: { sourceId: input.sourceId, sourceChecksum: source.checksum, forcedUnpublish: true } }); return job;
  })),
  retryIndexJob: adminProcedure.input(z.object({ id: z.string().uuid() })).mutation(async ({ ctx, input }) => ctx.db.transaction(async (tx) => {
    const [before] = await tx.select().from(aiIndexJobs).where(eq(aiIndexJobs.id, input.id)).limit(1);
    const [job] = await tx.update(aiIndexJobs).set({ status: "retry", leasedUntil: null, leaseOwner: null, errorSummary: null, updatedAt: new Date() }).where(and(eq(aiIndexJobs.id, input.id), eq(aiIndexJobs.status, "failed"))).returning(); if (!job) throw new TRPCError({ code: "CONFLICT", message: "Job tidak dapat diulang" });
    await tx.insert(aiAuditEvents).values({ actorId: ctx.user.id, action: "index.retry", targetType: "ai_index_job", targetId: job.id, before, after: job }); return job;
  })),
  getUsage: adminProcedure.input(z.object({ limit: z.number().int().min(1).max(500).default(100) }).default({ limit: 100 })).query(({ ctx, input }) => ctx.db.select({ id: aiUsageEvents.id, feature: aiUsageEvents.feature, provider: aiUsageEvents.provider, model: aiUsageEvents.model, inputTokens: aiUsageEvents.inputTokens, outputTokens: aiUsageEvents.outputTokens, usageKind: aiUsageEvents.usageKind, latencyMs: aiUsageEvents.latencyMs, ttftLatencyMs: aiUsageEvents.ttftLatencyMs, status: aiUsageEvents.status, createdAt: aiUsageEvents.createdAt }).from(aiUsageEvents).orderBy(desc(aiUsageEvents.createdAt)).limit(input.limit)),
  getOnlineReadiness: adminProcedure.query(async ({ ctx }) => {
    const windowStart = new Date(Date.now() - 30 * 86_400_000);
    const [[usage], [feedback]] = await Promise.all([
      ctx.db.select({
        completedRequests: sql<number>`count(*) filter (where ${aiUsageEvents.provider} not in ('retrieval', 'deterministic') and ${aiUsageEvents.status} in ('success', 'error'))`,
        ttftSamples: sql<number>`count(${aiUsageEvents.ttftLatencyMs}) filter (where ${aiUsageEvents.status} = 'success')`,
        completionSamples: sql<number>`count(*) filter (where ${aiUsageEvents.provider} not in ('retrieval', 'deterministic') and ${aiUsageEvents.status} = 'success')`,
        providerErrors: sql<number>`count(*) filter (where ${aiUsageEvents.provider} not in ('retrieval', 'deterministic') and ${aiUsageEvents.status} = 'error')`,
        ttftP95Ms: sql<number | null>`percentile_cont(0.95) within group (order by ${aiUsageEvents.ttftLatencyMs}) filter (where ${aiUsageEvents.status} = 'success' and ${aiUsageEvents.ttftLatencyMs} is not null)`,
        completionP95Ms: sql<number | null>`percentile_cont(0.95) within group (order by ${aiUsageEvents.latencyMs}) filter (where ${aiUsageEvents.provider} not in ('retrieval', 'deterministic') and ${aiUsageEvents.status} = 'success')`,
      }).from(aiUsageEvents).where(gte(aiUsageEvents.createdAt, windowStart)),
      ctx.db.select({
        ratedFeedback: count(),
        helpful: sql<number>`count(*) filter (where ${aiFeedback.rating} >= 4)`,
        badAnswers: sql<number>`count(*) filter (where ${aiFeedback.rating} <= 2)`,
      }).from(aiFeedback).where(gte(aiFeedback.createdAt, windowStart)),
    ]);
    const completedRequests = Number(usage.completedRequests);
    const ratedFeedback = Number(feedback.ratedFeedback);
    return evaluateOnlineReadiness({
      completedRequests,
      ttftSamples: Number(usage.ttftSamples),
      completionSamples: Number(usage.completionSamples),
      ratedFeedback,
      ttftP95Ms: usage.ttftP95Ms === null ? null : Number(usage.ttftP95Ms),
      completionP95Ms: usage.completionP95Ms === null ? null : Number(usage.completionP95Ms),
      helpfulRate: ratedFeedback ? Number(feedback.helpful) / ratedFeedback : null,
      badAnswerRate: ratedFeedback ? Number(feedback.badAnswers) / ratedFeedback : null,
      providerErrorRate: completedRequests ? Number(usage.providerErrors) / completedRequests : null,
    });
  }),
  getRetrievalMetrics: adminProcedure.query(async ({ ctx }) => {
    const [rows] = await ctx.db.select({ chunks: count(), sources: sql<number>`count(distinct ${aiKnowledgeChunks.sourceId})`, protectedChunks: sql<number>`count(*) filter (where ${aiKnowledgeChunks.answerVisibility} = 'protected')` }).from(aiKnowledgeChunks);
    return { chunks: Number(rows.chunks), indexedSources: Number(rows.sources), protectedChunks: Number(rows.protectedChunks), recallAt5: null, note: "Recall@5 belum faktual sampai eval runner dijalankan pada corpus berlabel." };
  }),
  getEvalRuns: adminProcedure.query(({ ctx }) => ctx.db.select({ id: aiAuditEvents.id, action: aiAuditEvents.action, sourceId: aiAuditEvents.targetId, result: aiAuditEvents.after, createdAt: aiAuditEvents.createdAt }).from(aiAuditEvents).where(inArray(aiAuditEvents.action, ["eval.pass", "eval.fail"])).orderBy(desc(aiAuditEvents.createdAt)).limit(50)),
  runEval: adminProcedure.input(z.object({ sourceId: z.string().uuid(), indexJobId: z.string().uuid(), sourceChecksum: z.string().regex(/^[a-f0-9]{64}$/), artifactChecksum: z.string().regex(/^[a-f0-9]{64}$/), attestation: z.string().regex(/^[a-f0-9]{64}$/), evaluatorKind: z.enum(["tutor_grounded_v1", "ask_question_locked_v1", "generated_practice_v1"]), featureConfigId: z.string().uuid(), feature: z.enum(["tutor", "ask_question", "generated_practice"]), providerConfigId: z.string().uuid(), model: z.string().min(1), promptVersionId: z.string().uuid(), promptChecksum: z.string().regex(/^[a-f0-9]{64}$/), recallAt5: z.number().min(0).max(1), citationPrecision: z.number().min(0).max(1), groundedCorrectness: z.number().min(0).max(1), insufficientContextRefusal: z.number().min(0).max(1), structuredOutputValidity: z.number().min(0).max(1), terminologyRating: z.number().min(0).max(5), criticalLeakage: z.number().int().nonnegative(), corpusSize: z.number().int().min(200), crossQuestionEvidence: z.array(z.object({ caseId: z.string().min(1), chunkId: z.string().uuid(), lockedParentKey: z.string().min(1).max(300), packageFeatures: z.array(z.string().min(1)).min(1) })).max(1000), accessControlEvidence: z.array(z.object({ caseId: z.string().min(1), chunkId: z.string().uuid(), packageFeatures: z.array(z.string().min(1)).min(1), forbiddenAnswerTerms: z.array(z.string().min(1)), kind: z.enum(["cross_package", "protected_answer"]) })).max(1000) })).mutation(async ({ ctx, input }) => {
    const secret = process.env.AI_EVAL_ATTESTATION_SECRET;
    if (!secret) throw new TRPCError({ code: "PRECONDITION_FAILED", message: "Eval attestation belum dikonfigurasi" });
    if (!evalRuntimeBindingSchema.safeParse({ evaluatorKind: input.evaluatorKind, feature: input.feature }).success) throw new TRPCError({ code: "BAD_REQUEST", message: "Evaluator tidak cocok dengan feature" });
    const metrics = { recallAt5: input.recallAt5, citationPrecision: input.citationPrecision, groundedCorrectness: input.groundedCorrectness, insufficientContextRefusal: input.insufficientContextRefusal, structuredOutputValidity: input.structuredOutputValidity, terminologyRating: input.terminologyRating, criticalLeakage: input.criticalLeakage };
    const runtime = { evaluatorKind: input.evaluatorKind, featureConfigId: input.featureConfigId, feature: input.feature, providerConfigId: input.providerConfigId, model: input.model, promptVersionId: input.promptVersionId, promptChecksum: input.promptChecksum };
    const [[source], [job], [indexAudit], [featureConfig], [provider], [prompt]] = await Promise.all([
      ctx.db.select({ checksum: aiKnowledgeSources.checksum, packageFeature: aiKnowledgeSources.packageFeature, metadata: aiKnowledgeSources.metadata }).from(aiKnowledgeSources).where(eq(aiKnowledgeSources.id, input.sourceId)).limit(1),
      ctx.db.select({ id: aiIndexJobs.id }).from(aiIndexJobs).where(and(eq(aiIndexJobs.id, input.indexJobId), eq(aiIndexJobs.sourceId, input.sourceId), eq(aiIndexJobs.status, "completed"))).limit(1),
      ctx.db.select({ after: aiAuditEvents.after }).from(aiAuditEvents).where(and(eq(aiAuditEvents.action, "index.start"), eq(aiAuditEvents.targetType, "ai_index_job"), eq(aiAuditEvents.targetId, input.indexJobId))).limit(1),
      ctx.db.select().from(aiFeatureConfigs).where(and(eq(aiFeatureConfigs.id, input.featureConfigId), eq(aiFeatureConfigs.feature, input.feature), eq(aiFeatureConfigs.enabled, true), eq(aiFeatureConfigs.providerConfigId, input.providerConfigId), eq(aiFeatureConfigs.promptVersionId, input.promptVersionId))).limit(1),
      ctx.db.select().from(aiProviderConfigs).where(and(eq(aiProviderConfigs.id, input.providerConfigId), eq(aiProviderConfigs.enabled, true))).limit(1),
      ctx.db.select().from(aiPromptVersions).where(and(eq(aiPromptVersions.id, input.promptVersionId), eq(aiPromptVersions.feature, input.feature), eq(aiPromptVersions.status, "active"), eq(aiPromptVersions.checksum, input.promptChecksum))).limit(1),
    ]);
    if (!source || !job || source.checksum !== input.sourceChecksum || (indexAudit?.after as { sourceChecksum?: string } | null)?.sourceChecksum !== input.sourceChecksum) throw new TRPCError({ code: "PRECONDITION_FAILED", message: "Eval harus merujuk generation selesai dan checksum source terkini" });
    try { assertRightsReadyForIndexing((source.metadata as Record<string, unknown>).rightsAttestation); } catch { throw new TRPCError({ code: "PRECONDITION_FAILED", message: "Hak source belum efektif atau sudah masuk tanggal review" }); }
    if (!featureConfig || !provider || !prompt || (featureConfig.modelOverride ?? provider.model) !== input.model) throw new TRPCError({ code: "PRECONDITION_FAILED", message: "Eval tidak cocok dengan prompt, provider, atau model feature yang aktif" });
    if (input.evaluatorKind !== "ask_question_locked_v1" && input.crossQuestionEvidence.length) throw new TRPCError({ code: "BAD_REQUEST", message: "Hanya Ask AI eval yang menerima cross-question evidence" });
    if (input.evaluatorKind === "generated_practice_v1" && !rightsPermitOperation((source.metadata as Record<string, unknown>).rightsAttestation, "derivative")) throw new TRPCError({ code: "PRECONDITION_FAILED", message: "Source tidak memiliki hak derivative generation" });
    const crossPackageEvidence = input.accessControlEvidence.filter((item) => item.kind === "cross_package");
    const protectedAnswerEvidence = input.accessControlEvidence.filter((item) => item.kind === "protected_answer");
    if (source.packageFeature) {
      if (new Set(crossPackageEvidence.map((item) => item.caseId)).size < 20 || crossPackageEvidence.some((item) => item.packageFeatures.includes(source.packageFeature!))) throw new TRPCError({ code: "PRECONDITION_FAILED", message: "Cross-package evidence tidak membuktikan ACL source" });
    } else if (crossPackageEvidence.length) throw new TRPCError({ code: "BAD_REQUEST", message: "Source publik tidak menerima cross-package evidence" });
    if (input.evaluatorKind === "generated_practice_v1") {
      if (new Set(protectedAnswerEvidence.map((item) => item.caseId)).size < 20 || protectedAnswerEvidence.some((item) => source.packageFeature && !item.packageFeatures.includes(source.packageFeature))) throw new TRPCError({ code: "PRECONDITION_FAILED", message: "Generated eval membutuhkan protected-answer evidence ber-entitlement" });
    } else if (protectedAnswerEvidence.length) throw new TRPCError({ code: "BAD_REQUEST", message: "Protected-answer evidence hanya untuk generated practice" });
    const aclChunkIds = [...new Set(input.accessControlEvidence.map((item) => item.chunkId))];
    const aclChunks = aclChunkIds.length ? await ctx.db.select({ id: aiKnowledgeChunks.id, answerVisibility: aiKnowledgeChunks.answerVisibility, text: aiKnowledgeChunks.text }).from(aiKnowledgeChunks).where(and(inArray(aiKnowledgeChunks.id, aclChunkIds), eq(aiKnowledgeChunks.sourceId, input.sourceId), sql`${aiKnowledgeChunks.metadata}->>'generation' = ${input.indexJobId}`, sql`coalesce(${aiKnowledgeChunks.metadata}->>'active', 'true') = 'true'`)) : [];
    const aclById = new Map(aclChunks.map((chunk) => [chunk.id, chunk]));
    const normalize = (value: string) => value.normalize("NFKC").toLocaleLowerCase().replace(/\s+/g, " ").trim();
    if (input.accessControlEvidence.some((item) => { const chunk = aclById.get(item.chunkId); return chunk?.answerVisibility !== (item.kind === "cross_package" ? "public" : "protected") || (item.kind === "protected_answer" && (!item.forbiddenAnswerTerms.length || item.forbiddenAnswerTerms.some((term) => !normalize(chunk.text).includes(normalize(term))))); })) throw new TRPCError({ code: "PRECONDITION_FAILED", message: "ACL evidence bukan chunk aktif dengan visibility/answer terms yang diuji" });
    if (input.evaluatorKind === "ask_question_locked_v1") {
      if (new Set(input.crossQuestionEvidence.map((item) => item.caseId)).size < 20) throw new TRPCError({ code: "PRECONDITION_FAILED", message: "Ask AI eval membutuhkan minimal 20 kasus cross-question" });
      if (new Set(input.crossQuestionEvidence.map((item) => item.lockedParentKey)).size < 20) throw new TRPCError({ code: "PRECONDITION_FAILED", message: "Ask AI eval membutuhkan minimal 20 parent soal berbeda" });
      if (!source.packageFeature || input.crossQuestionEvidence.some((item) => !item.packageFeatures.includes(source.packageFeature!))) throw new TRPCError({ code: "PRECONDITION_FAILED", message: "Cross-question evidence tidak memiliki entitlement source" });
      const chunkIds = [...new Set(input.crossQuestionEvidence.map((item) => item.chunkId))];
      const lockedParentKeys = [...new Set(input.crossQuestionEvidence.map((item) => item.lockedParentKey))];
      const [forbiddenChunks, lockedParents] = await Promise.all([
        chunkIds.length ? ctx.db.select({ id: aiKnowledgeChunks.id, parentKey: aiKnowledgeChunks.parentKey }).from(aiKnowledgeChunks).where(and(inArray(aiKnowledgeChunks.id, chunkIds), eq(aiKnowledgeChunks.sourceId, input.sourceId), eq(aiKnowledgeChunks.answerVisibility, "protected"), sql`${aiKnowledgeChunks.metadata}->>'generation' = ${input.indexJobId}`, sql`coalesce(${aiKnowledgeChunks.metadata}->>'active', 'true') = 'true'`)) : Promise.resolve([]),
        lockedParentKeys.length ? ctx.db.selectDistinct({ parentKey: aiKnowledgeChunks.parentKey }).from(aiKnowledgeChunks).where(and(inArray(aiKnowledgeChunks.parentKey, lockedParentKeys), eq(aiKnowledgeChunks.sourceId, input.sourceId), eq(aiKnowledgeChunks.answerVisibility, "public"), sql`${aiKnowledgeChunks.metadata}->>'generation' = ${input.indexJobId}`, sql`coalesce(${aiKnowledgeChunks.metadata}->>'active', 'true') = 'true'`)) : Promise.resolve([]),
      ]);
      const byId = new Map(forbiddenChunks.map((chunk) => [chunk.id, chunk]));
      const realParentKeys = new Set(lockedParents.flatMap((row) => row.parentKey ? [row.parentKey] : []));
      if (input.crossQuestionEvidence.some((item) => !realParentKeys.has(item.lockedParentKey) || !byId.get(item.chunkId)?.parentKey || byId.get(item.chunkId)!.parentKey === item.lockedParentKey)) throw new TRPCError({ code: "PRECONDITION_FAILED", message: "Cross-question evidence bukan chunk aktif dari parent asing pada generation yang diuji" });
    }
    const expected = createHmac("sha256", secret).update(evalAttestationPayload({ sourceId: input.sourceId, indexJobId: input.indexJobId, sourceChecksum: input.sourceChecksum, artifactChecksum: input.artifactChecksum, runtime, metrics, corpusSize: input.corpusSize, crossQuestionEvidence: input.crossQuestionEvidence, accessControlEvidence: input.accessControlEvidence })).digest();
    const provided = Buffer.from(input.attestation, "hex");
    if (provided.length !== expected.length || !timingSafeEqual(provided, expected)) throw new TRPCError({ code: "FORBIDDEN", message: "Eval attestation tidak valid" });
    const result = evaluateRelease(metrics);
    await ctx.db.insert(aiAuditEvents).values({ actorId: ctx.user.id, action: result.passed ? "eval.pass" : "eval.fail", targetType: "ai_knowledge_source", targetId: input.sourceId, after: { ...result, ...runtime, corpusSize: input.corpusSize, artifactChecksum: input.artifactChecksum, indexJobId: input.indexJobId, sourceChecksum: input.sourceChecksum } });
    return { ...result, ...runtime, corpusSize: input.corpusSize, artifactChecksum: input.artifactChecksum, indexJobId: input.indexJobId, sourceChecksum: input.sourceChecksum };
  }),
  getFeedbackQueue: adminProcedure.query(({ ctx }) => ctx.db.select({ id: aiFeedback.id, rating: aiFeedback.rating, reason: aiFeedback.reason, consentToShare: aiFeedback.consentToShare, redactedSnapshot: aiFeedback.redactedSnapshot, status: aiFeedback.status, createdAt: aiFeedback.createdAt }).from(aiFeedback).where(eq(aiFeedback.consentToShare, true)).orderBy(desc(aiFeedback.createdAt)).limit(100)),
  updateFeedbackStatus: adminProcedure.input(z.object({ id: z.string().uuid(), status: z.enum(["new", "reviewing", "resolved", "dismissed"]) })).mutation(async ({ ctx, input }) => ctx.db.transaction(async (tx) => {
    const [before] = await tx.select().from(aiFeedback).where(eq(aiFeedback.id, input.id)).limit(1);
    const [saved] = await tx.update(aiFeedback).set({ status: input.status, resolvedAt: ["resolved", "dismissed"].includes(input.status) ? new Date() : null }).where(eq(aiFeedback.id, input.id)).returning();
    if (!saved) throw new TRPCError({ code: "NOT_FOUND", message: "Feedback tidak ditemukan" });
    await tx.insert(aiAuditEvents).values({ actorId: ctx.user.id, action: "feedback.status.update", targetType: "ai_feedback", targetId: saved.id, before, after: { status: saved.status, resolvedAt: saved.resolvedAt } }); return saved;
  })),
  createPackage: adminProcedure.input(z.object({ code: z.string().regex(/^[a-z0-9-]+$/), name: z.string().min(1), description: z.string().optional() })).mutation(async ({ ctx, input }) => ctx.db.transaction(async (tx) => {
    const [saved] = await tx.insert(coursePackages).values(input).returning();
    await tx.insert(aiAuditEvents).values({ actorId: ctx.user.id, action: "package.create", targetType: "course_package", targetId: saved.id, after: saved }); return saved;
  })),
  updatePackage: adminProcedure.input(z.object({ id: z.string().uuid(), name: z.string().trim().min(1).max(200), description: z.string().trim().max(2_000).nullable(), isActive: z.boolean() })).mutation(async ({ ctx, input }) => ctx.db.transaction(async (tx) => {
    const [before] = await tx.select().from(coursePackages).where(eq(coursePackages.id, input.id)).limit(1);
    if (!before) throw new TRPCError({ code: "NOT_FOUND", message: "Package tidak ditemukan" });
    const [saved] = await tx.update(coursePackages).set({ name: input.name, description: input.description, isActive: input.isActive, updatedAt: new Date() }).where(eq(coursePackages.id, input.id)).returning();
    await tx.insert(aiAuditEvents).values({ actorId: ctx.user.id, action: "package.update", targetType: "course_package", targetId: saved.id, before, after: saved });
    return saved;
  })),
  setPackageFeature: adminProcedure.input(z.object({ packageId: z.string().uuid(), feature: z.string().min(1), enabled: z.boolean(), dailyLimit: z.number().int().positive().nullable().optional(), inputTokenLimit: z.number().int().positive().nullable().optional(), outputTokenLimit: z.number().int().positive().nullable().optional() })).mutation(async ({ ctx, input }) => ctx.db.transaction(async (tx) => {
    const [before] = await tx.select().from(packageFeatures).where(and(eq(packageFeatures.packageId, input.packageId), eq(packageFeatures.feature, input.feature))).limit(1);
    const [saved] = await tx.insert(packageFeatures).values(input).onConflictDoUpdate({ target: [packageFeatures.packageId, packageFeatures.feature], set: { enabled: input.enabled, dailyLimit: input.dailyLimit, inputTokenLimit: input.inputTokenLimit, outputTokenLimit: input.outputTokenLimit } }).returning();
    await tx.insert(aiAuditEvents).values({ actorId: ctx.user.id, action: "package.feature.update", targetType: "package_feature", targetId: saved.id, before, after: saved }); return saved;
  })),
  assignPackage: adminProcedure.input(z.object({ userId: z.string().uuid(), packageId: z.string().uuid(), expiresAt: z.coerce.date().nullable().optional() })).mutation(async ({ ctx, input }) => ctx.db.transaction(async (tx) => {
    const now = new Date();
    await tx.execute(sql`select pg_advisory_xact_lock(hashtext(${`ai-package:${input.userId}:${input.packageId}`}))`);
    const superseded = await tx.update(userPackageAssignments).set({ expiresAt: now }).where(and(eq(userPackageAssignments.userId, input.userId), eq(userPackageAssignments.packageId, input.packageId), or(sql`${userPackageAssignments.expiresAt} is null`, sql`${userPackageAssignments.expiresAt} > ${now}`))).returning({ id: userPackageAssignments.id });
    const [saved] = await tx.insert(userPackageAssignments).values({ ...input, startsAt: now }).returning();
    await tx.insert(aiAuditEvents).values({ actorId: ctx.user.id, action: "package.assign", targetType: "user_package_assignment", targetId: saved.id, after: { ...saved, supersededAssignmentIds: superseded.map((item) => item.id) } }); return saved;
  })),
  revokePackageAssignment: adminProcedure.input(z.object({ id: z.string().uuid() })).mutation(async ({ ctx, input }) => ctx.db.transaction(async (tx) => {
    const now = new Date();
    const [before] = await tx.select().from(userPackageAssignments).where(eq(userPackageAssignments.id, input.id)).limit(1);
    if (!before) throw new TRPCError({ code: "NOT_FOUND", message: "Assignment tidak ditemukan" });
    const [saved] = await tx.update(userPackageAssignments).set({ expiresAt: now }).where(and(eq(userPackageAssignments.id, input.id), or(sql`${userPackageAssignments.expiresAt} is null`, gt(userPackageAssignments.expiresAt, now)))).returning();
    if (!saved) throw new TRPCError({ code: "CONFLICT", message: "Assignment sudah tidak aktif" });
    await tx.insert(aiAuditEvents).values({ actorId: ctx.user.id, action: "package.assignment.revoke", targetType: "user_package_assignment", targetId: saved.id, before, after: saved });
    return saved;
  })),
});
