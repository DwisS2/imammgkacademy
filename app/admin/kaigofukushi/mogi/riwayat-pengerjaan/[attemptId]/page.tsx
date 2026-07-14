"use client";

import Link from "next/link";
import { use } from "react";
import { trpc } from "@/lib/trpc/client";
import { EmptyState, formatDateTime, formatDuration } from "@/components/admin/KaigoMonitoringShared";

type MogiAttemptExplanation = {
  penjelasan_id?: string;
  cara_cepat?: string;
  inti_soal?: string;
  materi_inti?: string;
  jebakan_soal?: string;
  penjelasan_ja?: string;
  hafalan_10detik?: string;
  keyword_kokushi?: string[];
};

export default function MogiAttemptDetailPage(props: { params: Promise<{ attemptId: string }> }) {
  const { attemptId } = use(props.params);
  const { data, isLoading, error } = trpc.adminMogi.attemptDetail.useQuery({ attemptId });

  if (isLoading) return <div className="h-80 animate-pulse rounded-2xl bg-white" />;
  if (error || !data) return <EmptyState title="Attempt tidak ditemukan" description={error?.message ?? "Periksa kembali riwayat pengerjaan."} />;

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#F97316]">Kaigo Fukushi / MOGI Tryout</p>
          <h1 className="mt-1 text-2xl font-black tracking-tight text-slate-950">Detail Attempt MOGI</h1>
          <p className="mt-1 text-xs font-semibold text-slate-500">{data.attempt.studentName || "Tanpa nama"} · {data.attempt.round}</p>
        </div>
        <Link href="/admin/kaigofukushi/mogi/riwayat-pengerjaan" className="rounded-xl bg-white px-4 py-2 text-xs font-black text-slate-600 shadow-sm">Kembali</Link>
      </div>

      <section className="grid gap-3 rounded-2xl bg-white p-5 text-xs font-semibold text-slate-600 shadow-sm md:grid-cols-4">
        <p><span className="font-black text-slate-900">Mulai:</span> {formatDateTime(data.attempt.startedAt)}</p>
        <p><span className="font-black text-slate-900">Selesai:</span> {formatDateTime(data.attempt.completedAt)}</p>
        <p><span className="font-black text-slate-900">Durasi:</span> {formatDuration(data.attempt.durationSeconds)}</p>
        <p><span className="font-black text-slate-900">Nilai:</span> {data.attempt.scorePercent}%</p>
      </section>

      <section className="space-y-3">
        {data.answers.length ? data.answers.map((answer) => (
          <article key={answer.questionId} className="rounded-2xl bg-white p-5 shadow-sm">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-lg bg-orange-50 px-2.5 py-1 text-xs font-black text-[#F97316]">No. {answer.number}</span>
              <span className={answer.isCorrect ? "text-xs font-black text-emerald-600" : "text-xs font-black text-rose-600"}>{answer.isCorrect ? "Benar" : "Salah"}</span>
              {answer.isArchived ? <span className="rounded-full bg-slate-100 px-2 py-1 text-[10px] font-black uppercase tracking-wider text-slate-500">Soal diarsipkan</span> : null}
            </div>
            <div className="kaigo-rich-text mt-3 text-sm font-bold leading-relaxed text-slate-900" dangerouslySetInnerHTML={{ __html: answer.questionJa }} />
            <div className="mt-3 grid gap-2 md:grid-cols-2">
              <p className="rounded-xl bg-slate-50 p-3 text-xs font-semibold text-slate-600">Jawaban siswa: <span className="font-black">{answer.selectedOption ?? "-"}</span></p>
              <p className="rounded-xl bg-emerald-50 p-3 text-xs font-semibold text-emerald-700">Jawaban benar: <span className="font-black">{answer.correctAnswer}</span></p>
            </div>
            {(() => {
              const explanation = answer.explanation as MogiAttemptExplanation | null;
              return (
                <div className="mt-3 rounded-xl bg-[#fffaf5] p-3 text-xs font-semibold leading-relaxed text-slate-600">
                  <p className="text-[10px] font-black uppercase tracking-widest text-[#F97316]">Pembahasan</p>
                  <div className="kaigo-rich-text mt-2" dangerouslySetInnerHTML={{ __html: explanation?.penjelasan_id || "Pembahasan belum tersedia." }} />
                  {[
                    ["Cara Cepat", explanation?.cara_cepat, "bg-amber-50 text-amber-800"],
                    ["Inti Soal", explanation?.inti_soal, "bg-blue-50 text-blue-800"],
                    ["Jawaban Soal", explanation?.materi_inti, "bg-rose-50 text-rose-800"],
                    ["Penjelasan Hasil", explanation?.jebakan_soal, "bg-slate-50 text-slate-700"],
                    ["Hafalan Logis", explanation?.hafalan_10detik, "bg-violet-50 text-violet-800"],
                    ["Penjelasan Jepang", explanation?.penjelasan_ja, "bg-slate-50 text-slate-700"],
                  ].map(([label, html, className]) => html ? (
                    <div key={label} className={`kaigo-rich-text mt-2 rounded-lg p-2 ${className}`}>
                      <p className="text-[9px] font-black uppercase tracking-widest">{label}</p>
                      <div className="mt-1" dangerouslySetInnerHTML={{ __html: html }} />
                    </div>
                  ) : null)}
                  {explanation?.keyword_kokushi?.length ? (
                    <div className="mt-2 flex flex-wrap gap-1">
                      {explanation.keyword_kokushi.map((keyword) => <span key={keyword} className="rounded-full bg-[#0c1827] px-2 py-0.5 text-[9px] font-black text-orange-300">{keyword}</span>)}
                    </div>
                  ) : null}
                </div>
              );
            })()}
          </article>
        )) : <EmptyState title="Belum ada jawaban" description="Sesi ini belum menyimpan jawaban siswa." />}
      </section>
    </div>
  );
}
