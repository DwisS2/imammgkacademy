"use client";

import Link from "next/link";
import { use } from "react";
import { trpc } from "@/lib/trpc/client";
import { EmptyState, MetricCard, StatusBadge, formatDateTime, formatDuration } from "@/components/admin/KaigoMonitoringShared";

type ExamProgressItem = {
  examId: string;
  round: string;
  title: string;
  totalQuestions: number;
  status: string;
  answered: number;
  bestScore: number;
};

export default function MogiStudentDetailPage(props: { params: Promise<{ userId: string }> }) {
  const { userId } = use(props.params);
  const { data, isLoading, error } = trpc.adminMogi.studentDetail.useQuery({ userId });

  if (isLoading) return <div className="h-80 animate-pulse rounded-2xl bg-white" />;
  if (error || !data) return <EmptyState title="Detail siswa tidak ditemukan" description={error?.message ?? "Periksa kembali data siswa."} />;

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#F97316]">Kaigo Fukushi / MOGI Tryout</p>
          <h1 className="mt-1 text-2xl font-black tracking-tight text-slate-950">{data.student.name || "Tanpa nama"}</h1>
          <p className="mt-1 text-xs font-semibold text-slate-500">{data.student.email}</p>
        </div>
        <Link href="/admin/kaigofukushi/mogi/monitoring-siswa" className="rounded-xl bg-white px-4 py-2 text-xs font-black text-slate-600 shadow-sm">Kembali</Link>
      </div>

      <section className="rounded-2xl bg-white p-5 shadow-sm">
        <div className="grid gap-3 md:grid-cols-4">
          <div>
            <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Bergabung</p>
            <p className="mt-1 text-xs font-bold text-slate-700">{formatDateTime(data.student.createdAt)}</p>
          </div>
          <div>
            <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Terakhir aktif</p>
            <p className="mt-1 text-xs font-bold text-slate-700">{formatDateTime(data.summary.lastActivityAt)}</p>
          </div>
          <div><StatusBadge status={data.summary.activityStatus} /></div>
          <div><StatusBadge status={data.summary.performanceStatus} /></div>
        </div>
      </section>

      <div className="grid gap-3 md:grid-cols-4">
        <MetricCard label="Total sesi" value={data.summary.totalSessions} />
        <MetricCard label="Ujian selesai" value={data.summary.completedSessions} />
        <MetricCard label="Total soal" value={data.summary.totalAnswered} />
        <MetricCard label="Akurasi" value={`${data.summary.accuracy}%`} />
        <MetricCard label="Benar" value={data.summary.correctAnswers} />
        <MetricCard label="Salah" value={data.summary.wrongAnswers} />
        <MetricCard label="Nilai terakhir / terbaik" value={`${data.summary.lastScore}% / ${data.summary.bestScore}%`} />
        <MetricCard label="Total durasi" value={formatDuration(data.summary.totalDurationSeconds)} />
      </div>

      <section className="rounded-2xl bg-white p-5 shadow-sm">
        <h2 className="text-sm font-black text-slate-950">Progres per ujian</h2>
        <div className="mt-4 grid gap-2 md:grid-cols-2">
          {(data.examProgress as ExamProgressItem[]).map((exam) => (
            <div key={exam.examId} className="rounded-xl bg-slate-50 p-4">
              <p className="text-sm font-black text-slate-900">{exam.round}</p>
              <p className="mt-1 line-clamp-1 text-[11px] font-semibold text-slate-500">{exam.title}</p>
              <p className="mt-2 text-xs font-black text-[#F97316]">{exam.status === "not_started" ? "Belum mulai" : exam.status} · {exam.answered}/{exam.totalQuestions} soal · terbaik {exam.bestScore}%</p>
            </div>
          ))}
        </div>
      </section>

      <section className="overflow-x-auto rounded-2xl bg-white p-3 shadow-sm">
        <h2 className="px-2 py-2 text-sm font-black text-slate-950">Riwayat attempt</h2>
        {!data.attempts.length ? <EmptyState title="Belum ada attempt" description="Siswa belum memulai MOGI Tryout." /> : (
          <table className="w-full text-left text-xs">
            <thead><tr className="bg-slate-50 text-[10px] font-black uppercase tracking-widest text-slate-400"><th className="rounded-l-xl px-4 py-3">Tanggal</th><th className="px-4 py-3">Ujian</th><th className="px-4 py-3">Status</th><th className="px-4 py-3 text-right">Nilai</th><th className="px-4 py-3 text-right">Benar/Salah/Skip</th><th className="px-4 py-3">Durasi</th><th className="rounded-r-xl px-4 py-3 text-right">Aksi</th></tr></thead>
            <tbody className="divide-y divide-slate-100">
              {data.attempts.map((attempt) => (
                <tr key={attempt.id}>
                  <td className="px-4 py-4 font-semibold">{formatDateTime(attempt.startedAt)}</td>
                  <td className="px-4 py-4 font-black">{attempt.round}</td>
                  <td className="px-4 py-4 font-semibold">{attempt.status}</td>
                  <td className="px-4 py-4 text-right font-black">{attempt.scorePercent}%</td>
                  <td className="px-4 py-4 text-right font-black">{attempt.correct}/{Math.max(0, attempt.answered - attempt.correct)}/{attempt.skipped}</td>
                  <td className="px-4 py-4 font-semibold">{formatDuration(attempt.durationSeconds)}</td>
                  <td className="px-4 py-4 text-right"><Link href={`/admin/kaigofukushi/mogi/riwayat-pengerjaan/${attempt.id}`} className="rounded-xl bg-slate-900 px-3 py-2 text-[10px] font-black uppercase tracking-wider text-white">Detail</Link></td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>
    </div>
  );
}
