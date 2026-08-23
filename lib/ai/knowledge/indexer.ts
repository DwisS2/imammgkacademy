import { createHash } from "node:crypto";
import { and, eq, sql } from "drizzle-orm";
import type { db as database } from "@/db";
import { aiIndexJobs, aiKnowledgeChunks, aiKnowledgeSources } from "@/db/schema";
import { normalizeKnowledgeText, sourceCanBeIndexed } from "./normalize";
import { assertRightsReadyForIndexing } from "@/lib/ai/rights";

export type IndexChunkInput = { chunkKey: string; parentKey?: string; text: unknown; language?: string; jlptLevel?: string; category?: string; answerVisibility?: "public" | "protected"; pageFrom?: number; pageTo?: number; timestampFrom?: number; timestampTo?: number; metadata?: Record<string, unknown> };
const checksum = (text: string) => createHash("sha256").update(text).digest("hex");

export function chunksOutsideGeneration(sourceId: string, generation: string) {
  return and(eq(aiKnowledgeChunks.sourceId, sourceId), sql`coalesce(${aiKnowledgeChunks.metadata}->>'generation', '') <> ${generation}`)!;
}

export function chunksInGeneration(sourceId: string, generation: string) {
  return and(eq(aiKnowledgeChunks.sourceId, sourceId), sql`${aiKnowledgeChunks.metadata}->>'generation' = ${generation}`)!;
}

export async function indexSourceChunks(db: typeof database, sourceId: string, chunks: IndexChunkInput[], generation = "manual") {
  const [source] = await db.select().from(aiKnowledgeSources).where(eq(aiKnowledgeSources.id, sourceId)).limit(1);
  if (!source || !sourceCanBeIndexed(source)) throw new Error("AI_SOURCE_NOT_ELIGIBLE");
  try { assertRightsReadyForIndexing((source.metadata as Record<string, unknown>).rightsAttestation); } catch { throw new Error("AI_SOURCE_RIGHTS_NOT_CURRENT"); }
  let indexed = 0;
  for (const chunk of chunks) {
    const text = normalizeKnowledgeText(chunk.text);
    if (!text) continue;
    const metadata = { ...(chunk.metadata ?? {}), active: true, generation };
    await db.insert(aiKnowledgeChunks).values({ sourceId, chunkKey: chunk.chunkKey, parentKey: chunk.parentKey, text, checksum: checksum(text), language: chunk.language ?? "ja-id", jlptLevel: chunk.jlptLevel, category: chunk.category, answerVisibility: chunk.answerVisibility ?? "public", pageFrom: chunk.pageFrom, pageTo: chunk.pageTo, timestampFrom: chunk.timestampFrom, timestampTo: chunk.timestampTo, metadata })
      .onConflictDoUpdate({ target: [aiKnowledgeChunks.sourceId, aiKnowledgeChunks.chunkKey], set: { parentKey: chunk.parentKey, text, checksum: checksum(text), language: chunk.language ?? "ja-id", jlptLevel: chunk.jlptLevel, category: chunk.category, answerVisibility: chunk.answerVisibility ?? "public", pageFrom: chunk.pageFrom, pageTo: chunk.pageTo, timestampFrom: chunk.timestampFrom, timestampTo: chunk.timestampTo, metadata, updatedAt: new Date() } });
    indexed += 1;
  }
  return { indexed };
}

export async function leaseNextIndexJob(db: typeof database, workerId: string) {
  return db.transaction(async (tx) => {
    const result = await tx.execute(sql`select id from ai_index_jobs where status in ('queued','retry') and (leased_until is null or leased_until < now()) order by created_at for update skip locked limit 1`);
    const id = result[0] as { id?: string } | undefined;
    if (!id?.id) return null;
    const [job] = await tx.update(aiIndexJobs).set({ status: "running", leaseOwner: workerId, leasedUntil: new Date(Date.now() + 60_000), startedAt: sql`coalesce(${aiIndexJobs.startedAt}, now())`, attempts: sql`${aiIndexJobs.attempts} + 1`, updatedAt: new Date() }).where(and(eq(aiIndexJobs.id, id.id), sql`${aiIndexJobs.leasedUntil} is null or ${aiIndexJobs.leasedUntil} < now()`)).returning();
    return job ?? null;
  });
}
