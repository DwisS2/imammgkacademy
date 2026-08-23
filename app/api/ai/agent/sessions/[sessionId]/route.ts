import { auth } from "@/auth";
import { db } from "@/db";
import { aiAgentLearningSessions } from "@/db/schema";
import { and, eq } from "drizzle-orm";

export const runtime = "nodejs";

export async function GET(_request: Request, { params }: { params: Promise<{ sessionId: string }> }) {
  const session = await auth();
  const userId = session?.user?.id;
  if (!userId) return Response.json({ error: "unauthorized" }, { status: 401 });
  const { sessionId } = await params;
  const [learningSession] = await db.select().from(aiAgentLearningSessions).where(and(eq(aiAgentLearningSessions.id, sessionId), eq(aiAgentLearningSessions.userId, userId))).limit(1);
  if (!learningSession) return Response.json({ error: "not_found" }, { status: 404 });
  return Response.json(learningSession, { headers: { "Cache-Control": "private, no-store" } });
}
