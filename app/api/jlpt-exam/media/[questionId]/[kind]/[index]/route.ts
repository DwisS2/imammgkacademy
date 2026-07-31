import { GetObjectCommand } from "@aws-sdk/client-s3";
import { and, eq, sql } from "drizzle-orm";
import { auth } from "@/auth";
import { db } from "@/db";
import { nihonezQuestions } from "@/db/schema/nihonez_questions";
import { jlptMockExamAttempts, jlptMockExamAttemptQuestions, jlptMockExamQuestionOverrides } from "@/db/schema/jlpt_mock_exams";
import { r2 } from "@/lib/r2";

export async function GET(request: Request, { params }: { params: Promise<{ questionId: string; kind: string; index: string }> }) {
  const session = await auth();
  const role = (session?.user as { role?: string } | undefined)?.role;
  const menus = (session?.user as { allowedMenus?: string[] } | undefined)?.allowedMenus ?? [];
  if (!session?.user || (role !== "admin" && !menus.includes("practice-test"))) return new Response("Unauthorized", { status: 401 });
  const { questionId, kind, index } = await params;
  const requestUrl = new URL(request.url);
  const attemptId = requestUrl.searchParams.get("attemptId");
  const attemptQuestionId = requestUrl.searchParams.get("attemptQuestionId");
  const playbackToken = requestUrl.searchParams.get("token");
  const [access] = attemptId && attemptQuestionId
    ? await db.select({ attempt: jlptMockExamAttempts, question: jlptMockExamAttemptQuestions })
      .from(jlptMockExamAttemptQuestions)
      .innerJoin(jlptMockExamAttempts, eq(jlptMockExamAttemptQuestions.attemptId, jlptMockExamAttempts.id))
      .where(and(
        eq(jlptMockExamAttempts.id, attemptId!),
        role === "admin" ? sql`true` : eq(jlptMockExamAttempts.userId, session.user.id),
        eq(jlptMockExamAttemptQuestions.id, attemptQuestionId!),
        eq(jlptMockExamAttemptQuestions.sourceQuestionId, questionId),
      )).limit(1)
    : [];
  if (kind === "audio") {
    if (!access) return new Response("Not found", { status: 404 });
    if (!access?.question.audioUrl) return new Response("Not found", { status: 404 });
    if (role !== "admin" && access.attempt.mode === "exam" && access.attempt.status === "active") {
      if (!playbackToken || access.question.sectionCode !== access.attempt.currentSection || !access.attempt.sectionStartedAt) return new Response("Not found", { status: 404 });
      const encodedQuestion = JSON.stringify([attemptQuestionId]);
      const [consumed] = await db.update(jlptMockExamAttempts).set({
        playedAudioQuestions: sql`${jlptMockExamAttempts.playedAudioQuestions} || ${encodedQuestion}::jsonb`,
        audioPlaybackClaims: sql`${jlptMockExamAttempts.audioPlaybackClaims} - ${attemptQuestionId}`,
      }).where(and(
        eq(jlptMockExamAttempts.id, attemptId!),
        eq(jlptMockExamAttempts.status, "active"),
        eq(jlptMockExamAttempts.currentSection, access.question.sectionCode),
        sql`${jlptMockExamAttempts.audioPlaybackClaims} ->> ${attemptQuestionId} = ${playbackToken}`,
        sql`not (${jlptMockExamAttempts.playedAudioQuestions} @> ${encodedQuestion}::jsonb)`,
      )).returning({ id: jlptMockExamAttempts.id });
      if (!consumed) return new Response("Not found", { status: 404 });
    }
  }
  const snapshotUrls = kind === "audio" ? [access?.question.audioUrl] : (access?.question.imageUrls ?? []);
  const snapshotValue = snapshotUrls[Number(index)];
  let value = snapshotValue?.startsWith("r2://") ? snapshotValue : null;
  if (!value) {
    const [row] = await db.select({ question: nihonezQuestions, override: jlptMockExamQuestionOverrides }).from(nihonezQuestions).leftJoin(jlptMockExamQuestionOverrides, eq(jlptMockExamQuestionOverrides.questionId, nihonezQuestions.id)).where(eq(nihonezQuestions.id, questionId)).limit(1);
    if (!row || (row.override?.status ?? row.question.status) !== "published") return new Response("Not found", { status: 404 });
    const currentUrls = kind === "audio" ? [row.override?.audioUrl ?? row.question.audioUrl] : (row.override?.imageUrls ?? row.question.imageUrls ?? []);
    value = currentUrls[Number(index)] ?? null;
  }
  if (!value?.startsWith("r2://")) return new Response("Media unavailable", { status: 404 });
  const object = await r2.send(new GetObjectCommand({ Bucket: process.env.R2_BUCKET_NAME!, Key: value.slice(5) }));
  if (!object.Body) return new Response("Media unavailable", { status: 404 });
  return new Response(object.Body.transformToWebStream(), { headers: { "Content-Type": object.ContentType || "application/octet-stream", "Cache-Control": kind === "audio" ? "private, no-store" : "private, max-age=3600" } });
}
