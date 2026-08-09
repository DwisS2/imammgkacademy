import { randomUUID } from "node:crypto";
import { db } from "@/db";
import { aiIndexJobs, aiKnowledgeChunks, aiKnowledgeSources } from "@/db/schema";
import { indexSourceChunks, leaseNextIndexJob } from "@/lib/ai/knowledge/indexer";
import { loadSourceBatch } from "@/lib/ai/knowledge/source-adapters";
import { and, eq, sql } from "drizzle-orm";

export const runtime = "nodejs";
export async function POST(request: Request) {
  if (!process.env.AI_WORKER_SECRET || request.headers.get("authorization") !== `Bearer ${process.env.AI_WORKER_SECRET}`) return Response.json({ error: "unauthorized" }, { status: 401 });
  const job = await leaseNextIndexJob(db, randomUUID());
  if (!job) return Response.json({ processed: false }, { headers: { "Cache-Control": "no-store" } });
  try {
    const [source] = await db.select().from(aiKnowledgeSources).where(eq(aiKnowledgeSources.id, job.sourceId)).limit(1);
    if (!source) throw new Error("SOURCE_NOT_FOUND");
    const batch = await loadSourceBatch(db, source, job.cursor, 100);
    const result = await indexSourceChunks(db, source.id, batch.chunks, job.id);
    if (batch.done && job.startedAt) await db.update(aiKnowledgeChunks).set({ metadata: sql`${aiKnowledgeChunks.metadata} || '{"active":false}'::jsonb`, updatedAt: new Date() }).where(and(eq(aiKnowledgeChunks.sourceId, source.id), sql`${aiKnowledgeChunks.updatedAt} < ${job.startedAt}`));
    await db.update(aiIndexJobs).set({ status: batch.done ? "completed" : "queued", cursor: batch.nextCursor, leaseOwner: null, leasedUntil: null, completedAt: batch.done ? new Date() : null, updatedAt: new Date() }).where(eq(aiIndexJobs.id, job.id));
    return Response.json({ processed: true, jobId: job.id, status: batch.done ? "completed" : "queued", indexed: result.indexed, cursor: batch.nextCursor }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    const message = error instanceof Error ? error.message : "UNKNOWN_INDEX_ERROR";
    await db.update(aiIndexJobs).set({ status: "failed", errorSummary: message.slice(0, 500), leasedUntil: null, leaseOwner: null, updatedAt: new Date() }).where(eq(aiIndexJobs.id, job.id));
    return Response.json({ processed: true, jobId: job.id, status: "failed", error: message }, { status: 422, headers: { "Cache-Control": "no-store" } });
  }
}
