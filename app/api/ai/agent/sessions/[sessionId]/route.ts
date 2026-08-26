import { auth } from "@/auth";
import { db } from "@/db";
import { aiAgentLearningSessions } from "@/db/schema";
import { and, eq } from "drizzle-orm";
import { AI_ACCESS_REQUIRED, resolveAiTutorAccess } from "@/lib/ai/entitlements";

export const runtime = "nodejs";

export async function GET(_request: Request, { params }: { params: Promise<{ sessionId: string }> }) {
  const session = await auth();
  const userId = session?.user?.id;
  if (!userId) return Response.json({ error: "unauthorized" }, { status: 401 });
  if (!(await resolveAiTutorAccess(db, userId))) return Response.json({ error: AI_ACCESS_REQUIRED }, { status: 403 });
  const { sessionId } = await params;
  const [learningSession] = await db.select().from(aiAgentLearningSessions).where(and(eq(aiAgentLearningSessions.id, sessionId), eq(aiAgentLearningSessions.userId, userId))).limit(1);
  if (!learningSession) return Response.json({ error: "not_found" }, { status: 404 });
  return Response.json(learningSession, { headers: { "Cache-Control": "private, no-store" } });
}
