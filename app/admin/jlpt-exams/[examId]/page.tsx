import { Suspense } from "react";
import { notFound } from "next/navigation";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { jlptMockExams } from "@/db/schema/jlpt_mock_exams";
import { ExamDetail } from "./ExamDetail";

export default async function ExamDetailPage({ params }: { params: Promise<{ examId: string }> }) {
  const { examId } = await params;
  const [exam] = await db.select({ id: jlptMockExams.id }).from(jlptMockExams).where(eq(jlptMockExams.id, examId)).limit(1);
  if (!exam) notFound();
  return <Suspense fallback={<DetailSkeleton />}><ExamDetail examId={examId} /></Suspense>;
}

function DetailSkeleton() {
  return <div className="mx-auto max-w-[1500px] animate-pulse space-y-5" aria-label="Memuat detail paket"><div className="h-32 rounded-2xl bg-white" /><div className="grid grid-cols-2 gap-3 lg:grid-cols-4">{[0, 1, 2, 3].map((item) => <div key={item} className="h-24 rounded-2xl bg-white" />)}</div><div className="h-[440px] rounded-2xl bg-white" /></div>;
}
