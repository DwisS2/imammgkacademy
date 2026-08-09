import { db } from "@/db";
import { aiConversations, aiMessages, aiUsageEvents } from "@/db/schema";
import { sql } from "drizzle-orm";

export const runtime = "nodejs";
export async function POST(request: Request) {
  if (!process.env.AI_WORKER_SECRET || request.headers.get("authorization") !== `Bearer ${process.env.AI_WORKER_SECRET}`) return Response.json({ error: "unauthorized" }, { status: 401 });
  const deletedMessages = await db.delete(aiMessages).where(sql`${aiMessages.id} in (select id from ai_messages where expires_at < now() limit 500)`).returning({ id: aiMessages.id });
  const deletedConversations = await db.delete(aiConversations).where(sql`${aiConversations.id} in (select id from ai_conversations where expires_at < now() limit 100)`).returning({ id: aiConversations.id });
  const deletedUsage = await db.delete(aiUsageEvents).where(sql`${aiUsageEvents.id} in (select id from ai_usage_events where created_at < now() - interval '13 months' limit 1000)`).returning({ id: aiUsageEvents.id });
  return Response.json({ deletedMessages: deletedMessages.length, deletedConversations: deletedConversations.length, deletedUsageEvents: deletedUsage.length }, { headers: { "Cache-Control": "no-store" } });
}
