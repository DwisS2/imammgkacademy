"use client";

import { Fragment, useEffect, useMemo, useRef, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { trpc } from "@/lib/trpc/client";
import { JlptExplanation } from "@/components/jlpt/JlptExplanation";
import { ExamAudio, QuestionTools } from "./AttemptTools";
import { AskAiQuestionButton } from "@/components/ai/AskAiQuestionButton";
import { ContextualTutorLauncher } from "@/components/ai/ContextualTutorLauncher";

type Notice = { type: "error" | "success"; message: string };

export default function JlptExamAttemptPage() {
  const { attemptId } = useParams<{ attemptId: string }>();
  const router = useRouter();
  const utils = trpc.useUtils();
  const data = trpc.jlptMockExam.getAttempt.useQuery({ attemptId });
  const [index, setIndex] = useState(0);
  const [filter, setFilter] = useState<"all" | "wrong" | "empty">("all");
  const [localAnswers, setLocalAnswers] = useState<Record<string, string>>({});
  const [notice, setNotice] = useState<Notice | null>(null);
  const [navOpen, setNavOpen] = useState(false);
  const [checkingMedia, setCheckingMedia] = useState(false);
  const [online, setOnline] = useState(true);
  const questionEnteredAt = useRef(0);
  const answers = useMemo<Map<string, { chosenAnswer: string | null; isCorrect: boolean }>>(() => {
    const map = new Map(data.data?.answers.map((answer) => [answer.attemptQuestionId, {
      chosenAnswer: answer.chosenAnswer,
      isCorrect: "isCorrect" in answer ? answer.isCorrect : false,
    }]) ?? []);
    Object.entries(localAnswers).forEach(([questionId, chosenAnswer]) => {
      map.set(questionId, { chosenAnswer, isCorrect: false });
    });
    return map;
  }, [data.data, localAnswers]);
  const save = trpc.jlptMockExam.saveAnswer.useMutation();
  const startSection = trpc.jlptMockExam.startSection.useMutation({ onSuccess: () => utils.jlptMockExam.getAttempt.invalidate({ attemptId }) });
  const submitSection = trpc.jlptMockExam.submitSection.useMutation({ onSuccess: () => utils.jlptMockExam.getAttempt.invalidate({ attemptId }) });
  const skipBreak = trpc.jlptMockExam.skipBreak.useMutation({ onSuccess: () => utils.jlptMockExam.getAttempt.invalidate({ attemptId }) });
  const complete = trpc.jlptMockExam.completeAttempt.useMutation({ onSuccess: () => utils.jlptMockExam.getAttempt.invalidate({ attemptId }) });
  const { mutate: recordFocusViolation } = trpc.jlptMockExam.recordFocusViolation.useMutation();

  useEffect(() => {
    const onVisibility = () => {
      if (document.hidden && data.data?.attempt.mode === "exam" && data.data.attempt.status === "active") recordFocusViolation({ attemptId });
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, [attemptId, data.data?.attempt.mode, data.data?.attempt.status, recordFocusViolation]);

  useEffect(() => {
    const attempt = data.data?.attempt;
    if (attempt?.mode !== "exam" || attempt.status !== "active") return;
    const warn = (event: BeforeUnloadEvent) => event.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [data.data?.attempt]);

  useEffect(() => {
    const update = () => setOnline(navigator.onLine);
    queueMicrotask(update);
    window.addEventListener("online", update);
    window.addEventListener("offline", update);
    return () => { window.removeEventListener("online", update); window.removeEventListener("offline", update); };
  }, []);

  useEffect(() => { questionEnteredAt.current = performance.now(); }, [index, data.data?.attempt.currentSection]);

  if (data.isLoading) return <div className="min-h-[100dvh] bg-[#fffaf5] p-8"><div className="mx-auto h-48 max-w-5xl animate-pulse rounded-2xl bg-orange-100" /></div>;
  if (data.error || !data.data) return <div className="p-10 font-bold text-red-600">{data.error?.message ?? "Attempt tidak ditemukan."}</div>;

  const { attempt } = data.data;
  const completed = attempt.status === "completed";
  const visibleQuestions = completed ? data.data.questions.filter((question) => {
    const answer = answers.get(question.id);
    if (filter === "wrong") return answer && !answer.isCorrect;
    if (filter === "empty") return !answer?.chosenAnswer;
    return true;
  }) : data.data.questions.filter((question) => attempt.mode === "practice" || question.sectionCode === attempt.currentSection);
  const safeIndex = Math.min(index, Math.max(0, visibleQuestions.length - 1));
  const current = visibleQuestions[safeIndex];
  const currentAnswer = current ? answers.get(current.id) : undefined;
  const serverOffset = new Date(data.data.serverNow).getTime() - data.dataUpdatedAt;
  const unanswered = visibleQuestions.filter((question) => !answers.get(question.id)?.chosenAnswer).length;
  const toolsVisible = completed || attempt.mode === "practice";
  const bookmarked = current?.sourceQuestionId ? data.data.bookmarks.includes(current.sourceQuestionId) : false;
  const progress = visibleQuestions.length ? `${safeIndex + 1}/${visibleQuestions.length}` : "0/0";
  const mutationError = save.error || startSection.error || submitSection.error || skipBreak.error || complete.error;
  const sectionStats = completed ? buildSectionStats(data.data.questions, answers) : [];
  const reviewAnswerStatus: "correct" | "incorrect" | "unanswered" = currentAnswer?.chosenAnswer
    ? currentAnswer.isCorrect ? "correct" : "incorrect"
    : "unanswered";
  const reviewTutorContext = completed && current ? {
    pageType: "jlpt_review" as const,
    examId: attempt.examId,
    attemptType: "jlpt_mock_review",
    attemptId: attempt.id,
    questionId: current.sourceQuestionId ?? undefined,
    questionNumber: current.questionNumber ?? safeIndex + 1,
    level: attempt.level as "N5" | "N4" | "N3" | "N2" | "N1",
    section: current.sectionName,
    material: current.sectionName,
    lessonId: `/jlpt-exam/attempt/${attempt.id}`,
    question: current.questionText,
    options: current.options.map((text, optionIndex) => ({ id: String.fromCharCode(65 + optionIndex), text })),
    userAnswer: currentAnswer?.chosenAnswer ?? undefined,
    correctAnswer: current.correctAnswer,
    explanation: current.explanation ?? undefined,
    answerStatus: reviewAnswerStatus,
  } : undefined;
  const canSubmitCurrentSection = attempt.mode === "exam"
    && attempt.status === "active"
    && Boolean(attempt.currentSection)
    && Boolean(attempt.sectionStartedAt)
    && !attempt.breakDeadlineAt
    && !attempt.lockedSections.includes(attempt.currentSection!);

  const saveChoice = (questionId: string, chosenAnswer: string, eventTimeStamp: number) => {
    setLocalAnswers((value) => ({ ...value, [questionId]: chosenAnswer }));
    setNotice(null);
    const timeSpentSeconds = questionEnteredAt.current ? Math.max(0, Math.round((eventTimeStamp - questionEnteredAt.current) / 1000)) : 0;
    save.mutate({ attemptId, attemptQuestionId: questionId, chosenAnswer, timeSpentSeconds }, {
      onSuccess: (result) => {
        utils.jlptMockExam.getAttempt.setData({ attemptId }, (previous) => previous ? {
          ...previous,
          answers: [...previous.answers.filter((answer) => answer.attemptQuestionId !== questionId), result.answer],
        } : previous);
        setLocalAnswers((value) => omitKey(value, questionId));
        setNotice({ type: "success", message: "Jawaban tersimpan" });
      },
      onError: () => {
        setLocalAnswers((value) => omitKey(value, questionId));
        setNotice({ type: "error", message: "Jawaban gagal disimpan. Pilih kembali setelah koneksi pulih." });
      },
    });
  };

  const beginSection = async () => {
    if (!online) { setNotice({ type: "error", message: "Tidak ada koneksi. Sambungkan internet sebelum memulai timer." }); return; }
    setCheckingMedia(true);
    setNotice(null);
    try {
      const questions = data.data.questions.filter((question) => question.sectionCode === attempt.currentSection);
      await preflightImages(questions.flatMap((question) => question.imageUrls ?? []));
      startSection.mutate({ attemptId });
    } catch {
      setNotice({ type: "error", message: "Media belum siap. Periksa koneksi, lalu coba lagi. Timer belum dimulai." });
    } finally {
      setCheckingMedia(false);
    }
  };

  const exitAttempt = () => {
    if (attempt.mode === "exam" && attempt.status === "active" && !window.confirm("Timer ujian tetap berjalan setelah keluar. Tetap keluar?")) return;
    router.push("/jlpt-exam");
  };

  return (
    <div className="min-h-[100dvh] bg-[#fffaf5] text-slate-900">
      {completed && reviewTutorContext ? <ContextualTutorLauncher pathname={`/jlpt-exam/attempt/${attempt.id}`} feature="ask_question" context={reviewTutorContext} /> : null}
      <header className="sticky top-0 z-40 border-b border-orange-200 bg-[#fffaf5]/95 backdrop-blur-xl">
        <div className="mx-auto flex h-18 max-w-[1500px] items-center justify-between gap-4 px-4">
          <button onClick={exitAttempt} className="text-sm font-black text-slate-600 hover:text-[#F97316]">← Keluar</button>
          <div className="text-center"><p className="text-xs font-black uppercase tracking-wider text-[#F97316]">{completed ? "Review Hasil" : attempt.mode === "exam" ? "Mode Ujian" : "Mode Latihan"}</p><p className="text-xs font-bold text-slate-500">{sectionLabel(attempt.currentSection)} · {progress}</p></div>
          <div className="min-w-24 text-right"><ExamClock deadline={canSubmitCurrentSection ? attempt.sectionDeadlineAt : null} serverOffset={serverOffset} fallback="Tanpa timer" onExpire={canSubmitCurrentSection ? () => { if (!submitSection.isPending) submitSection.mutate({ attemptId }); } : undefined} /><p aria-live="polite" className={`text-[10px] font-black ${online ? "text-emerald-600" : "text-red-600"}`}>{online ? "● Online" : "● Offline"}</p></div>
        </div>
      </header>

      <div className="mx-auto max-w-[1500px] px-4 pt-3 lg:hidden"><button onClick={() => setNavOpen((value) => !value)} className="w-full rounded-xl border border-orange-200 bg-white px-4 py-3 text-sm font-black">{navOpen ? "Tutup navigasi soal" : `Buka navigasi soal · ${progress}`}</button></div>

      <main className="mx-auto grid max-w-[1500px] gap-5 p-4 lg:grid-cols-[260px_minmax(0,1fr)]">
        <aside className={`${navOpen ? "block" : "hidden"} rounded-2xl border border-orange-200 bg-white p-4 lg:sticky lg:top-24 lg:block lg:h-[calc(100dvh-7rem)] lg:overflow-auto`}>
          {completed ? <div className="mb-4 rounded-xl bg-slate-950 p-4 text-white"><p className="text-xs font-bold text-slate-400">Skor simulasi</p><p className="mt-1 text-3xl font-black">{attempt.scorePercent}%</p><p className="text-xs font-semibold">{attempt.correct}/{attempt.totalQuestions} benar</p><p className="mt-2 text-[10px] leading-4 text-slate-400">Bukan skor resmi JLPT 0–180 atau penentu kelulusan.</p></div> : null}
          {completed ? <div aria-label="Skor per bagian" className="mb-4 grid gap-2">{sectionStats.map((stat) => <div key={stat.code} className="rounded-xl bg-orange-50 p-3"><div className="flex items-center justify-between gap-2 text-xs"><span className="font-black">{sectionLabel(stat.code)}</span><strong>{stat.percent}%</strong></div><p className="mt-1 text-[10px] font-bold text-slate-500">{stat.correct}/{stat.total} benar · {stat.empty} kosong</p></div>)}</div> : null}
          {completed ? <div className="mb-4 grid grid-cols-3 gap-1">{(["all", "wrong", "empty"] as const).map((value) => <button key={value} onClick={() => { setFilter(value); setIndex(0); }} className={`rounded-lg px-2 py-2 text-[10px] font-black uppercase ${filter === value ? "bg-[#F97316] text-white" : "bg-orange-50 text-slate-600"}`}>{value === "all" ? "Semua" : value === "wrong" ? "Salah" : "Kosong"}</button>)}</div> : null}
          <div className="mb-3 flex flex-wrap gap-3 text-[10px] font-bold text-slate-500"><span>● Oranye: dijawab</span><span>● Abu: kosong</span>{completed ? <><span>● Hijau: benar</span><span>● Merah: salah</span></> : null}</div>
          <div className="grid grid-cols-5 gap-2">{visibleQuestions.map((question, questionIndex) => {
            const answer = answers.get(question.id);
            const group = question.subsectionName || question.sectionName;
            const previousGroup = questionIndex ? visibleQuestions[questionIndex - 1].subsectionName || visibleQuestions[questionIndex - 1].sectionName : null;
            const status = completed ? answer?.isCorrect ? "benar" : answer?.chosenAnswer ? "salah" : "kosong" : answer?.chosenAnswer ? "dijawab" : "kosong";
            return <Fragment key={question.id}>{group !== previousGroup ? <p className="col-span-5 mt-2 truncate text-[10px] font-black uppercase tracking-wide text-slate-400">{group}</p> : null}<button aria-label={`Soal ${questionIndex + 1} dari ${visibleQuestions.length}, ${status}`} aria-current={questionIndex === safeIndex ? "true" : undefined} onClick={(event) => { questionEnteredAt.current = event.timeStamp; setIndex(questionIndex); setNavOpen(false); }} className={`aspect-square rounded-lg text-xs font-black ${questionIndex === safeIndex ? "ring-2 ring-[#F97316] ring-offset-2" : ""} ${completed ? answer?.isCorrect ? "bg-emerald-100 text-emerald-700" : answer?.chosenAnswer ? "bg-red-100 text-red-700" : "bg-slate-100 text-slate-400" : answer?.chosenAnswer ? "bg-orange-100 text-[#EA580C]" : "bg-slate-100 text-slate-500"}`}>{question.questionNumber ?? questionIndex + 1}</button></Fragment>;
          })}</div>
        </aside>

        <section className="min-w-0 rounded-2xl border border-orange-200 bg-white p-5 shadow-[0_18px_50px_rgba(124,45,18,0.06)] sm:p-8">
          {(notice || mutationError) ? <div role="status" className={`mb-5 rounded-xl border p-4 text-sm font-bold ${(notice?.type === "error" || mutationError) ? "border-red-200 bg-red-50 text-red-700" : "border-emerald-200 bg-emerald-50 text-emerald-700"}`}>{notice?.message || mutationError?.message}</div> : null}
          {!completed && attempt.mode === "exam" && attempt.breakDeadlineAt ? (
            <div className="flex min-h-96 flex-col items-center justify-center text-center"><p className="text-xs font-black uppercase tracking-wider text-[#F97316]">Waktu istirahat</p><ExamClock deadline={attempt.breakDeadlineAt} serverOffset={serverOffset} className="mt-3 font-mono text-5xl font-black" fallback="0:00" onExpire={() => void utils.jlptMockExam.getAttempt.invalidate({ attemptId })} /><p className="mt-4 max-w-md text-sm font-semibold leading-6 text-slate-500">Berikutnya: {sectionLabel(attempt.currentSection)}. Saat waktu habis, timer bagian otomatis dimulai.</p><button disabled={skipBreak.isPending} onClick={() => skipBreak.mutate({ attemptId })} className="mt-8 rounded-xl bg-slate-950 px-8 py-4 font-black text-white disabled:opacity-50">Lewati Istirahat</button></div>
          ) : !completed && attempt.mode === "exam" && !attempt.sectionStartedAt ? (
            <div className="flex min-h-96 flex-col items-center justify-center text-center"><h1 className="text-3xl font-black">Siap mulai bagian?</h1><p className="mt-3 max-w-md text-sm font-semibold leading-6 text-slate-500">Media diperiksa dahulu. Timer berjalan setelah pemeriksaan berhasil.</p><button disabled={!online || checkingMedia || startSection.isPending} onClick={beginSection} className="mt-8 rounded-xl bg-[#F97316] px-8 py-4 font-black text-white active:scale-[0.98] disabled:opacity-50">{checkingMedia ? "Memeriksa media..." : "Periksa Media & Mulai"}</button></div>
          ) : current ? (
            <div>
              <div className="flex items-center justify-between gap-4"><p className="text-xs font-black uppercase tracking-wider text-[#F97316]">{current.subsectionName || current.sectionName}</p><span className="text-xs font-bold text-slate-400">Soal {current.questionNumber ?? safeIndex + 1}</span></div>
              {current.passageHtml ? <div className="jlpt-rich-text prose prose-sm mt-6 max-w-none rounded-xl bg-slate-50 p-5" dangerouslySetInnerHTML={{ __html: current.passageHtml }} /> : null}
              {current.questionHtml ? <div className="jlpt-rich-text mt-7 text-lg font-bold leading-9" dangerouslySetInnerHTML={{ __html: current.questionHtml }} /> : <div className="mt-7 whitespace-pre-wrap text-lg font-bold leading-9">{current.questionText}</div>}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              {current.imageUrls?.map((url) => <img key={url} src={url} alt="Ilustrasi soal" className="mt-5 max-h-96 max-w-full rounded-xl object-contain" />)}
              {current.audioUrl ? <ExamAudio src={current.audioUrl} attemptId={attemptId} questionId={current.id} strict={attempt.mode === "exam" && !completed} consumed={attempt.playedAudioQuestions.includes(current.id)} /> : null}
              <div role="radiogroup" aria-label={`Pilihan jawaban soal ${current.questionNumber ?? safeIndex + 1}`} className="mt-8 grid gap-3">{current.options.map((option, optionIndex) => {
                const letter = String.fromCharCode(65 + optionIndex);
                const selected = currentAnswer?.chosenAnswer === letter;
                const correct = completed && current.correctAnswer === letter;
                return <button role="radio" aria-checked={selected} disabled={completed || save.isPending} key={`${letter}-${option}`} onClick={(event) => saveChoice(current.id, letter, event.timeStamp)} className={`flex items-start gap-4 rounded-xl border p-4 text-left transition active:scale-[0.995] disabled:cursor-wait disabled:opacity-70 ${correct ? "border-emerald-400 bg-emerald-50" : completed && selected ? "border-red-400 bg-red-50" : selected ? "border-[#F97316] bg-orange-50" : "border-slate-200 hover:border-orange-300"}`}><span className={`grid h-8 w-8 shrink-0 place-items-center rounded-lg text-sm font-black ${selected || correct ? "bg-[#F97316] text-white" : "bg-slate-100 text-slate-600"}`}>{letter}</span>{current.optionsHtml?.[optionIndex] ? <span className="jlpt-rich-text pt-1 font-semibold leading-6" dangerouslySetInnerHTML={{ __html: current.optionsHtml[optionIndex] }} /> : <span className="whitespace-pre-wrap pt-1 font-semibold leading-6">{option}</span>}</button>;
              })}</div>
              {completed ? <ExplanationBox explanation={current.explanation} sectionName={current.sectionName} /> : null}
              {completed && current.sourceQuestionId ? <AskAiQuestionButton
                attemptType="jlpt_mock_review"
                attemptId={attempt.id}
                questionId={current.sourceQuestionId}
                module="jlpt_mock"
                reviewMode
                initialMessage={reviewAnswerStatus === "incorrect" ? "Kenapa jawaban saya salah?" : reviewAnswerStatus === "unanswered" ? "Jelaskan soal yang saya kosongkan" : "Pelajari pola dari soal ini"}
                label={reviewAnswerStatus === "incorrect" ? "Tanya kenapa jawaban saya salah" : reviewAnswerStatus === "unanswered" ? "Jelaskan soal yang saya kosongkan" : "Pelajari pola dari soal ini"}
                tutorContext={reviewTutorContext}
              /> : null}
              {toolsVisible && current.sourceQuestionId ? <QuestionTools key={current.sourceQuestionId} attemptId={attemptId} questionId={current.sourceQuestionId} initialNote={data.data.notes[current.sourceQuestionId] ?? ""} bookmarked={bookmarked} /> : null}
              {!completed && attempt.mode === "practice" && current.sourceQuestionId && currentAnswer?.chosenAnswer && !save.isPending ? <div className="mt-4"><AskAiQuestionButton attemptType="jlpt_mock_practice" attemptId={attemptId} questionId={current.sourceQuestionId} module="jlpt_mock" /></div> : null}
              <div className="mt-8 flex items-center justify-between gap-3"><button disabled={safeIndex === 0} onClick={(event) => { questionEnteredAt.current = event.timeStamp; setIndex((value) => Math.max(0, value - 1)); }} className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-black disabled:opacity-30">Sebelumnya</button><button disabled={safeIndex >= visibleQuestions.length - 1} onClick={(event) => { questionEnteredAt.current = event.timeStamp; setIndex((value) => Math.min(visibleQuestions.length - 1, value + 1)); }} className="rounded-xl bg-slate-950 px-5 py-3 text-sm font-black text-white disabled:opacity-30">Berikutnya</button></div>
            </div>
          ) : <p className="p-8 text-center font-bold text-slate-500">Tidak ada soal pada filter ini.</p>}

          {canSubmitCurrentSection ? <div className="mt-10 border-t border-slate-200 pt-6 text-right"><button disabled={submitSection.isPending} onClick={() => { if (!unanswered || window.confirm(`${unanswered} soal belum dijawab. Tetap submit?`)) submitSection.mutate({ attemptId }); }} className="rounded-xl bg-[#F97316] px-7 py-3.5 text-sm font-black text-white active:scale-[0.98] disabled:opacity-50">Submit Bagian</button></div> : null}
          {!completed && attempt.mode === "practice" ? <div className="mt-10 border-t border-slate-200 pt-6 text-right"><button disabled={complete.isPending} onClick={() => { if (!unanswered || window.confirm(`${unanswered} soal belum dijawab. Selesaikan latihan?`)) complete.mutate({ attemptId }); }} className="rounded-xl bg-[#F97316] px-7 py-3.5 text-sm font-black text-white active:scale-[0.98] disabled:opacity-50">Submit Latihan</button></div> : null}
        </section>
      </main>
    </div>
  );
}

function ExplanationBox({ explanation, sectionName }: { explanation: string | null; sectionName: string }) {
  const hasExplanation = Boolean(explanation && explanation.trim());
  const isListening = /listening|menyimak/i.test(sectionName);
  return (
    <div className="mt-8 rounded-2xl border border-orange-200 bg-orange-50/50 p-5 md:p-6">
      <h3 className="font-black">Pembahasan</h3>
      {hasExplanation ? (
        <JlptExplanation content={explanation} className="mt-3" />
      ) : (
        <p className="mt-2 text-sm font-semibold leading-7 text-slate-500">
          {isListening
            ? "Pembahasan untuk soal listening ini belum tersedia dari sumber. Periksa kembali jawaban benar yang ditampilkan."
            : "Pembahasan belum tersedia."}
        </p>
      )}
    </div>
  );
}

function sectionLabel(section: string | null) {
  return ({ vocabulary: "Kosakata", grammar_reading: "Tata Bahasa & Membaca", language_reading: "Bahasa & Membaca", listening: "Menyimak" } as Record<string, string>)[section ?? ""] ?? "Semua bagian";
}

function formatSeconds(seconds: number) { return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`; }

function ExamClock({ deadline, serverOffset, fallback, className = "font-mono text-sm font-black", onExpire }: { deadline: Date | string | null; serverOffset: number; fallback: string; className?: string; onExpire?: () => void }) {
  const onExpireRef = useRef(onExpire);
  const expiredRef = useRef(false);
  const [remaining, setRemaining] = useState(() => secondsUntil(deadline, serverOffset));
  useEffect(() => { onExpireRef.current = onExpire; }, [onExpire]);
  useEffect(() => {
    expiredRef.current = false;
    const update = () => {
      const next = secondsUntil(deadline, serverOffset);
      setRemaining(next);
      if (next === 0 && deadline && !expiredRef.current) {
        expiredRef.current = true;
        onExpireRef.current?.();
      }
    };
    update();
    const timer = window.setInterval(update, 1_000);
    return () => window.clearInterval(timer);
  }, [deadline, serverOffset]);
  return <p className={className}>{remaining == null ? fallback : formatSeconds(remaining)}</p>;
}

function secondsUntil(deadline: Date | string | null, serverOffset: number) {
  return deadline ? Math.max(0, Math.floor((new Date(deadline).getTime() - (Date.now() + serverOffset)) / 1_000)) : null;
}

function omitKey(value: Record<string, string>, key: string) { const next = { ...value }; delete next[key]; return next; }

function buildSectionStats(questions: Array<{ id: string; sectionCode: string }>, answers: Map<string, { chosenAnswer: string | null; isCorrect: boolean }>) {
  const stats = new Map<string, { code: string; total: number; correct: number; empty: number; percent: number }>();
  for (const question of questions) {
    const current = stats.get(question.sectionCode) ?? { code: question.sectionCode, total: 0, correct: 0, empty: 0, percent: 0 };
    const answer = answers.get(question.id); current.total += 1; current.correct += answer?.isCorrect ? 1 : 0; current.empty += answer?.chosenAnswer ? 0 : 1; current.percent = Math.round((current.correct / current.total) * 100); stats.set(question.sectionCode, current);
  }
  return [...stats.values()];
}

async function preflightImages(images: string[]) {
  await Promise.all([...new Set(images)].map((src) => new Promise<void>((resolve, reject) => { const image = new Image(); const timeout = window.setTimeout(() => reject(new Error("Image timeout")), 15_000); image.onload = () => { window.clearTimeout(timeout); resolve(); }; image.onerror = reject; image.src = src; })));
}
