import { and, desc, eq, isNull, or, sql } from "drizzle-orm";
import type { db as database } from "@/db";
import { aiFeatureConfigs } from "@/db/schema";

export async function isAiGloballyEnabled(db: typeof database) {
  if (process.env.AI_GLOBAL_ENABLED !== "true") return false;
  const [config] = await db.select({ enabled: aiFeatureConfigs.enabled }).from(aiFeatureConfigs).where(and(eq(aiFeatureConfigs.feature, "__global__"), sql`${aiFeatureConfigs.packageId} is null`)).limit(1);
  return config?.enabled === true;
}

export async function resolveAiFeatureConfig(db: typeof database, feature: string, packageId: string | null) {
  const [config] = await db.select().from(aiFeatureConfigs).where(and(
    eq(aiFeatureConfigs.feature, feature), eq(aiFeatureConfigs.enabled, true),
    packageId ? or(eq(aiFeatureConfigs.packageId, packageId), isNull(aiFeatureConfigs.packageId)) : isNull(aiFeatureConfigs.packageId),
  )).orderBy(desc(sql`case when ${aiFeatureConfigs.packageId} = ${packageId} then 1 else 0 end`)).limit(1);
  return config ?? null;
}
