import { GetObjectCommand } from "@aws-sdk/client-s3";
import { eq } from "drizzle-orm";
import { auth } from "@/auth";
import { db } from "@/db";
import { nihonezQuestions } from "@/db/schema/nihonez_questions";
import { jlptMockExamQuestionOverrides } from "@/db/schema/jlpt_mock_exams";
import { r2 } from "@/lib/r2";

export async function GET(_request: Request, { params }: { params: Promise<{ questionId: string; kind: string; index: string }> }) {
  const session = await auth();
  const role = (session?.user as { role?: string } | undefined)?.role;
  const menus = (session?.user as { allowedMenus?: string[] } | undefined)?.allowedMenus ?? [];
  if (!session?.user || (role !== "admin" && !menus.includes("practice-test"))) return new Response("Unauthorized", { status: 401 });
  const { questionId, kind, index } = await params;
  const [row] = await db.select({ question: nihonezQuestions, override: jlptMockExamQuestionOverrides }).from(nihonezQuestions).leftJoin(jlptMockExamQuestionOverrides, eq(jlptMockExamQuestionOverrides.questionId, nihonezQuestions.id)).where(eq(nihonezQuestions.id, questionId)).limit(1);
  if (!row || (row.override?.status ?? row.question.status) !== "published") return new Response("Not found", { status: 404 });
  const urls = kind === "audio" ? [row.override?.audioUrl ?? row.question.audioUrl] : (row.override?.imageUrls ?? row.question.imageUrls ?? []);
  const value = urls[Number(index)];
  if (!value?.startsWith("r2://")) return new Response("Media unavailable", { status: 404 });
  const object = await r2.send(new GetObjectCommand({ Bucket: process.env.R2_BUCKET_NAME!, Key: value.slice(5) }));
  if (!object.Body) return new Response("Media unavailable", { status: 404 });
  return new Response(object.Body.transformToWebStream(), { headers: { "Content-Type": object.ContentType || "application/octet-stream", "Cache-Control": "private, max-age=3600" } });
}
