import { and, eq, gte, sql } from "drizzle-orm";
import type { db as database } from "@/db";
import { aiUsageEvents } from "@/db/schema";

export const DEFAULT_AI_LIMITS: Record<string, { requests: number; inputTokens: number; outputTokens: number }> = {
  tutor: { requests: 30, inputTokens: 100_000, outputTokens: 20_000 },
  ask_question: { requests: 20, inputTokens: 100_000, outputTokens: 20_000 },
  planner: { requests: 2, inputTokens: 100_000, outputTokens: 20_000 },
  generated_practice: { requests: 3, inputTokens: 100_000, outputTokens: 20_000 },
};

export async function checkDailyQuota(db: typeof database, input: { userId: string; feature: string; overrides?: Partial<{ requests: number; inputTokens: number; outputTokens: number }> }) {
  const start = new Date(); start.setHours(0, 0, 0, 0);
  const [usage] = await db.select({ requests: sql<number>`count(*)`, inputTokens: sql<number>`coalesce(sum(${aiUsageEvents.inputTokens}), 0)`, outputTokens: sql<number>`coalesce(sum(${aiUsageEvents.outputTokens}), 0)` }).from(aiUsageEvents)
    .where(and(eq(aiUsageEvents.userId, input.userId), eq(aiUsageEvents.feature, input.feature), gte(aiUsageEvents.createdAt, start)));
  const limits = { ...(DEFAULT_AI_LIMITS[input.feature] ?? DEFAULT_AI_LIMITS.tutor), ...input.overrides };
  const consumed = { requests: Number(usage?.requests ?? 0), inputTokens: Number(usage?.inputTokens ?? 0), outputTokens: Number(usage?.outputTokens ?? 0) };
  return { allowed: consumed.requests < limits.requests && consumed.inputTokens < limits.inputTokens && consumed.outputTokens < limits.outputTokens, consumed, limits };
}

export async function checkGlobalMonthlyQuota(db: typeof database) {
  const start = new Date(); start.setDate(1); start.setHours(0, 0, 0, 0);
  const [usage] = await db.select({ inputTokens: sql<number>`coalesce(sum(${aiUsageEvents.inputTokens}), 0)`, outputTokens: sql<number>`coalesce(sum(${aiUsageEvents.outputTokens}), 0)` }).from(aiUsageEvents).where(gte(aiUsageEvents.createdAt, start));
  const consumed = { inputTokens: Number(usage?.inputTokens ?? 0), outputTokens: Number(usage?.outputTokens ?? 0) };
  const limits = { inputTokens: 20_000_000, outputTokens: 5_000_000 };
  return { allowed: consumed.inputTokens < limits.inputTokens && consumed.outputTokens < limits.outputTokens, warning: consumed.inputTokens >= limits.inputTokens * 0.8 || consumed.outputTokens >= limits.outputTokens * 0.8, consumed, limits };
}

export async function reserveAiUsage(db: typeof database, input: { requestId: string; userId: string; feature: string; provider: string; model: string; estimatedInputTokens: number; reservedOutputTokens: number; dailyLimits: { requests: number; inputTokens: number; outputTokens: number } }) {
  return db.transaction(async (tx) => {
    await tx.execute(sql`select pg_advisory_xact_lock(hashtext(${'ai-user:' + input.userId})), pg_advisory_xact_lock(hashtext('ai-global'))`);
    const [limits] = await tx.select({
      userRequests: sql<number>`count(*) filter (where ${aiUsageEvents.userId} = ${input.userId} and ${aiUsageEvents.feature} = ${input.feature} and ${aiUsageEvents.createdAt} >= date_trunc('day', now()))`,
      userInput: sql<number>`coalesce(sum(${aiUsageEvents.inputTokens}) filter (where ${aiUsageEvents.userId} = ${input.userId} and ${aiUsageEvents.createdAt} >= date_trunc('day', now())), 0)`,
      userOutput: sql<number>`coalesce(sum(${aiUsageEvents.outputTokens}) filter (where ${aiUsageEvents.userId} = ${input.userId} and ${aiUsageEvents.createdAt} >= date_trunc('day', now())), 0)`,
      globalInput: sql<number>`coalesce(sum(${aiUsageEvents.inputTokens}) filter (where ${aiUsageEvents.createdAt} >= date_trunc('month', now())), 0)`,
      globalOutput: sql<number>`coalesce(sum(${aiUsageEvents.outputTokens}) filter (where ${aiUsageEvents.createdAt} >= date_trunc('month', now())), 0)`,
      userConcurrent: sql<number>`count(*) filter (where ${aiUsageEvents.userId} = ${input.userId} and ${aiUsageEvents.status} = 'reserved' and ${aiUsageEvents.createdAt} > now() - interval '2 minutes')`,
      globalConcurrent: sql<number>`count(*) filter (where ${aiUsageEvents.status} = 'reserved' and ${aiUsageEvents.createdAt} > now() - interval '2 minutes')`,
    }).from(aiUsageEvents);
    const projected = { userInput: Number(limits.userInput) + input.estimatedInputTokens, userOutput: Number(limits.userOutput) + input.reservedOutputTokens, globalInput: Number(limits.globalInput) + input.estimatedInputTokens, globalOutput: Number(limits.globalOutput) + input.reservedOutputTokens };
    if (Number(limits.userConcurrent) >= 1 || Number(limits.globalConcurrent) >= 4) return { allowed: false as const, reason: "concurrency_limit" as const };
    if (Number(limits.userRequests) >= input.dailyLimits.requests) return { allowed: false as const, reason: "request_limit" as const };
    if (projected.userInput > input.dailyLimits.inputTokens || projected.userOutput > input.dailyLimits.outputTokens) return { allowed: false as const, reason: "token_limit" as const };
    if (projected.globalInput > 20_000_000 || projected.globalOutput > 5_000_000) return { allowed: false as const, reason: "global_budget_exceeded" as const };
    await tx.insert(aiUsageEvents).values({ userId: input.userId, requestId: input.requestId, feature: input.feature, provider: input.provider, model: input.model, inputTokens: input.estimatedInputTokens, outputTokens: input.reservedOutputTokens, usageKind: "estimated", latencyMs: 0, status: "reserved", sourceIds: [] });
    return { allowed: true as const };
  });
}
