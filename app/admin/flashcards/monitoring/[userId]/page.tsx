"use client";

import { use } from "react";
import Link from "next/link";
import { trpc } from "@/lib/trpc/client";
import { BarList, EmptyState, formatDateTime, formatDuration, MetricCard, StatusBadge } from "@/components/admin/KaigoMonitoringShared";

type MonitoringRow = Record<string, string | number | Date | null | undefined>;

export default function FlashcardMonitoringStudentDetailPage({ params }: { params: Promise<{ userId: string }> }) {
  const { userId } = use(params);
  const { data, isLoading } = trpc.adminFlashcard.monitoringStudentDetail.useQuery({ userId });

  if (isLoading) return <div className="h-64 animate-pulse rounded-2xl bg-white" />;
  if (!data) return <EmptyState title="Siswa tidak ditemukan" description="Data monitoring flashcard siswa tidak tersedia." />;
  const summary = data.summary as MonitoringRow;

  return (
    <div className="space-y-5">
      <div>
        <Link href="/admin/flashcards/monitoring" className="text-[10px] font-black uppercase tracking-[0.2em] text-[#F97316]">Kembali ke Monitoring</Link>
        <h1 className="mt-2 text-2xl font-black tracking-tight text-slate-950">{data.student.name || "Tanpa nama"}</h1>
        <p className="mt-1 text-xs font-semibold text-slate-500">{data.student.email} · Bergabung {formatDateTime(data.student.createdAt)}</p>
        <div className="mt-3 flex flex-wrap gap-2"><StatusBadge status={String(summary.activityStatus ?? "-")} /><StatusBadge status={String(summary.progressStatus ?? "-")} /></div>
      </div>

      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
        <MetricCard label="Mastery" value={`${Number(summary.masteryPercent ?? 0)}%`} />
        <MetricCard label="Correct rate" value={`${Number(summary.correctRate ?? 0)}%`} />
        <MetricCard label="Belum dipelajari" value={Number(summary.unseen_cards ?? 0)} />
        <MetricCard label="Masih dipelajari" value={Number(summary.learning_cards ?? 0)} />
        <MetricCard label="Dikuasai" value={`${Number(summary.mastered_cards ?? 0)}/${Number(summary.total_cards ?? 0)}`} />
        <MetricCard label="Total sesi" value={Number(summary.total_sessions ?? 0)} />
        <MetricCard label="Total durasi" value={formatDuration(Number(summary.duration_seconds ?? 0))} />
        <MetricCard label="Terakhir review" value={formatDateTime(summary.last_reviewed_at as Date | string | null | undefined)} />
      </div>

      <section className="rounded-2xl bg-white p-4 shadow-sm">
        <h2 className="text-sm font-black text-slate-900">Progres per Set</h2>
        <div className="mt-4"><BarList items={(data.sets as MonitoringRow[]).map((item) => ({ ...item, label: `${String(item.title ?? "-")} · ${Number(item.mastered_cards ?? 0)}/${Number(item.total_cards ?? 0)}` }))} labelKey="label" valueKey="mastery_percent" /></div>
      </section>

      <section className="overflow-x-auto rounded-2xl bg-white p-3 shadow-sm">
        <h2 className="px-1 pb-3 text-sm font-black text-slate-900">Kartu Sulit</h2>
        <table className="w-full text-left text-xs">
          <thead><tr className="bg-slate-50 text-[10px] font-black uppercase tracking-widest text-slate-400"><th className="rounded-l-xl px-4 py-3">Kartu</th><th className="px-4 py-3">Set</th><th className="px-4 py-3 text-right">Salah</th><th className="px-4 py-3 text-right">Review</th><th className="px-4 py-3">Status</th><th className="rounded-r-xl px-4 py-3">Terakhir</th></tr></thead>
          <tbody className="divide-y divide-slate-100">
            {(data.difficultCards as MonitoringRow[]).map((item) => <tr key={String(item.id)}><td className="px-4 py-4"><p className="font-black text-slate-900">{String(item.term ?? "-")}</p><p className="mt-0.5 font-semibold text-slate-500">{String(item.reading || item.definition || "-")}</p></td><td className="px-4 py-4 font-semibold text-slate-500">{String(item.set_title ?? "-")}</td><td className="px-4 py-4 text-right font-black text-rose-600">{Number(item.incorrect_count ?? 0)}</td><td className="px-4 py-4 text-right font-black">{Number(item.review_count ?? 0)}</td><td className="px-4 py-4"><StatusBadge status={item.status === "dikuasai" ? "Dikuasai" : "Masih Dipelajari"} /></td><td className="px-4 py-4 font-semibold text-slate-600">{formatDateTime(item.last_reviewed_at as Date | string | null | undefined)}</td></tr>)}
          </tbody>
        </table>
      </section>

      <section className="overflow-x-auto rounded-2xl bg-white p-3 shadow-sm">
        <h2 className="px-1 pb-3 text-sm font-black text-slate-900">Riwayat Sesi</h2>
        <table className="w-full text-left text-xs">
          <thead><tr className="bg-slate-50 text-[10px] font-black uppercase tracking-widest text-slate-400"><th className="rounded-l-xl px-4 py-3">Tanggal</th><th className="px-4 py-3">Set</th><th className="px-4 py-3">Mode</th><th className="px-4 py-3 text-right">Review</th><th className="px-4 py-3 text-right">Benar</th><th className="px-4 py-3 text-right">Salah</th><th className="px-4 py-3">Durasi</th><th className="rounded-r-xl px-4 py-3">Status</th></tr></thead>
          <tbody className="divide-y divide-slate-100">
            {(data.sessions as MonitoringRow[]).map((item) => <tr key={String(item.id)}><td className="px-4 py-4 font-semibold text-slate-600">{formatDateTime(item.started_at as Date | string | null | undefined)}</td><td className="px-4 py-4 font-black text-slate-900">{String(item.set_title ?? "-")}</td><td className="px-4 py-4 font-semibold text-slate-500">{String(item.mode ?? "-")}</td><td className="px-4 py-4 text-right font-black">{Number(item.cards_reviewed ?? 0)}</td><td className="px-4 py-4 text-right font-black">{Number(item.correct_count ?? 0)}</td><td className="px-4 py-4 text-right font-black">{Number(item.incorrect_count ?? 0)}</td><td className="px-4 py-4 font-semibold">{formatDuration(Number(item.duration_seconds ?? 0))}</td><td className="px-4 py-4"><StatusBadge status={item.status === "completed" ? "Selesai" : "Aktif"} /></td></tr>)}
          </tbody>
        </table>
      </section>
    </div>
  );
}
