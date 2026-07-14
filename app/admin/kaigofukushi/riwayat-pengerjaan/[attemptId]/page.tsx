"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { trpc } from "@/lib/trpc/client";
import { EmptyState, formatDateTime, formatDuration, MetricCard } from "@/components/admin/KaigoMonitoringShared";
import { stripHtml } from "@/lib/kaigofukushi/helpers";

export default function KaigoAttemptDetailPage() {
  const params = useParams<{ attemptId: string }>();
  const { data, isLoading } = trpc.adminKaigoMonitoring.attemptDetail.useQuery({ attemptId: params.attemptId, page: 1, limit: 100 });

  if (isLoading) return <div className="h-96 animate-pulse rounded-2xl bg-white" />;
  if (!data) return <EmptyState title="Attempt tidak ditemukan" description="Sesi pengerjaan tidak tersedia." />;

  return (
    <div className="space-y-5">
      <div>
        <Link href="/admin/kaigofukushi/riwayat-pengerjaan" className="text-[10px] font-black uppercase tracking-widest text-[#F97316]">← Riwayat Pengerjaan</Link>
        <h1 className="mt-1 text-2xl font-black tracking-tight text-slate-950">{data.attempt.title}</h1>
        <p className="mt-1 text-xs font-semibold text-slate-500">{data.attempt.studentName} · {data.attempt.studentEmail}</p>
      </div>

      <section className="grid grid-cols-2 gap-3 lg:grid-cols-6">
        <MetricCard label="Mulai" value={formatDateTime(data.attempt.startedAt)} />
        <MetricCard label="Selesai" value={formatDateTime(data.attempt.completedAt)} />
        <MetricCard label="Durasi" value={formatDuration(data.attempt.timeSpentSeconds)} />
        <MetricCard label="Soal" value={`${data.attempt.answered}/${data.attempt.totalQuestions}`} />
        <MetricCard label="Benar" value={data.attempt.correct} />
        <MetricCard label="Nilai" value={`${data.attempt.scorePercent}%`} />
      </section>

      <section className="rounded-2xl bg-white p-5 shadow-sm">
        <h2 className="text-sm font-black text-slate-950">Detail Jawaban</h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="bg-slate-50 text-[10px] font-black uppercase tracking-widest text-slate-400">
                <th className="rounded-l-xl px-4 py-3">Soal</th>
                <th className="px-4 py-3">Bidang</th>
                <th className="px-4 py-3">Jawaban siswa</th>
                <th className="px-4 py-3">Jawaban benar</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Durasi</th>
                <th className="rounded-r-xl px-4 py-3">Pembahasan</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {data.answers.map((item) => {
                const selected = item.choices.find((choice) => choice.id === item.selectedChoiceId);
                const correct = item.choices.find((choice) => choice.id === item.correctChoiceId);
                return (
                  <tr key={item.questionId}>
                    <td className="max-w-md px-4 py-4">
                      <p className="font-black text-slate-900">No. {item.number}</p>
                      <p className="mt-1 line-clamp-2 font-semibold text-slate-500">{stripHtml(item.promptHtml)}</p>
                    </td>
                    <td className="px-4 py-4 font-bold">{item.subjectName}</td>
                    <td className="px-4 py-4 font-semibold">{selected ? `${selected.label}. ${stripHtml(selected.html)}` : "-"}</td>
                    <td className="px-4 py-4 font-semibold">{correct ? `${correct.label}. ${stripHtml(correct.html)}` : "-"}</td>
                    <td className="px-4 py-4 font-black">{item.isSkipped ? "Tidak dijawab" : item.isCorrect ? "Benar" : "Salah"}</td>
                    <td className="px-4 py-4 font-semibold">{formatDuration(item.durationSeconds ?? 0)}</td>
                    <td className="px-4 py-4 font-semibold">{item.explanationViewed ? "Dibuka" : "Belum"}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
