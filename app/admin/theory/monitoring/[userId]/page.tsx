"use client";

import { use } from "react";
import Link from "next/link";
import { trpc } from "@/lib/trpc/client";
import { EmptyState, formatDateTime, MetricCard, StatusBadge } from "@/components/admin/KaigoMonitoringShared";

type Row = Record<string, string | number | Date | null | undefined>;
type AttemptRow = {
  id: string;
  startedAt: Date | string | null;
  level: string;
  typeLabel: string;
  unit: number;
  attemptNumber: number;
  score: number;
  correctAnswers: number;
  wrongAnswers: number;
  skippedAnswers: number;
  status: string;
};

export default function TheoryMonitoringStudentDetailPage({ params }: { params: Promise<{ userId: string }> }) {
  const { userId } = use(params);
  const { data, isLoading } = trpc.adminTheory.monitoringStudentDetail.useQuery({ userId });

  if (isLoading) return <div className="h-64 animate-pulse rounded-2xl bg-white" />;
  if (!data) return <EmptyState title="Siswa tidak ditemukan" description="Data monitoring Teori JLPT siswa tidak tersedia." />;
  const summary = data.summary as Row;

  return (
    <div className="space-y-5 p-6 lg:p-8">
      <div>
        <Link href="/admin/theory/monitoring" className="text-[10px] font-black uppercase tracking-[0.2em] text-[#F97316]">Kembali ke Monitoring</Link>
        <h1 className="mt-2 text-2xl font-black tracking-tight text-slate-950">{data.student.name || "Tanpa nama"}</h1>
        <p className="mt-1 text-xs font-semibold text-slate-500">{data.student.email} · Bergabung {formatDateTime(data.student.createdAt)}</p>
      </div>

      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
        <MetricCard label="Level dimulai" value={Number(summary.levels_started ?? 0)} />
        <MetricCard label="Lesson dimulai" value={Number(summary.lessons_started ?? 0)} />
        <MetricCard label="Lesson selesai" value={Number(summary.lessons_completed ?? 0)} />
        <MetricCard label="Item dipelajari" value={Number(summary.items_viewed ?? 0)} />
        <MetricCard label="Rata progress" value={`${Number(summary.avg_progress ?? 0)}%`} />
        <MetricCard label="Dikuasai" value={Number(summary.mastered_lessons ?? 0)} />
        <MetricCard label="Terakhir aktif" value={formatDateTime(summary.last_activity_at as Date | string | null | undefined)} />
      </div>

      <section className="overflow-x-auto rounded-2xl bg-white p-3 shadow-sm">
        <h2 className="px-1 pb-3 text-sm font-black text-slate-900">Progres per Level</h2>
        <table className="w-full text-left text-xs">
          <thead><tr className="bg-slate-50 text-[10px] font-black uppercase tracking-widest text-slate-400"><th className="rounded-l-xl px-4 py-3">Level</th><th className="px-4 py-3">Tipe</th><th className="px-4 py-3 text-right">Lesson</th><th className="px-4 py-3 text-right">Progress</th><th className="rounded-r-xl px-4 py-3 text-right">Rata Tes</th></tr></thead>
          <tbody className="divide-y divide-slate-100">
            {(data.levelProgress as Row[]).map((item) => <tr key={`${item.level}-${item.material_type}`}><td className="px-4 py-4 font-black uppercase text-slate-900">{String(item.level)}</td><td className="px-4 py-4 font-semibold text-slate-500">{String(item.typeLabel)}</td><td className="px-4 py-4 text-right font-black">{Number(item.lessons_completed ?? 0)}/{Number(item.lessons_started ?? 0)}</td><td className="px-4 py-4 text-right font-black">{Number(item.progress ?? 0)}%</td><td className="px-4 py-4 text-right font-black">{Number(item.avg_score ?? 0)}%</td></tr>)}
          </tbody>
        </table>
      </section>

      <section className="overflow-x-auto rounded-2xl bg-white p-3 shadow-sm">
        <h2 className="px-1 pb-3 text-sm font-black text-slate-900">Progres per Lesson</h2>
        <table className="w-full text-left text-xs">
          <thead><tr className="bg-slate-50 text-[10px] font-black uppercase tracking-widest text-slate-400"><th className="rounded-l-xl px-4 py-3">Lesson</th><th className="px-4 py-3 text-right">Item</th><th className="px-4 py-3 text-right">Progress</th><th className="px-4 py-3">Status</th><th className="px-4 py-3 text-right">Best</th><th className="px-4 py-3 text-right">Attempt</th><th className="rounded-r-xl px-4 py-3">Terakhir</th></tr></thead>
          <tbody className="divide-y divide-slate-100">
            {(data.lessonProgress as Row[]).map((item) => <tr key={String(item.lesson_id)}><td className="px-4 py-4 font-black text-slate-900">{String(item.level).toUpperCase()} {String(item.typeLabel)} Pelajaran {Number(item.unit)}</td><td className="px-4 py-4 text-right font-black">{Number(item.items_viewed ?? 0)}/{Number(item.total_items ?? 0)}</td><td className="px-4 py-4 text-right font-black">{Number(item.progress_percent ?? 0)}%</td><td className="px-4 py-4"><StatusBadge status={String(item.statusLabel ?? "-")} /></td><td className="px-4 py-4 text-right font-black">{Number(item.best_score ?? 0)}%</td><td className="px-4 py-4 text-right font-black">{Number(item.attempt_count ?? 0)}</td><td className="px-4 py-4 font-semibold text-slate-600">{formatDateTime(item.last_activity_at as Date | string | null | undefined)}</td></tr>)}
          </tbody>
        </table>
      </section>

      <section className="overflow-x-auto rounded-2xl bg-white p-3 shadow-sm">
        <h2 className="px-1 pb-3 text-sm font-black text-slate-900">Materi Lemah</h2>
        <table className="w-full text-left text-xs">
          <thead><tr className="bg-slate-50 text-[10px] font-black uppercase tracking-widest text-slate-400"><th className="rounded-l-xl px-4 py-3">Materi</th><th className="px-4 py-3">Lesson</th><th className="px-4 py-3 text-right">Salah</th><th className="px-4 py-3 text-right">Attempt</th><th className="px-4 py-3 text-right">Correct</th><th className="rounded-r-xl px-4 py-3">Terakhir salah</th></tr></thead>
          <tbody className="divide-y divide-slate-100">
            {(data.weakItems as Row[]).map((item) => <tr key={String(item.id)}><td className="px-4 py-4 font-black text-slate-900">{String(item.title ?? "-")}</td><td className="px-4 py-4 font-semibold text-slate-500">{String(item.level).toUpperCase()} {String(item.type)} Pelajaran {Number(item.unit)}</td><td className="px-4 py-4 text-right font-black text-rose-600">{Number(item.wrong_count ?? 0)}</td><td className="px-4 py-4 text-right font-black">{Number(item.attempts ?? 0)}</td><td className="px-4 py-4 text-right font-black">{Number(item.correct_rate ?? 0)}%</td><td className="px-4 py-4 font-semibold text-slate-600">{formatDateTime(item.last_wrong_at as Date | string | null | undefined)}</td></tr>)}
          </tbody>
        </table>
      </section>

      <section className="overflow-x-auto rounded-2xl bg-white p-3 shadow-sm">
        <h2 className="px-1 pb-3 text-sm font-black text-slate-900">Riwayat Tes Bab</h2>
        <table className="w-full text-left text-xs">
          <thead><tr className="bg-slate-50 text-[10px] font-black uppercase tracking-widest text-slate-400"><th className="rounded-l-xl px-4 py-3">Tanggal</th><th className="px-4 py-3">Lesson</th><th className="px-4 py-3 text-right">Attempt</th><th className="px-4 py-3 text-right">Score</th><th className="px-4 py-3 text-right">Benar</th><th className="px-4 py-3 text-right">Salah</th><th className="px-4 py-3 text-right">Skip</th><th className="rounded-r-xl px-4 py-3">Status</th></tr></thead>
          <tbody className="divide-y divide-slate-100">
            {(data.attempts as AttemptRow[]).map((item) => <tr key={item.id}><td className="px-4 py-4 font-semibold text-slate-600">{formatDateTime(item.startedAt)}</td><td className="px-4 py-4 font-black text-slate-900">{item.level.toUpperCase()} {item.typeLabel} Pelajaran {item.unit}</td><td className="px-4 py-4 text-right font-black">{item.attemptNumber}</td><td className="px-4 py-4 text-right font-black">{item.score}%</td><td className="px-4 py-4 text-right font-black">{item.correctAnswers}</td><td className="px-4 py-4 text-right font-black">{item.wrongAnswers}</td><td className="px-4 py-4 text-right font-black">{item.skippedAnswers}</td><td className="px-4 py-4"><StatusBadge status={item.status === "completed" ? "Selesai" : "Berjalan"} /></td></tr>)}
          </tbody>
        </table>
      </section>
    </div>
  );
}
