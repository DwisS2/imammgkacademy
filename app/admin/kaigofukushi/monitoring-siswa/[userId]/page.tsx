"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { trpc } from "@/lib/trpc/client";
import { EmptyState, formatDateTime, formatDuration, MetricCard, StatusBadge } from "@/components/admin/KaigoMonitoringShared";

export default function KaigoStudentDetailPage() {
  const params = useParams<{ userId: string }>();
  const { data, isLoading } = trpc.adminKaigoMonitoring.studentDetail.useQuery({ userId: params.userId });

  if (isLoading) return <div className="h-96 animate-pulse rounded-2xl bg-white" />;
  if (!data) return <EmptyState title="Siswa tidak ditemukan" description="Data siswa tidak tersedia atau sudah dihapus." />;

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <Link href="/admin/kaigofukushi/monitoring-siswa" className="text-[10px] font-black uppercase tracking-widest text-[#F97316]">← Monitoring Siswa</Link>
          <h1 className="mt-1 text-2xl font-black tracking-tight text-slate-950">{data.student.name || "Tanpa nama"}</h1>
          <p className="mt-1 text-xs font-semibold text-slate-500">{data.student.email}</p>
        </div>
        <StatusBadge status={data.summary.status} />
      </div>

      <section className="grid grid-cols-1 gap-4 rounded-2xl bg-white p-5 shadow-sm md:grid-cols-4">
        <div>
          <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Tanggal bergabung</p>
          <p className="mt-1 text-sm font-black text-slate-900">{formatDateTime(data.student.createdAt)}</p>
        </div>
        <div>
          <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Terakhir aktif</p>
          <p className="mt-1 text-sm font-black text-slate-900">{formatDateTime(data.summary.lastActivityAt)}</p>
        </div>
        <div>
          <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Kontak</p>
          <p className="mt-1 text-sm font-black text-slate-900">{data.student.phone || "-"}</p>
        </div>
        <div>
          <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Kelas/grup</p>
          <p className="mt-1 text-sm font-black text-slate-900">-</p>
        </div>
      </section>

      <section className="grid grid-cols-2 gap-3 lg:grid-cols-6">
        <MetricCard label="Sesi" value={data.summary.totalAttempts} />
        <MetricCard label="Soal" value={data.summary.totalAnswered} />
        <MetricCard label="Benar" value={data.summary.correctAnswers} />
        <MetricCard label="Salah" value={data.summary.wrongAnswers} />
        <MetricCard label="Akurasi" value={`${data.summary.accuracy}%`} />
        <MetricCard label="Durasi" value={formatDuration(data.summary.totalDurationSeconds)} />
      </section>

      <section className="grid grid-cols-1 gap-5 xl:grid-cols-[1fr_1fr]">
        <div className="rounded-2xl bg-white p-5 shadow-sm">
          <h2 className="text-sm font-black text-slate-950">Progres Paket Tahunan</h2>
          <div className="mt-4 space-y-3">
            {data.yearProgress.length === 0 ? (
              <p className="text-xs font-semibold text-slate-500">Belum ada paket tahunan yang dimulai.</p>
            ) : data.yearProgress.map((item) => (
              <div key={item.year} className="grid grid-cols-[70px_1fr_70px] items-center gap-3 text-xs">
                <span className="font-black text-slate-900">{item.year}</span>
                <span className="h-2 rounded-full bg-orange-50">
                  <span className="block h-2 rounded-full bg-[#F97316]" style={{ width: `${Math.min(100, Math.round((item.answered / Math.max(1, item.totalQuestions)) * 100))}%` }} />
                </span>
                <span className="text-right font-black text-slate-700">{item.completed ? `${item.bestScore}%` : `${item.answered}/${item.totalQuestions}`}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl bg-white p-5 shadow-sm">
          <h2 className="text-sm font-black text-slate-950">Akurasi per Bidang</h2>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="text-[10px] uppercase tracking-widest text-slate-400">
                <tr><th className="py-2">Bidang</th><th className="text-right">Soal</th><th className="text-right">Benar</th><th className="text-right">Akurasi</th></tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {data.subjectAccuracy.map((item) => (
                  <tr key={item.subjectId}>
                    <td className="py-3 font-bold text-slate-700">{item.subjectName}{item.needsReview && <span className="ml-2 rounded-full bg-rose-50 px-2 py-0.5 text-[9px] font-black text-rose-700">Ulangi</span>}</td>
                    <td className="py-3 text-right font-black">{item.answered}</td>
                    <td className="py-3 text-right font-black">{item.correct}</td>
                    <td className="py-3 text-right font-black">{item.accuracy}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="rounded-2xl bg-white p-5 shadow-sm">
        <h2 className="text-sm font-black text-slate-950">Riwayat Sesi</h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="bg-slate-50 text-[10px] font-black uppercase tracking-widest text-slate-400">
                <th className="rounded-l-xl px-4 py-3">Tanggal</th>
                <th className="px-4 py-3">Jenis</th>
                <th className="px-4 py-3">Paket/Bidang</th>
                <th className="px-4 py-3 text-right">Soal</th>
                <th className="px-4 py-3 text-right">Benar</th>
                <th className="px-4 py-3 text-right">Nilai</th>
                <th className="px-4 py-3">Durasi</th>
                <th className="px-4 py-3">Status</th>
                <th className="rounded-r-xl px-4 py-3 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {data.attempts.map((attempt) => (
                <tr key={attempt.id}>
                  <td className="px-4 py-4 font-semibold">{formatDateTime(attempt.startedAt)}</td>
                  <td className="px-4 py-4 font-bold">{attempt.modeLabel}</td>
                  <td className="px-4 py-4 font-bold">{attempt.title}</td>
                  <td className="px-4 py-4 text-right font-black">{attempt.answered}/{attempt.totalQuestions}</td>
                  <td className="px-4 py-4 text-right font-black">{attempt.correct}</td>
                  <td className="px-4 py-4 text-right font-black">{attempt.scorePercent}%</td>
                  <td className="px-4 py-4 font-semibold">{formatDuration(attempt.timeSpentSeconds)}</td>
                  <td className="px-4 py-4 font-semibold">{attempt.statusLabel}</td>
                  <td className="px-4 py-4 text-right">
                    <Link href={`/admin/kaigofukushi/riwayat-pengerjaan/${attempt.id}`} className="rounded-xl bg-slate-900 px-3 py-2 text-[10px] font-black uppercase tracking-wider text-white">Detail</Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
