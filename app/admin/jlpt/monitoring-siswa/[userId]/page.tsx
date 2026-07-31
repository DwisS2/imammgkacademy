"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { trpc } from "@/lib/trpc/client";
import {
  EMPTY_VALUE,
  formatAdminDateTime,
  formatAdminDuration,
  formatScore,
  JlptDataState,
  JlptDetailLink,
  JlptMetricCard,
  JlptStatusBadge,
  JlptTableSkeleton,
} from "@/components/admin/JlptMonitoringShared";

export default function JlptStudentDetailPage() {
  const { userId } = useParams<{ userId: string }>();
  const detail = trpc.adminJlptMonitoring.studentDetail.useQuery({ userId });

  if (detail.isLoading) return <JlptTableSkeleton rows={8} />;
  if (detail.isError) {
    return (
      <JlptDataState
        title={detail.error.data?.code === "NOT_FOUND" ? "Siswa tidak ditemukan" : "Detail siswa gagal dimuat"}
        description={detail.error.message}
        action={<button type="button" onClick={() => detail.refetch()} className="rounded-xl bg-slate-900 px-4 py-2 text-xs font-black text-white">Coba lagi</button>}
      />
    );
  }
  if (!detail.data) return null;
  const { student, summary, performance, attempts } = detail.data;
  const accuracy = summary.answered ? Math.round((summary.correct / summary.answered) * 1000) / 10 : null;

  return (
    <div className="space-y-5">
      <header className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <Link href="/admin/jlpt/monitoring-siswa" className="text-[11px] font-black text-[#C2410C] hover:underline">Kembali ke Monitoring Siswa</Link>
          <h1 className="mt-2 text-2xl font-black tracking-tight text-slate-950">{student.name || "Tanpa nama"}</h1>
          <p className="mt-1 text-xs font-semibold text-slate-500">{student.email}</p>
        </div>
        <JlptStatusBadge status={student.accessStatus} />
      </header>

      <section className="grid grid-cols-1 gap-4 rounded-2xl border border-slate-100 bg-white p-5 shadow-sm md:grid-cols-2 xl:grid-cols-4">
        <Identity label="Email" value={student.email} />
        <Identity label="Telepon" value={student.phone || EMPTY_VALUE} />
        <Identity label="Bergabung" value={formatAdminDateTime(student.createdAt)} />
        <Identity label="Akses berakhir" value={formatAdminDateTime(student.accessExpirationDate)} />
      </section>

      <section aria-label="Ringkasan siswa" className="grid grid-cols-2 gap-3 lg:grid-cols-4 2xl:grid-cols-8">
        <JlptMetricCard label="Attempt" value={summary.totalAttempts} />
        <JlptMetricCard label="Selesai" value={summary.completedAttempts} />
        <JlptMetricCard label="Belum selesai" value={summary.unfinishedAttempts} />
        <JlptMetricCard label="Terjawab" value={summary.answered} />
        <JlptMetricCard label="Ketepatan" value={accuracy === null ? EMPTY_VALUE : `${formatScore(accuracy)}%`} />
        <JlptMetricCard label="Rata-rata" value={formatScore(summary.averageScore)} hint="Attempt selesai" />
        <JlptMetricCard label="Terbaik" value={formatScore(summary.bestScore)} hint="Attempt selesai" />
        <JlptMetricCard label="Waktu" value={formatAdminDuration(summary.durationSeconds)} />
      </section>

      <section className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
        <div>
          <h2 className="text-sm font-black text-slate-950">Performa per paket</h2>
          <p className="mt-1 text-[11px] font-semibold text-slate-500">Nilai hanya dihitung dari attempt yang sudah selesai.</p>
        </div>
        <div className="mt-4 overflow-x-auto">
          {performance.length ? (
            <table className="min-w-[720px] w-full text-left text-xs">
              <thead className="bg-slate-50 text-[10px] font-black uppercase tracking-[0.12em] text-slate-500">
                <tr><th className="rounded-l-xl px-4 py-3">Level</th><th className="px-4 py-3">Paket</th><th className="px-4 py-3 text-right">Attempt</th><th className="px-4 py-3 text-right">Selesai</th><th className="px-4 py-3 text-right">Rata-rata</th><th className="rounded-r-xl px-4 py-3 text-right">Terbaik</th></tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {performance.map((item) => (
                  <tr key={item.examId}>
                    <td className="px-4 py-3 font-black text-slate-700">{item.level}</td>
                    <td className="px-4 py-3 font-bold text-slate-900">{item.examTitle}</td>
                    <td className="px-4 py-3 text-right font-black">{item.attempts}</td>
                    <td className="px-4 py-3 text-right font-black">{item.completed}</td>
                    <td className="px-4 py-3 text-right font-black">{formatScore(item.averageScore)}</td>
                    <td className="px-4 py-3 text-right font-black">{formatScore(item.bestScore)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : <JlptDataState title="Belum ada performa" description="Siswa ini belum memulai paket ujian JLPT." />}
        </div>
      </section>

      <section className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm">
        <div className="p-5">
          <h2 className="text-sm font-black text-slate-950">Attempt terbaru</h2>
          <p className="mt-1 text-[11px] font-semibold text-slate-500">Progres attempt aktif menggunakan jumlah jawaban snapshot saat ini.</p>
        </div>
        <div className="overflow-x-auto">
          {attempts.length ? (
            <table className="min-w-[980px] w-full text-left text-xs">
              <thead className="bg-slate-50 text-[10px] font-black uppercase tracking-[0.12em] text-slate-500">
                <tr><th className="px-4 py-3">Paket</th><th className="px-4 py-3">Mulai</th><th className="px-4 py-3">Status</th><th className="px-4 py-3">Progres</th><th className="px-4 py-3 text-right">Benar</th><th className="px-4 py-3 text-right">Nilai</th><th className="px-4 py-3">Durasi</th><th className="px-4 py-3 text-right">Tindakan</th></tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {attempts.map((attempt) => (
                  <tr key={attempt.id}>
                    <td className="px-4 py-3"><p className="font-black text-slate-900">{attempt.examTitle}</p><p className="mt-0.5 text-[10px] font-bold text-slate-400">{attempt.level} · {attempt.modeLabel}</p></td>
                    <td className="px-4 py-3 font-semibold text-slate-600">{formatAdminDateTime(attempt.startedAt)}</td>
                    <td className="px-4 py-3"><JlptStatusBadge status={attempt.statusLabel} /></td>
                    <td className="px-4 py-3 font-black">{attempt.answered}/{attempt.totalQuestions}</td>
                    <td className="px-4 py-3 text-right font-black">{attempt.correct}</td>
                    <td className="px-4 py-3 text-right font-black">{formatScore(attempt.score)}</td>
                    <td className="px-4 py-3 font-semibold">{formatAdminDuration(attempt.durationSeconds)}</td>
                    <td className="px-4 py-3 text-right"><JlptDetailLink href={`/admin/jlpt/riwayat-pengerjaan/${attempt.id}`} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : <JlptDataState title="Belum ada attempt" description="Riwayat akan tampil setelah siswa mulai mengerjakan paket JLPT." />}
        </div>
      </section>
    </div>
  );
}

function Identity({ label, value }: { label: string; value: string }) {
  return (
    <div className="min-w-0">
      <p className="text-[10px] font-black uppercase tracking-[0.14em] text-slate-400">{label}</p>
      <p className="mt-1 truncate text-sm font-black text-slate-900">{value}</p>
    </div>
  );
}

