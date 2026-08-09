import { and, desc, eq, inArray, or, sql } from "drizzle-orm";
import type { db as database } from "@/db";
import { aiKnowledgeChunks, aiKnowledgeSources } from "@/db/schema";

export type EvalRuntimeIdentity = { evaluatorKind: string; featureConfigId: string; feature: string; providerConfigId: string; model: string; promptVersionId: string; promptChecksum: string };
export const evaluatedForRuntime = (runtime: EvalRuntimeIdentity) => sql`exists (
  select 1 from ai_audit_events eval
  where eval.action = 'eval.pass' and eval.target_type = 'ai_knowledge_source' and eval.target_id = ${aiKnowledgeSources.id}::text
    and eval.after->>'sourceChecksum' = ${aiKnowledgeSources.checksum}
    and eval.after->>'indexJobId' = ${aiKnowledgeChunks.metadata}->>'generation'
    and eval.after->>'evaluatorKind' = ${runtime.evaluatorKind}
    and eval.after->>'featureConfigId' = ${runtime.featureConfigId}
    and eval.after->>'feature' = ${runtime.feature}
    and eval.after->>'providerConfigId' = ${runtime.providerConfigId}
    and eval.after->>'model' = ${runtime.model}
    and eval.after->>'promptVersionId' = ${runtime.promptVersionId}
    and eval.after->>'promptChecksum' = ${runtime.promptChecksum}
)`;

export async function retrieveKnowledge(db: Pick<typeof database, "select">, input: { query: string; packageFeatures: string[]; allowedProtectedParentKeys?: string[]; requiredOperation?: "inference" | "derivative"; requiredModule?: string; requiredSourceId?: string; requiredGeneration?: string; allowStagedSource?: boolean; evalRuntime?: EvalRuntimeIdentity; limit?: number }) {
  const query = input.query.trim().slice(0, 500);
  if (!query) return [];
  if ((input.allowStagedSource || input.requiredGeneration) && !input.requiredSourceId) throw new Error("AI_STAGED_RETRIEVAL_REQUIRES_SOURCE_ID");
  if (!input.allowStagedSource && !input.evalRuntime) throw new Error("AI_PUBLISHED_RETRIEVAL_REQUIRES_EVAL_RUNTIME");
  const score = sql<number>`greatest(similarity(${aiKnowledgeChunks.text}, ${query}), case when ${aiKnowledgeChunks.text} ilike ${`%${query}%`} then 1 else 0 end)`;
  const requiredOperation = input.requiredOperation ?? "inference";
  return db.select({ id: aiKnowledgeChunks.id, sourceId: aiKnowledgeSources.id, sourceTitle: aiKnowledgeSources.title, sourceModule: aiKnowledgeSources.module, text: aiKnowledgeChunks.text, pageFrom: aiKnowledgeChunks.pageFrom, timestampFrom: aiKnowledgeChunks.timestampFrom, score })
    .from(aiKnowledgeChunks).innerJoin(aiKnowledgeSources, eq(aiKnowledgeChunks.sourceId, aiKnowledgeSources.id))
    .where(and(eq(aiKnowledgeSources.rightsStatus, "verified"), eq(aiKnowledgeSources.indexEligible, true), input.allowStagedSource ? undefined : eq(aiKnowledgeSources.published, true), sql`${aiKnowledgeSources.metadata}->'rightsAttestation'->'permittedOperations' @> ${JSON.stringify([requiredOperation])}::jsonb`,
      sql`${aiKnowledgeSources.metadata}->'rightsAttestation'->>'effectiveDate' <= current_date::text`,
      sql`${aiKnowledgeSources.metadata}->'rightsAttestation'->>'reviewDate' > current_date::text`,
      sql`coalesce(${aiKnowledgeChunks.metadata}->>'active', 'true') = 'true'`,
      input.requiredModule ? eq(aiKnowledgeSources.module, input.requiredModule) : undefined,
      input.requiredSourceId ? eq(aiKnowledgeSources.id, input.requiredSourceId) : undefined,
      input.requiredGeneration ? sql`${aiKnowledgeChunks.metadata}->>'generation' = ${input.requiredGeneration}` : undefined,
      input.evalRuntime ? evaluatedForRuntime(input.evalRuntime) : undefined,
      input.allowedProtectedParentKeys?.length
        ? or(eq(aiKnowledgeChunks.answerVisibility, "public"), and(eq(aiKnowledgeChunks.answerVisibility, "protected"), inArray(aiKnowledgeChunks.parentKey, input.allowedProtectedParentKeys)))
        : eq(aiKnowledgeChunks.answerVisibility, "public"),
      or(sql`${aiKnowledgeSources.packageFeature} is null`, sql`${aiKnowledgeSources.packageFeature} = any(${input.packageFeatures})`),
      or(sql`${aiKnowledgeChunks.text} ilike ${`%${query}%`}`, sql`similarity(${aiKnowledgeChunks.text}, ${query}) > 0.12`)))
    .orderBy(desc(score)).limit(input.limit ?? 5);
}

export async function retrieveDirectQuestionContext(db: Pick<typeof database, "select">, input: { parentKey: string; packageFeatures: string[]; evalRuntime?: EvalRuntimeIdentity; requiredSourceId?: string; requiredGeneration?: string; allowStagedSource?: boolean }) {
  if (input.allowStagedSource && (!input.requiredSourceId || !input.requiredGeneration)) throw new Error("AI_STAGED_DIRECT_RETRIEVAL_REQUIRES_SOURCE_AND_GENERATION");
  if (!input.allowStagedSource && !input.evalRuntime) throw new Error("AI_PUBLISHED_DIRECT_RETRIEVAL_REQUIRES_EVAL_RUNTIME");
  return db.select({ id: aiKnowledgeChunks.id, sourceId: aiKnowledgeSources.id, sourceTitle: aiKnowledgeSources.title, sourceModule: aiKnowledgeSources.module, text: aiKnowledgeChunks.text, pageFrom: aiKnowledgeChunks.pageFrom, timestampFrom: aiKnowledgeChunks.timestampFrom, score: sql<number>`1` })
    .from(aiKnowledgeChunks).innerJoin(aiKnowledgeSources, eq(aiKnowledgeChunks.sourceId, aiKnowledgeSources.id))
    .where(and(eq(aiKnowledgeChunks.parentKey, input.parentKey), eq(aiKnowledgeSources.rightsStatus, "verified"), eq(aiKnowledgeSources.indexEligible, true), input.allowStagedSource ? undefined : eq(aiKnowledgeSources.published, true), input.requiredSourceId ? eq(aiKnowledgeSources.id, input.requiredSourceId) : undefined, input.requiredGeneration ? sql`${aiKnowledgeChunks.metadata}->>'generation' = ${input.requiredGeneration}` : undefined, input.evalRuntime ? evaluatedForRuntime(input.evalRuntime) : undefined, sql`${aiKnowledgeSources.metadata}->'rightsAttestation'->'permittedOperations' @> '["inference"]'::jsonb`, sql`${aiKnowledgeSources.metadata}->'rightsAttestation'->>'effectiveDate' <= current_date::text`, sql`${aiKnowledgeSources.metadata}->'rightsAttestation'->>'reviewDate' > current_date::text`, sql`coalesce(${aiKnowledgeChunks.metadata}->>'active', 'true') = 'true'`, or(sql`${aiKnowledgeSources.packageFeature} is null`, sql`${aiKnowledgeSources.packageFeature} = any(${input.packageFeatures})`)))
    .orderBy(aiKnowledgeChunks.answerVisibility).limit(4);
}
