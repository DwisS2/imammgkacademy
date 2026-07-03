"use client";

import { Fragment, useEffect, useMemo, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { trpc } from "@/lib/trpc/client";

export default function JlptExamAttemptPage() {
  const { attemptId } = useParams<{ attemptId: string }>();
  const router = useRouter();
  const utils = trpc.useUtils();
  const data = trpc.jlptMockExam.getAttempt.useQuery({ attemptId });
  const [index, setIndex] = useState(0);
  const [filter, setFilter] = useState<"all" | "wrong" | "empty">("all");
  const [now, setNow] = useState(0);
  const answers = useMemo(() => new Map(data.data?.answers.map((answer) => [answer.attemptQuestionId, answer]) ?? []), [data.data?.answers]);
  const save = trpc.jlptMockExam.saveAnswer.useMutation({ onSuccess: () => utils.jlptMockExam.getAttempt.invalidate({ attemptId }) });
  const startSection = trpc.jlptMockExam.startSection.useMutation({ onSuccess: () => utils.jlptMockExam.getAttempt.invalidate({ attemptId }) });
  const submitSection = trpc.jlptMockExam.submitSection.useMutation({ onSuccess: () => utils.jlptMockExam.getAttempt.invalidate({ attemptId }) });
  const skipBreak = trpc.jlptMockExam.skipBreak.useMutation({ onSuccess: () => utils.jlptMockExam.getAttempt.invalidate({ attemptId }) });
  const complete = trpc.jlptMockExam.completeAttempt.useMutation({ onSuccess: () => utils.jlptMockExam.getAttempt.invalidate({ attemptId }) });
  const { mutate: recordFocusViolation } = trpc.jlptMockExam.recordFocusViolation.useMutation();

  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const onVisibility = () => { if (document.hidden && data.data?.attempt.mode === "exam" && data.data.attempt.status === "active") recordFocusViolation({ attemptId }); };
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, [attemptId, data.data?.attempt.mode, data.data?.attempt.status, recordFocusViolation]);

  useEffect(() => {
    const attempt = data.data?.attempt;
    if (attempt?.mode === "exam" && attempt.status === "active" && attempt.sectionDeadlineAt && now >= new Date(attempt.sectionDeadlineAt).getTime() && !submitSection.isPending) {
      submitSection.mutate({ attemptId });
    }
  }, [attemptId, data.data?.attempt, now, submitSection]);

  if (data.isLoading) return <div className="min-h-[100dvh] bg-[#fffaf5] p-8"><div className="mx-auto h-48 max-w-5xl animate-pulse rounded-2xl bg-orange-100" /></div>;
  if (!data.data) return <div className="p-10 font-bold text-red-600">Attempt tidak ditemukan.</div>;

  const { attempt } = data.data;
  const completed = attempt.status === "completed";
  const visibleQuestions = completed ? data.data.questions.filter((question) => {
    const answer = answers.get(question.id);
    if (filter === "wrong") return answer && !answer.isCorrect;
    if (filter === "empty") return !answer?.chosenAnswer;
    return true;
  }) : data.data.questions.filter((question) => attempt.mode === "practice" || question.sectionCode === attempt.currentSection);
  const current = visibleQuestions[Math.min(index, Math.max(0, visibleQuestions.length - 1))];
  const currentAnswer = current ? answers.get(current.id) : undefined;
  const remaining = attempt.sectionDeadlineAt && now ? Math.max(0, Math.floor((new Date(attempt.sectionDeadlineAt).getTime() - now) / 1000)) : null;
  const breakRemaining = attempt.breakDeadlineAt && now ? Math.max(0, Math.floor((new Date(attempt.breakDeadlineAt).getTime() - now) / 1000)) : null;
  const unanswered = visibleQuestions.filter((question) => !answers.get(question.id)?.chosenAnswer).length;
  const toolsVisible = completed || attempt.mode === "practice";
  const bookmarked = current?.sourceQuestionId ? data.data.bookmarks.includes(current.sourceQuestionId) : false;


  return (
    <div className="min-h-[100dvh] bg-[#fffaf5] text-slate-900">
      <header className="sticky top-0 z-40 border-b border-orange-200 bg-[#fffaf5]/95 backdrop-blur-xl">
        <div className="mx-auto flex h-18 max-w-[1500px] items-center justify-between gap-4 px-4">
          <button onClick={() => router.push("/jlpt-exam")} className="text-sm font-black text-slate-600 hover:text-[#F97316]">← Keluar</button>
          <div className="text-center"><p className="text-xs font-black uppercase tracking-wider text-[#F97316]">{completed ? "Review Hasil" : attempt.mode === "exam" ? "Mode Ujian" : "Mode Latihan"}</p><p className="text-xs font-bold text-slate-500">{attempt.currentSection?.replaceAll("_", " ")}</p></div>
          <div className="min-w-24 text-right font-mono text-sm font-black">{remaining == null ? "Tanpa timer" : `${Math.floor(remaining / 60)}:${String(remaining % 60).padStart(2, "0")}`}</div>
        </div>
      </header>

      <main className="mx-auto grid max-w-[1500px] gap-5 p-4 lg:grid-cols-[260px_minmax(0,1fr)]">
        <aside className="rounded-2xl border border-orange-200 bg-white p-4 lg:sticky lg:top-24 lg:h-[calc(100dvh-7rem)] lg:overflow-auto">
          {completed && <div className="mb-4 rounded-xl bg-slate-950 p-4 text-white"><p className="text-xs font-bold text-slate-400">Skor simulasi</p><p className="mt-1 text-3xl font-black">{attempt.scorePercent}%</p><p className="text-xs font-semibold">{attempt.correct}/{attempt.totalQuestions} benar</p><p className="mt-2 text-[10px] leading-4 text-slate-400">Bukan skor resmi JLPT 0–180 dan bukan penentu kelulusan.</p></div>}
          {completed && <div className="mb-4 grid grid-cols-3 gap-1">{(["all", "wrong", "empty"] as const).map((value) => <button key={value} onClick={() => { setFilter(value); setIndex(0); }} className={`rounded-lg px-2 py-2 text-[10px] font-black uppercase ${filter === value ? "bg-[#F97316] text-white" : "bg-orange-50 text-slate-600"}`}>{value === "all" ? "Semua" : value === "wrong" ? "Salah" : "Kosong"}</button>)}</div>}
          <div className="grid grid-cols-5 gap-2">{visibleQuestions.map((question, questionIndex) => { const answer = answers.get(question.id); const group = question.subsectionName || question.sectionName; const previousGroup = questionIndex ? visibleQuestions[questionIndex - 1].subsectionName || visibleQuestions[questionIndex - 1].sectionName : null; return <Fragment key={question.id}>{group !== previousGroup && <p className="col-span-5 mt-2 truncate text-[10px] font-black uppercase tracking-wide text-slate-400">{group}</p>}<button onClick={() => setIndex(questionIndex)} className={`aspect-square rounded-lg text-xs font-black ${questionIndex === index ? "ring-2 ring-[#F97316] ring-offset-2" : ""} ${completed ? answer?.isCorrect ? "bg-emerald-100 text-emerald-700" : answer?.chosenAnswer ? "bg-red-100 text-red-700" : "bg-slate-100 text-slate-400" : answer?.chosenAnswer ? "bg-orange-100 text-[#EA580C]" : "bg-slate-100 text-slate-500"}`}>{question.questionNumber ?? questionIndex + 1}</button></Fragment>; })}</div>
        </aside>

        <section className="min-w-0 rounded-2xl border border-orange-200 bg-white p-5 shadow-[0_18px_50px_rgba(124,45,18,0.06)] sm:p-8">
          {!completed && attempt.mode === "exam" && attempt.breakDeadlineAt ? (
            <div className="flex min-h-96 flex-col items-center justify-center text-center"><p className="text-xs font-black uppercase tracking-wider text-[#F97316]">Waktu istirahat</p><h1 className="mt-3 text-5xl font-black font-mono">{Math.floor((breakRemaining ?? 0) / 60)}:{String((breakRemaining ?? 0) % 60).padStart(2, "0")}</h1><p className="mt-4 max-w-md text-sm font-semibold leading-6 text-slate-500">Bagian berikutnya: {attempt.currentSection?.replaceAll("_", " ")}. Timer soal belum berjalan.</p><button disabled={skipBreak.isPending} onClick={() => skipBreak.mutate({ attemptId })} className="mt-8 rounded-xl bg-slate-950 px-8 py-4 font-black text-white disabled:opacity-50">Lewati Istirahat</button></div>
          ) : !completed && attempt.mode === "exam" && !attempt.sectionStartedAt ? (
            <div className="flex min-h-96 flex-col items-center justify-center text-center"><h1 className="text-3xl font-black">Siap mulai bagian?</h1><p className="mt-3 max-w-md text-sm font-semibold leading-6 text-slate-500">Timer berjalan setelah tombol ditekan. Pastikan audio dan koneksi siap.</p><button onClick={() => startSection.mutate({ attemptId })} className="mt-8 rounded-xl bg-[#F97316] px-8 py-4 font-black text-white active:scale-[0.98]">Mulai Bagian</button></div>
          ) : current ? (
            <div>
              <div className="flex items-center justify-between gap-4"><p className="text-xs font-black uppercase tracking-wider text-[#F97316]">{current.subsectionName || current.sectionName}</p><span className="text-xs font-bold text-slate-400">Soal {current.questionNumber ?? index + 1}</span></div>
              {current.passageHtml && <div className="prose prose-sm mt-6 max-w-none rounded-xl bg-slate-50 p-5" dangerouslySetInnerHTML={{ __html: current.passageHtml }} />}
              <div className="mt-7 text-lg font-bold leading-9" dangerouslySetInnerHTML={{ __html: current.questionHtml || current.questionText }} />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              {current.imageUrls?.map((url) => <img key={url} src={url} alt="Ilustrasi soal" className="mt-5 max-h-96 max-w-full rounded-xl object-contain" />)}
              {current.audioUrl && <ExamAudio src={current.audioUrl} strict={attempt.mode === "exam" && !completed} />}
              <div className="mt-8 grid gap-3">{current.options.map((option, optionIndex) => { const letter = String.fromCharCode(65 + optionIndex); const selected = currentAnswer?.chosenAnswer === letter; const correct = completed && current.correctAnswer === letter; return <button disabled={completed} key={`${letter}-${option}`} onClick={() => save.mutate({ attemptId, attemptQuestionId: current.id, chosenAnswer: letter, timeSpentSeconds: 0 })} className={`flex items-start gap-4 rounded-xl border p-4 text-left transition active:scale-[0.995] ${correct ? "border-emerald-400 bg-emerald-50" : completed && selected ? "border-red-400 bg-red-50" : selected ? "border-[#F97316] bg-orange-50" : "border-slate-200 hover:border-orange-300"}`}><span className={`grid h-8 w-8 shrink-0 place-items-center rounded-lg text-sm font-black ${selected || correct ? "bg-[#F97316] text-white" : "bg-slate-100 text-slate-600"}`}>{letter}</span><span className="pt-1 font-semibold leading-6" dangerouslySetInnerHTML={{ __html: current.optionsHtml?.[optionIndex] || option }} /></button>; })}</div>
              {completed && <div className="mt-8 rounded-xl border border-orange-200 bg-orange-50 p-5"><h3 className="font-black">Pembahasan</h3><p className="mt-2 whitespace-pre-wrap text-sm font-semibold leading-7 text-slate-700">{current.explanation || "Pembahasan belum tersedia."}</p></div>}
              {toolsVisible && current.sourceQuestionId && <QuestionTools key={current.sourceQuestionId} attemptId={attemptId} questionId={current.sourceQuestionId} initialNote={data.data.notes[current.sourceQuestionId] ?? ""} bookmarked={bookmarked} />}
              <div className="mt-8 flex items-center justify-between gap-3"><button disabled={index === 0} onClick={() => setIndex((value) => Math.max(0, value - 1))} className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-black disabled:opacity-30">Sebelumnya</button><button disabled={index >= visibleQuestions.length - 1} onClick={() => setIndex((value) => Math.min(visibleQuestions.length - 1, value + 1))} className="rounded-xl bg-slate-950 px-5 py-3 text-sm font-black text-white disabled:opacity-30">Berikutnya</button></div>
            </div>
          ) : <p className="p-8 text-center font-bold text-slate-500">Tidak ada soal pada filter ini.</p>}

          {!completed && attempt.sectionStartedAt && <div className="mt-10 border-t border-slate-200 pt-6 text-right"><button onClick={() => { if (!unanswered || window.confirm(`${unanswered} soal belum dijawab. Tetap submit?`)) submitSection.mutate({ attemptId }); }} className="rounded-xl bg-[#F97316] px-7 py-3.5 text-sm font-black text-white active:scale-[0.98]">Submit Bagian</button></div>}
          {!completed && attempt.mode === "practice" && <div className="mt-10 border-t border-slate-200 pt-6 text-right"><button onClick={() => complete.mutate({ attemptId })} className="rounded-xl bg-[#F97316] px-7 py-3.5 text-sm font-black text-white active:scale-[0.98]">Submit Latihan</button></div>}
        </section>
      </main>
    </div>
  );
}

function ExamAudio({ src, strict }: { src: string; strict: boolean }) {
  const [played, setPlayed] = useState(false);
  if (!strict) return <audio className="mt-5 w-full" src={src} controls />;
  return <div className="mt-5 rounded-xl border border-orange-200 bg-orange-50 p-4"><p className="text-xs font-bold text-slate-600">Audio hanya dapat diputar satu kali.</p><audio src={src} preload="auto" onPlay={() => setPlayed(true)} onEnded={(event) => { event.currentTarget.controls = false; }} controls={!played} className="mt-3 w-full" /></div>;
}

function QuestionTools({ attemptId, questionId, initialNote, bookmarked }: { attemptId: string; questionId: string; initialNote: string; bookmarked: boolean }) {
  const [note, setNote] = useState(initialNote);
  const utils = trpc.useUtils();
  const toggleBookmark = trpc.jlptMockExam.toggleBookmark.useMutation({ onSuccess: () => utils.jlptMockExam.getAttempt.invalidate({ attemptId }) });
  const saveNote = trpc.jlptMockExam.saveNote.useMutation({ onSuccess: () => utils.jlptMockExam.getAttempt.invalidate({ attemptId }) });
  const reportQuestion = trpc.jlptMockExam.reportQuestion.useMutation();
  return <div className="mt-6 rounded-xl border border-slate-200 p-4"><div className="flex flex-wrap gap-2"><button onClick={() => toggleBookmark.mutate({ questionId })} className="rounded-lg bg-slate-100 px-3 py-2 text-xs font-black">{bookmarked ? "Hapus bookmark" : "Bookmark"}</button><button onClick={() => { const message = window.prompt("Jelaskan masalah pada soal ini (opsional)") ?? undefined; if (message !== undefined) reportQuestion.mutate({ questionId, category: "other", message }); }} className="rounded-lg bg-red-50 px-3 py-2 text-xs font-black text-red-700">Laporkan soal</button></div><textarea value={note} onChange={(event) => setNote(event.target.value)} placeholder="Catatan pribadi..." className="mt-3 min-h-24 w-full rounded-lg border border-slate-200 p-3 text-sm outline-none focus:border-[#F97316]" /><button onClick={() => saveNote.mutate({ questionId, content: note })} className="mt-2 rounded-lg bg-slate-950 px-4 py-2 text-xs font-black text-white">Simpan catatan</button></div>;
}
