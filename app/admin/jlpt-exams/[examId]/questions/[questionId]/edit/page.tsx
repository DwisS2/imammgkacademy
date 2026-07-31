import { notFound } from "next/navigation";
import { and, eq } from "drizzle-orm";
import { db } from "@/db";
import { jlptMockExams } from "@/db/schema/jlpt_mock_exams";
import { nihonezQuestions } from "@/db/schema/nihonez_questions";
import { QuestionEditorPage } from "./QuestionEditorPage";

export default async function EditExamQuestionPage({ params }: { params: Promise<{ examId: string; questionId: string }> }) {
  const { examId, questionId } = await params;
  const [question] = await db.select({ id: nihonezQuestions.id }).from(jlptMockExams)
    .innerJoin(nihonezQuestions, eq(nihonezQuestions.testUrl, jlptMockExams.sourceUrl))
    .where(and(eq(jlptMockExams.id, examId), eq(nihonezQuestions.id, questionId))).limit(1);
  if (!question) notFound();
  return <QuestionEditorPage examId={examId} questionId={questionId} />;
}
