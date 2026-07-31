"use client";

/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { useParams } from "next/navigation";
import { useState } from "react";
import { trpc } from "@/lib/trpc/client";
import { JlptExplanation } from "@/components/jlpt/JlptExplanation";
import { sanitizeExplanationHtml } from "@/lib/jlpt/explanation-format";
import {
  EMPTY_VALUE,
  formatAdminDateTime,
  formatAdminDuration,
  formatScore,
  JlptDataState,
  JlptMetricCard,
  JlptPagination,
  JlptStatusBadge,
  JlptTableSkeleton,
} from "@/components/admin/JlptMonitoringShared";

const controlClass = "min-h-10 rounded-xl border border-slate-200 bg-white px-3 text-xs font-bold text-slate-700 outline-none transition focus-visible:border-orange-300 focus-visible:ring-2 focus-visible:ring-orange-100";

export default function JlptAttemptDetailPage() {
  const { attemptId } = useParams<{ attemptId: string }>();
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(20);
  const [section, setSection] = useState("");
  const [answerStatus, setAnswerStatus] = useState("");
  const [search, setSearch] = useState("");
  const detail = trpc.adminJlptMonitoring.attemptDetail.useQuery({
    attemptId,
    page,
    limit,
    section: section || undefined,
    answerStatus: answerStatus ? answerStatus as "correct" | "wrong" | "blank" : undefined,
    search: search || undefined,
  });

  if (detail.isLoading && !detail.data) return <JlptTableSkeleton rows={8} />;
  if (detail.isError) {
    return (
      <JlptDataState
        title={detail.error.data?.code === "NOT_FOUND" ? "Attempt tidak ditemukan" : "Detail attempt gagal dimuat"}
        description={detail.error.message}
        action={<button type="button" onClick={() => detail.refetch()} className="rounded-xl bg-slate-900 px-4 py-2 text-xs font-black text-white">Coba lagi</button>}
      />
    );
  }
  if (!detail.data) return null;
  const { attempt, sections, questions, questionPagination } = detail.data;
  const accuracy = attempt.answered ? Math.round((attempt.correct / attempt.answered) * 1000) / 10 : null;

  function resetFilters() {
    setPage(1);
    setSection("");
    setAnswerStatus("");
    setSearch("");
  }

  return (
    <div className="space-y-5">
      <header className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <Link href="/admin/jlpt/riwayat-pengerjaan" className="text-[11px] font-black text-[#C2410C] hover:underline">Kembali ke Riwayat Pengerjaan</Link>
          <h1 className="mt-2 text-2xl font-black tracking-tight text-slate-950">Detail Attempt</h1>
          <p className="mt-1 text-xs font-semibold text-slate-500">{attempt.exam.title} · {attempt.student.name || "Tanpa nama"}</p>
        </div>
        <JlptStatusBadge status={attempt.statusLabel} />
      </header>

      <section className="grid grid-cols-1 gap-4 rounded-2xl border border-slate-100 bg-white p-5 shadow-sm md:grid-cols-2 xl:grid-cols-5">
        <Identity label="Siswa" value={attempt.student.name || "Tanpa nama"} detail={attempt.student.email} />
        <Identity label="Paket" value={attempt.exam.title} detail={`${attempt.exam.level} · ${attempt.modeLabel}`} />
        <Identity label="Mulai" value={formatAdminDateTime(attempt.startedAt)} />
        <Identity label="Selesai" value={formatAdminDateTime(attempt.completedAt)} />
        <Identity label="Durasi" value={formatAdminDuration(attempt.durationSeconds)} detail={attempt.status === "completed" ? "Durasi final" : "Sampai aktivitas terakhir"} />
      </section>

      {attempt.status !== "completed" ? (
        <div className="rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs font-semibold leading-5 text-amber-900">
          Attempt ini belum selesai. Nilai akhir tidak ditampilkan dan jumlah jawaban dapat berubah sampai attempt dikunci.
        </div>
      ) : null}

      <section aria-label="Ringkasan hasil" className="grid grid-cols-2 gap-3 lg:grid-cols-3 2xl:grid-cols-6">
        <JlptMetricCard label="Nilai akhir" value={formatScore(attempt.score)} />
        <JlptMetricCard label="Terjawab" value={`${attempt.answered}/${attempt.totalQuestions}`} />
        <JlptMetricCard label="Benar" value={attempt.correct} />
        <JlptMetricCard label="Salah" value={attempt.wrong} />
        <JlptMetricCard label="Kosong" value={attempt.blank} />
        <JlptMetricCard label="Ketepatan" value={accuracy === null ? EMPTY_VALUE : `${formatScore(accuracy)}%`} hint="Benar dari soal terjawab" />
      </section>

      <section className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
        <h2 className="text-sm font-black text-slate-950">Hasil per bagian</h2>
        <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3">
          {sections.map((item) => (
            <div key={item.code} className="rounded-xl border border-slate-100 bg-slate-50 p-4">
              <p className="font-black text-slate-900">{item.label}</p>
              <div className="mt-3 grid grid-cols-4 gap-2 text-center">
                <SectionMetric label="Benar" value={item.correct} />
                <SectionMetric label="Salah" value={item.wrong} />
                <SectionMetric label="Kosong" value={item.blank} />
                <SectionMetric label="Ketepatan" value={item.accuracy === null ? EMPTY_VALUE : `${formatScore(item.accuracy)}%`} />
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm">
        <div className="border-b border-slate-100 p-5">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-sm font-black text-slate-950">Detail jawaban snapshot</h2>
              <p className="mt-1 text-[11px] font-semibold text-slate-500">Soal, pilihan, kunci, passage, dan pembahasan dibaca dari snapshot attempt.</p>
            </div>
            {(section || answerStatus || search) ? <button type="button" onClick={resetFilters} className="self-start rounded-xl border border-orange-200 px-3 py-2 text-xs font-black text-[#C2410C] hover:bg-orange-50">Reset filter</button> : null}
          </div>
          <div className="mt-4 grid grid-cols-1 gap-2 md:grid-cols-3">
            <label className="grid gap-1 text-[10px] font-black text-slate-500">
              Bagian
              <select value={section} onChange={(event) => { setSection(event.target.value); setPage(1); }} className={controlClass}>
                <option value="">Semua bagian</option>
                {sections.map((item) => <option key={item.code} value={item.code}>{item.label}</option>)}
              </select>
            </label>
            <label className="grid gap-1 text-[10px] font-black text-slate-500">
              Status jawaban
              <select value={answerStatus} onChange={(event) => { setAnswerStatus(event.target.value); setPage(1); }} className={controlClass}>
                <option value="">Semua status</option>
                <option value="correct">Benar</option>
                <option value="wrong">Salah</option>
                <option value="blank">Kosong</option>
              </select>
            </label>
            <label className="grid gap-1 text-[10px] font-black text-slate-500">
              Cari soal
              <input value={search} onChange={(event) => { setSearch(event.target.value); setPage(1); }} placeholder="Nomor atau isi soal" className={controlClass} />
            </label>
          </div>
        </div>

        {detail.isFetching ? <div className="h-1 animate-pulse bg-orange-300" /> : null}
        <div className="space-y-3 p-4">
          {!questions.length ? (
            <JlptDataState title="Tidak ada jawaban sesuai filter" description="Ubah atau reset filter detail jawaban." />
          ) : questions.map((question) => (
            <details key={question.id} className="group rounded-xl border border-slate-200 bg-white open:border-orange-200">
              <summary className="flex cursor-pointer list-none flex-wrap items-center gap-3 px-4 py-3 outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-orange-200">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-slate-100 text-xs font-black text-slate-700">{question.questionNumber ?? question.orderIndex + 1}</span>
                <span className="min-w-0 flex-1">
                  <span className="block font-black text-slate-900">{question.sectionName}{question.subsectionName ? ` · ${question.subsectionName}` : ""}</span>
                  <span className="mt-0.5 block truncate text-[11px] font-semibold text-slate-500">{question.questionText}</span>
                </span>
                <AnswerBadge status={question.answerStatus} />
                <span className="text-[11px] font-black text-slate-500">Siswa: {question.chosenAnswer || EMPTY_VALUE}</span>
                <span className="text-[11px] font-black text-slate-500">Kunci: {question.correctAnswer}</span>
              </summary>
              <div className="border-t border-slate-100 p-4">
                {question.passageHtml ? <SnapshotHtml html={question.passageHtml} className="mb-4 rounded-xl bg-slate-50 p-4" /> : null}
                {question.imageUrls.length ? (
                  <div className="mb-4 flex flex-wrap gap-3">
                    {question.imageUrls.map((url, index) => <img key={`${url}-${index}`} src={url} alt={`Media snapshot soal ${question.questionNumber ?? question.orderIndex + 1}`} className="max-h-72 max-w-full rounded-xl border border-slate-200 object-contain" />)}
                  </div>
                ) : null}
                {question.audioUrl ? <audio className="mb-4 w-full max-w-xl" controls preload="none" src={question.audioUrl}>Browser tidak mendukung audio.</audio> : null}
                {question.questionHtml ? <SnapshotHtml html={question.questionHtml} className="text-base font-bold leading-8" /> : <p lang="ja" className="whitespace-pre-wrap text-base font-bold leading-8 text-slate-900">{question.questionText}</p>}
                <div className="mt-4 grid gap-2 md:grid-cols-2">
                  {question.options.map((option, index) => {
                    const letter = String.fromCharCode(65 + index);
                    const isChosen = question.chosenAnswer === letter;
                    const isCorrect = question.correctAnswer === letter;
                    return (
                      <div key={`${letter}-${index}`} className={`rounded-xl border p-3 ${isCorrect ? "border-emerald-200 bg-emerald-50" : isChosen ? "border-rose-200 bg-rose-50" : "border-slate-100 bg-slate-50"}`}>
                        <div className="flex items-start gap-2">
                          <span className="font-black text-slate-700">{letter}.</span>
                          {question.optionsHtml?.[index] ? <SnapshotHtml html={question.optionsHtml[index]} /> : <span className="whitespace-pre-wrap font-semibold text-slate-700">{option}</span>}
                        </div>
                        {(isChosen || isCorrect) ? <p className="mt-2 text-[10px] font-black text-slate-500">{isChosen ? "Jawaban siswa" : ""}{isChosen && isCorrect ? " · " : ""}{isCorrect ? "Jawaban benar" : ""}</p> : null}
                      </div>
                    );
                  })}
                </div>
                <div className="mt-4 rounded-xl border border-orange-100 bg-orange-50/40 p-4">
                  <p className="mb-3 text-[10px] font-black uppercase tracking-[0.14em] text-[#C2410C]">Pembahasan snapshot</p>
                  {question.explanation ? <JlptExplanation content={question.explanation} /> : <p className="text-xs font-semibold text-slate-500">Pembahasan snapshot tidak tersedia.</p>}
                </div>
                <p className="mt-3 text-[11px] font-semibold text-slate-500">Waktu pada soal: {formatAdminDuration(question.timeSpentSeconds)} · Dijawab: {formatAdminDateTime(question.answeredAt)}</p>
              </div>
            </details>
          ))}
        </div>
        <JlptPagination
          page={questionPagination.page}
          totalPages={questionPagination.totalPages}
          total={questionPagination.total}
          limit={questionPagination.limit}
          onPageChange={setPage}
          onLimitChange={(value) => { setLimit(value); setPage(1); }}
        />
      </section>
    </div>
  );
}

function SnapshotHtml({ html, className = "" }: { html: string; className?: string }) {
  return <div lang="ja" className={`jlpt-rich-text ${className}`} dangerouslySetInnerHTML={{ __html: sanitizeExplanationHtml(html) }} />;
}

function Identity({ label, value, detail }: { label: string; value: string; detail?: string }) {
  return (
    <div className="min-w-0">
      <p className="text-[10px] font-black uppercase tracking-[0.14em] text-slate-400">{label}</p>
      <p className="mt-1 truncate text-sm font-black text-slate-900">{value}</p>
      {detail ? <p className="mt-0.5 truncate text-[11px] font-semibold text-slate-500">{detail}</p> : null}
    </div>
  );
}

function SectionMetric({ label, value }: { label: string; value: string | number }) {
  return <div><p className="font-black text-slate-900">{value}</p><p className="mt-0.5 text-[9px] font-bold text-slate-400">{label}</p></div>;
}

function AnswerBadge({ status }: { status: "correct" | "wrong" | "blank" }) {
  const label = status === "correct" ? "Benar" : status === "wrong" ? "Salah" : "Kosong";
  const tone = status === "correct" ? "bg-emerald-50 text-emerald-700" : status === "wrong" ? "bg-rose-50 text-rose-700" : "bg-slate-100 text-slate-600";
  return <span className={`rounded-full px-2.5 py-1 text-[10px] font-black ${tone}`}>{label}</span>;
}

