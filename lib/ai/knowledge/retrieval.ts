import { and, desc, eq, inArray, or, sql } from "drizzle-orm";
import type { db as database } from "@/db";
import { aiKnowledgeChunks, aiKnowledgeSources } from "@/db/schema";

export async function retrieveKnowledge(db: typeof database, input: { query: string; packageFeatures: string[]; allowedProtectedParentKeys?: string[]; requiredOperation?: "inference" | "derivative"; limit?: number }) {
  const query = input.query.trim().slice(0, 500);
  if (!query) return [];
  const score = sql<number>`greatest(similarity(${aiKnowledgeChunks.text}, ${query}), case when ${aiKnowledgeChunks.text} ilike ${`%${query}%`} then 1 else 0 end)`;
  const requiredOperation = input.requiredOperation ?? "inference";
  return db.select({ id: aiKnowledgeChunks.id, sourceId: aiKnowledgeSources.id, sourceTitle: aiKnowledgeSources.title, sourceModule: aiKnowledgeSources.module, text: aiKnowledgeChunks.text, pageFrom: aiKnowledgeChunks.pageFrom, timestampFrom: aiKnowledgeChunks.timestampFrom, score })
    .from(aiKnowledgeChunks).innerJoin(aiKnowledgeSources, eq(aiKnowledgeChunks.sourceId, aiKnowledgeSources.id))
    .where(and(eq(aiKnowledgeSources.rightsStatus, "verified"), eq(aiKnowledgeSources.indexEligible, true), eq(aiKnowledgeSources.published, true), sql`${aiKnowledgeSources.metadata}->'rightsAttestation'->'permittedOperations' @> ${JSON.stringify([requiredOperation])}::jsonb`,
      sql`coalesce(${aiKnowledgeChunks.metadata}->>'active', 'true') = 'true'`,
      input.allowedProtectedParentKeys?.length
        ? or(eq(aiKnowledgeChunks.answerVisibility, "public"), and(eq(aiKnowledgeChunks.answerVisibility, "protected"), inArray(aiKnowledgeChunks.parentKey, input.allowedProtectedParentKeys)))
        : eq(aiKnowledgeChunks.answerVisibility, "public"),
      or(sql`${aiKnowledgeSources.packageFeature} is null`, sql`${aiKnowledgeSources.packageFeature} = any(${input.packageFeatures})`),
      or(sql`${aiKnowledgeChunks.text} ilike ${`%${query}%`}`, sql`similarity(${aiKnowledgeChunks.text}, ${query}) > 0.12`)))
    .orderBy(desc(score)).limit(input.limit ?? 5);
}

export async function retrieveDirectQuestionContext(db: typeof database, input: { parentKey: string; packageFeatures: string[] }) {
  return db.select({ id: aiKnowledgeChunks.id, sourceId: aiKnowledgeSources.id, sourceTitle: aiKnowledgeSources.title, sourceModule: aiKnowledgeSources.module, text: aiKnowledgeChunks.text, pageFrom: aiKnowledgeChunks.pageFrom, timestampFrom: aiKnowledgeChunks.timestampFrom, score: sql<number>`1` })
    .from(aiKnowledgeChunks).innerJoin(aiKnowledgeSources, eq(aiKnowledgeChunks.sourceId, aiKnowledgeSources.id))
    .where(and(eq(aiKnowledgeChunks.parentKey, input.parentKey), eq(aiKnowledgeSources.rightsStatus, "verified"), eq(aiKnowledgeSources.indexEligible, true), eq(aiKnowledgeSources.published, true), sql`${aiKnowledgeSources.metadata}->'rightsAttestation'->'permittedOperations' @> '["inference"]'::jsonb`, sql`coalesce(${aiKnowledgeChunks.metadata}->>'active', 'true') = 'true'`, or(sql`${aiKnowledgeSources.packageFeature} is null`, sql`${aiKnowledgeSources.packageFeature} = any(${input.packageFeatures})`)))
    .orderBy(aiKnowledgeChunks.answerVisibility).limit(4);
}
