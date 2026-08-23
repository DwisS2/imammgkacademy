import { and, desc, eq, inArray, or, sql } from "drizzle-orm";
import type { db as database } from "@/db";
import { aiKnowledgeChunks, aiKnowledgeSources } from "@/db/schema";

export type EvalRuntimeIdentity = { evaluatorKind: string; featureConfigId: string; feature: string; providerConfigId: string; model: string; promptVersionId: string; promptChecksum: string };
const RETRIEVAL_STOP_WORDS = new Set(["apa", "apakah", "bagaimana", "fungsi", "jelaskan", "penjelasan", "contoh", "berikan", "tentang", "dengan", "bahasa", "sederhana", "dalam", "kalimat", "yang", "dan", "atau", "itu", "ini", "saat", "siapa"]);

export function retrievalSearchTerms(value: string) {
  return [...new Set(value.normalize("NFKC").toLocaleLowerCase().match(/[\p{L}\p{N}\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}]+/gu) ?? [])]
    .filter((term) => !RETRIEVAL_STOP_WORDS.has(term) && (term.length >= 2 || /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}]/u.test(term)))
    .slice(0, 6);
}

export const packageFeatureAllowed = (packageFeatures: string[]) => or(sql`${aiKnowledgeSources.packageFeature} is null`, inArray(aiKnowledgeSources.packageFeature, packageFeatures))!;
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
  const searchTerms = retrievalSearchTerms(query);
  const grammarTerms = searchTerms.filter((term) => /^[\p{Script=Hiragana}\p{Script=Katakana}]{1,12}$/u.test(term));
  if ((input.allowStagedSource || input.requiredGeneration) && !input.requiredSourceId) throw new Error("AI_STAGED_RETRIEVAL_REQUIRES_SOURCE_ID");
  if (!input.allowStagedSource && !input.evalRuntime) throw new Error("AI_PUBLISHED_RETRIEVAL_REQUIRES_EVAL_RUNTIME");
  const termBoost = searchTerms.reduce((total, term) => sql<number>`${total} + case when ${aiKnowledgeChunks.text} ilike ${`%${term}%`} then 0.25 else 0 end`, sql<number>`0`);
  const grammarTitleBoost = grammarTerms.reduce((total, term) => sql<number>`${total} + case when ${aiKnowledgeChunks.text} ilike ${`～${term} %`} then 2 else 0 end`, sql<number>`0`);
  const exactPhraseBoost = sql<number>`case when ${aiKnowledgeChunks.text} ilike ${`%${query}%`} then 3 else 0 end`;
  const score = sql<number>`similarity(${aiKnowledgeChunks.text}, ${query}) + ${termBoost} + ${grammarTitleBoost} + ${exactPhraseBoost}`;
  const allTermsMatch = searchTerms.length ? and(...searchTerms.map((term) => sql`${aiKnowledgeChunks.text} ilike ${`%${term}%`}`)) : undefined;
  // Full natural-language questions rarely occur verbatim in a chunk. A
  // relevant term must be enough to admit a candidate; ranking still decides
  // which admitted chunks reach the model.
  const anyTermMatches = searchTerms.length
    ? or(...searchTerms.map((term) => sql`${aiKnowledgeChunks.text} ilike ${`%${term}%`}`))
    : undefined;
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
      packageFeatureAllowed(input.packageFeatures),
      or(sql`${aiKnowledgeChunks.text} ilike ${`%${query}%`}`, sql`similarity(${aiKnowledgeChunks.text}, ${query}) > 0.12`, allTermsMatch, anyTermMatches)))
    .orderBy(desc(score)).limit(input.limit ?? 5);
}

export async function retrieveDirectQuestionContext(db: Pick<typeof database, "select">, input: { parentKey: string; packageFeatures: string[]; evalRuntime?: EvalRuntimeIdentity; requiredSourceId?: string; requiredGeneration?: string; allowStagedSource?: boolean }) {
  if (input.allowStagedSource && (!input.requiredSourceId || !input.requiredGeneration)) throw new Error("AI_STAGED_DIRECT_RETRIEVAL_REQUIRES_SOURCE_AND_GENERATION");
  if (!input.allowStagedSource && !input.evalRuntime) throw new Error("AI_PUBLISHED_DIRECT_RETRIEVAL_REQUIRES_EVAL_RUNTIME");
  return db.select({ id: aiKnowledgeChunks.id, sourceId: aiKnowledgeSources.id, sourceTitle: aiKnowledgeSources.title, sourceModule: aiKnowledgeSources.module, text: aiKnowledgeChunks.text, pageFrom: aiKnowledgeChunks.pageFrom, timestampFrom: aiKnowledgeChunks.timestampFrom, score: sql<number>`1` })
    .from(aiKnowledgeChunks).innerJoin(aiKnowledgeSources, eq(aiKnowledgeChunks.sourceId, aiKnowledgeSources.id))
    .where(and(eq(aiKnowledgeChunks.parentKey, input.parentKey), eq(aiKnowledgeSources.rightsStatus, "verified"), eq(aiKnowledgeSources.indexEligible, true), input.allowStagedSource ? undefined : eq(aiKnowledgeSources.published, true), input.requiredSourceId ? eq(aiKnowledgeSources.id, input.requiredSourceId) : undefined, input.requiredGeneration ? sql`${aiKnowledgeChunks.metadata}->>'generation' = ${input.requiredGeneration}` : undefined, input.evalRuntime ? evaluatedForRuntime(input.evalRuntime) : undefined, sql`${aiKnowledgeSources.metadata}->'rightsAttestation'->'permittedOperations' @> '["inference"]'::jsonb`, sql`${aiKnowledgeSources.metadata}->'rightsAttestation'->>'effectiveDate' <= current_date::text`, sql`${aiKnowledgeSources.metadata}->'rightsAttestation'->>'reviewDate' > current_date::text`, sql`coalesce(${aiKnowledgeChunks.metadata}->>'active', 'true') = 'true'`, packageFeatureAllowed(input.packageFeatures)))
    .orderBy(aiKnowledgeChunks.answerVisibility).limit(4);
}
