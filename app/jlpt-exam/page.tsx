"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { trpc } from "@/lib/trpc/client";

const LEVELS = ["N5", "N4", "N3", "N2", "N1"];

export default function JlptExamPage() {
  const router = useRouter();
  const [level, setLevel] = useState("N5");
  const [mode, setMode] = useState<"exam" | "practice">("exam");
  const exams = trpc.jlptMockExam.listExams.useQuery({ level });
  const history = trpc.jlptMockExam.history.useQuery();
  const start = trpc.jlptMockExam.startAttempt.useMutation({
    onSuccess: ({ attemptId }) => router.push(`/jlpt-exam/attempt/${attemptId}`),
  });
  const completed = useMemo(() => history.data?.filter((item) => item.attempt.status === "completed") ?? [], [history.data]);
  const levelStats = useMemo(() => completed.filter((item) => item.exam.level === level && item.attempt.mode === mode), [completed, level, mode]);
  const averageScore = levelStats.length ? Math.round(levelStats.reduce((sum, item) => sum + item.attempt.scorePercent, 0) / levelStats.length) : 0;
  const bestScore = levelStats.length ? Math.max(...levelStats.map((item) => item.attempt.scorePercent)) : 0;

  return (
    <div className="min-h-[100dvh] bg-[#fffaf5] text-slate-900">
      <Navbar />
      <main className="mx-auto max-w-7xl px-4 pb-20 pt-28 sm:px-6 lg:px-8">
        <section className="grid gap-8 border-b border-orange-200/60 pb-10 lg:grid-cols-[1fr_360px] lg:items-end">
          <div>
            <p className="mb-3 text-xs font-black uppercase tracking-[0.18em] text-[#F97316]">Ujian JLPT</p>
            <h1 className="max-w-3xl text-4xl font-black tracking-tight text-slate-950 sm:text-5xl">Simulasi ujian lengkap. Paket asli. Hasil transparan.</h1>
            <p className="mt-4 max-w-2xl text-sm font-semibold leading-7 text-slate-600">Pilih paket tetap N5–N1. Mode Ujian memakai timer per bagian; Mode Latihan memberi navigasi dan audio bebas.</p>
          </div>
          <div className="grid grid-cols-2 gap-2 rounded-2xl border border-orange-200 bg-white p-2 shadow-sm">
            {(["exam", "practice"] as const).map((value) => (
              <button key={value} onClick={() => setMode(value)} className={`rounded-xl px-4 py-3 text-sm font-black transition active:scale-[0.98] ${mode === value ? "bg-[#F97316] text-white" : "text-slate-600 hover:bg-orange-50"}`}>
                {value === "exam" ? "Mode Ujian" : "Mode Latihan"}
              </button>
            ))}
          </div>
        </section>

        <div className="mt-8 flex gap-2 overflow-x-auto pb-2">
          {LEVELS.map((item) => <button key={item} onClick={() => setLevel(item)} className={`min-w-16 rounded-full border px-5 py-2.5 text-sm font-black transition active:scale-[0.98] ${level === item ? "border-[#F97316] bg-[#F97316] text-white" : "border-orange-200 bg-white text-slate-700 hover:border-orange-400"}`}>{item}</button>)}
        </div>

        {exams.isLoading ? (
          <div className="mt-8 grid gap-3 md:grid-cols-2"><div className="h-44 animate-pulse rounded-2xl bg-orange-100" /><div className="h-44 animate-pulse rounded-2xl bg-orange-100" /></div>
        ) : exams.error ? (
          <p className="mt-8 rounded-2xl border border-red-200 bg-red-50 p-5 text-sm font-bold text-red-700">{exams.error.message}</p>
        ) : (
          <section className="mt-8 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
            {exams.data?.map((exam) => (
              <article key={exam.id} className="flex min-h-52 flex-col justify-between rounded-2xl border border-orange-200/70 bg-white p-6 shadow-[0_16px_45px_rgba(124,45,18,0.06)]">
                <div>
                  <div className="flex items-center justify-between gap-3"><span className="rounded-full bg-orange-100 px-3 py-1 text-xs font-black text-[#EA580C]">{exam.level}</span><span className="text-xs font-bold text-slate-400">{exam.questionCount} soal</span></div>
                  <h2 className="mt-5 text-lg font-black leading-snug text-slate-900">{exam.title.replace(" - Nihonez", "")}</h2>
                </div>
                <div className="mt-6 grid gap-2"><button disabled={start.isPending} onClick={() => start.mutate({ examId: exam.id, mode, restart: false })} className="w-full rounded-xl bg-slate-950 px-5 py-3 text-sm font-black text-white transition hover:bg-[#F97316] active:scale-[0.98] disabled:opacity-50">{exam.activeAttempt ? `Lanjutkan ${exam.activeAttempt.mode === "exam" ? "Ujian" : "Latihan"}` : "Mulai"}</button>{exam.activeAttempt && <button disabled={start.isPending} onClick={() => { if (window.confirm("Attempt aktif akan ditandai ditinggalkan. Mulai ulang?")) start.mutate({ examId: exam.id, mode, restart: true }); }} className="text-xs font-black text-red-600">Mulai ulang sebagai {mode === "exam" ? "Ujian" : "Latihan"}</button>}</div>
              </article>
            ))}
          </section>
        )}

        <section className="mt-16 border-t border-orange-200/60 pt-8">
          <h2 className="text-2xl font-black">Riwayat terbaru</h2>
          <div className="mt-5 grid grid-cols-3 gap-2"><div className="rounded-xl bg-white p-4"><p className="text-xs font-bold text-slate-400">Selesai · {level}</p><strong className="text-2xl">{levelStats.length}</strong></div><div className="rounded-xl bg-white p-4"><p className="text-xs font-bold text-slate-400">Rata-rata</p><strong className="text-2xl">{averageScore}%</strong></div><div className="rounded-xl bg-white p-4"><p className="text-xs font-bold text-slate-400">Terbaik</p><strong className="text-2xl">{bestScore}%</strong></div></div>
          <div className="mt-5 grid gap-2">
            {completed.slice(0, 10).map(({ attempt, exam }) => (
              <button key={attempt.id} onClick={() => router.push(`/jlpt-exam/attempt/${attempt.id}`)} className="grid grid-cols-[1fr_auto] items-center gap-4 rounded-2xl border border-orange-100 bg-white px-5 py-4 text-left transition hover:border-orange-300 active:scale-[0.995]">
                <div><p className="font-black text-slate-900">{exam.title.replace(" - Nihonez", "")}</p><p className="mt-1 text-xs font-bold text-slate-400">{attempt.mode === "exam" ? "Mode Ujian" : "Mode Latihan"} · {new Date(attempt.startedAt).toLocaleDateString("id-ID")}</p></div>
                <strong className="text-xl text-[#F97316]">{attempt.scorePercent}%</strong>
              </button>
            ))}
            {!completed.length && <p className="rounded-2xl border border-dashed border-orange-200 p-8 text-center text-sm font-bold text-slate-400">Belum ada ujian selesai.</p>}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
