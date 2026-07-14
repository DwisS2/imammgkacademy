/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable react-hooks/set-state-in-effect */
"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { trpc } from "@/lib/trpc/client";
import {
  addKaigoFuriganaAsync,
  KAIGO_CONFIG_STORAGE_KEY,
  KAIGO_FURIGANA_STORAGE_KEY,
} from "@/lib/kaigofukushi/helpers";
import type { KaigoTryoutConfig } from "@/lib/kaigofukushi/types";
import GuestLimitModal from "@/components/GuestLimitModal";


type AnswerMap = Record<string, string | null>;

function keepOriginalExplanationOpen(html: string, isOpen: boolean) {
  if (!isOpen) {
    return html;
  }

  return html.replace(
    /<details(\s+class=["'][^"']*\bkaigo-id-original\b[^"']*["'])(?![^>]*\bopen\b)([^>]*)>/i,
    "<details$1 open$2>",
  );
}

export default function KaigofukushiQuizPage() {
  const router = useRouter();
  const { data: session, status } = useSession();
  const isGuest = status === "unauthenticated";
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [config, setConfig] = useState<KaigoTryoutConfig | null>(null);
  const [showGuestModal, setShowGuestModal] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<AnswerMap>({});
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});
  const [timeSpent, setTimeSpent] = useState(0);
  const [furiganaEnabled, setFuriganaEnabled] = useState(true);
  const [furiganaHtml, setFuriganaHtml] = useState<Record<string, string>>({});
  const [originalExplanationOpen, setOriginalExplanationOpen] = useState<Record<string, boolean>>({});
  const [showResumeNotification, setShowResumeNotification] = useState(false);
  
  // Backend tryout session ID
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [activeSessionId, setActiveSessionId] = useState<string | null>(null);

  useEffect(() => {
    if (status === "loading") return;

    if (isGuest) {
      const savedFurigana = localStorage.getItem(KAIGO_FURIGANA_STORAGE_KEY);
      setFuriganaEnabled(savedFurigana !== "false");
      setIsAuthenticated(true);
      return;
    }

    if (!session) {
      router.push("/login");
      return;
    }

    const role = (session.user as any)?.role;
    const allowedMenus = (session.user as any)?.allowedMenus || [];
    const accessExpirationDate = (session.user as any)?.accessExpirationDate;
    const isExpired = accessExpirationDate
      ? new Date() > new Date(accessExpirationDate)
      : false;

    if (role !== "admin" && (isExpired || !allowedMenus.includes("kaigofukushi-tryout"))) {
      router.push(isExpired ? "/access-denied?expired=true" : "/access-denied");
      return;
    }

    const savedConfig = localStorage.getItem(KAIGO_CONFIG_STORAGE_KEY);
    const parsedConfig = savedConfig ? (JSON.parse(savedConfig) as KaigoTryoutConfig) : null;
    const savedFurigana = localStorage.getItem(KAIGO_FURIGANA_STORAGE_KEY);
    const savedSessionId = localStorage.getItem("kaigofukushi_active_session_id");

    setConfig(parsedConfig);
    setFuriganaEnabled(savedFurigana !== "false");
    if (savedSessionId) {
      setActiveSessionId(savedSessionId);
    }
    setIsAuthenticated(true);
  }, [router, session, status, isGuest]);

  // Query to resume session if activeSessionId is present
  const { data: resumedData, isLoading: isLoadingResume, error: resumeError, refetch: refetchResume } = trpc.progress.resumeSession.useQuery(
    { sessionId: activeSessionId! },
    {
      enabled: !!activeSessionId,
      retry: false,
    }
  );

  // Load questions via tRPC based on configuration (only if not resuming)
  const { data: loadedQuestions = [], isLoading: isLoadingQuestions, error: questionsError, refetch: refetchQuestions } = trpc.questions.list.useQuery(
    config && !activeSessionId
      ? {
          year: config.mode === "year" ? config.year : undefined,
          subjectId: config.mode === "subject" ? config.subjectId : undefined,
          unitId: config.mode === "unit" ? config.unitId : undefined,
          ids: config.mode === "selection" ? config.questionIds : undefined,
        }
      : undefined,
    {
      enabled: !isGuest && !!config && !activeSessionId,
    }
  );

  // Guest questions (no auth needed, limited to 5)
  const { data: guestQuestions = [], isLoading: isLoadingGuestQuestions } = trpc.questions.guestList.useQuery(
    undefined,
    { enabled: isGuest && isAuthenticated }
  );

  const questions = isGuest ? guestQuestions : (resumedData?.questions || loadedQuestions);
  const isPageLoading = isGuest ? isLoadingGuestQuestions : (isLoadingQuestions || (!!activeSessionId && isLoadingResume));
  const questionIds = useMemo(() => questions.map((question) => question.id), [questions]);

  const {
    mutate: startSession,
    isPending: isStartingSession,
    isSuccess: hasStartedSession,
  } = trpc.progress.startSession.useMutation({
    onSuccess: (data) => {
      setSessionId(data.sessionId);
      localStorage.setItem("kaigofukushi_active_session_id", data.sessionId);
    },
  });

  const submitAnswerMutation = trpc.progress.submitAnswer.useMutation();
  const completeSessionMutation = trpc.progress.completeSession.useMutation({
    onSuccess: () => {
      const activeId = localStorage.getItem("kaigofukushi_active_session_id");
      if (activeId) {
        localStorage.removeItem(`kaigofukushi_time_spent_${activeId}`);
      }
      localStorage.removeItem("kaigofukushi_active_session_id");
      router.push("/kaigofukushi-tryout");
    },
  });

  // Populate resumed session state when loaded
  useEffect(() => {
    if (resumedData) {
      setSessionId(resumedData.session.id);
      
      const loadedAnswers: AnswerMap = {};
      const loadedRevealed: Record<string, boolean> = {};
      
      resumedData.answers.forEach((ans) => {
        loadedAnswers[ans.questionId] = ans.chosenChoiceId;
        loadedRevealed[ans.questionId] = true;
      });
      
      setAnswers(loadedAnswers);
      setRevealed(loadedRevealed);
      
      if (resumedData.questions.length > 0) {
        let firstUnanswered = resumedData.questions.findIndex(
          (q) => !loadedAnswers[q.id]
        );
        if (firstUnanswered === -1) {
          firstUnanswered = resumedData.questions.length - 1;
        }
        setCurrentIndex(firstUnanswered);
      }
      
      // Calculate spent time based on saved timeSpentSeconds or localStorage
      const dbSpent = resumedData.session.timeSpentSeconds || 0;
      const savedSpent = localStorage.getItem(`kaigofukushi_time_spent_${resumedData.session.id}`);
      const spent = savedSpent ? Number(savedSpent) : dbSpent;
      
      setTimeSpent(spent);
      setShowResumeNotification(true);
      const timer = setTimeout(() => {
        setShowResumeNotification(false);
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [resumedData]);

  // Start tryout session when questions are loaded (if not resuming)
  useEffect(() => {
    if (
      config &&
      questionIds.length > 0 &&
      !sessionId &&
      !activeSessionId &&
      !isStartingSession &&
      !hasStartedSession
    ) {
      startSession({
        title: config.title || "過去問",
        mode: config.mode,
        totalQuestions: questionIds.length,
        unitId: config.mode === "unit" ? config.unitId : undefined,
        questionIds,
      });
    }
  }, [
    activeSessionId,
    config,
    hasStartedSession,
    isStartingSession,
    questionIds,
    sessionId,
    startSession,
  ]);

  const currentQuestion = questions[currentIndex];
  const answeredCount = Object.keys(answers).filter((id) => answers[id]).length;
  const currentRevealed = currentQuestion ? revealed[currentQuestion.id] : false;
  const totalCorrect = questions.filter((question) => answers[question.id] === question.correctChoiceId).length;

  useEffect(() => {
    if (!furiganaEnabled || !currentQuestion) return;

    let canceled = false;
    const entries = [
      [`${currentQuestion.id}:prompt`, currentQuestion.promptHtml],
      [`${currentQuestion.id}:explanation`, currentQuestion.explanationHtml],
      ...currentQuestion.choices.map((choice) => [`${currentQuestion.id}:choice:${choice.id}`, choice.html] as const),
    ] as const;

    Promise.all(entries.map(async ([key, html]) => [key, await addKaigoFuriganaAsync(html)] as const)).then(
      (convertedEntries) => {
        if (canceled) return;

        setFuriganaHtml((current) => ({
          ...current,
          ...Object.fromEntries(convertedEntries),
        }));
      },
    );

    return () => {
      canceled = true;
    };
  }, [currentQuestion, furiganaEnabled]);

  useEffect(() => {
    if (!isAuthenticated) return;

    const interval = window.setInterval(() => {
      if (document.visibilityState === "visible") {
        setTimeSpent((current) => current + 1);
      }
    }, 1000);

    return () => window.clearInterval(interval);
  }, [isAuthenticated]);

  useEffect(() => {
    if (sessionId && timeSpent > 0) {
      const activeId = localStorage.getItem("kaigofukushi_active_session_id");
      if (activeId === sessionId) {
        localStorage.setItem(`kaigofukushi_time_spent_${sessionId}`, String(timeSpent));
      }
    }
  }, [sessionId, timeSpent]);

  const toggleFurigana = () => {
    setFuriganaEnabled((current) => {
      const next = !current;
      localStorage.setItem(KAIGO_FURIGANA_STORAGE_KEY, String(next));
      return next;
    });
  };

  const revealAnswer = (choiceId: string | null) => {
    if (!currentQuestion || currentRevealed) return;

    setAnswers((current) => ({
      ...current,
      [currentQuestion.id]: choiceId,
    }));
    setRevealed((current) => ({
      ...current,
      [currentQuestion.id]: true,
    }));

    if (sessionId) {
      submitAnswerMutation.mutate({
        sessionId,
        questionId: currentQuestion.id,
        chosenChoiceId: choiceId,
        isCorrect: choiceId === currentQuestion.correctChoiceId,
        totalTimeSpentSeconds: timeSpent,
      });
    }
  };

  const finishTryout = () => {
    if (isGuest) {
      setShowGuestModal(true);
      return;
    }
    if (sessionId) {
      completeSessionMutation.mutate({ sessionId });
    } else {
      router.push("/kaigofukushi-tryout");
    }
  };

  const goNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex((current) => current + 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    finishTryout();
  };

  const hasError = !!questionsError || (!!activeSessionId && !!resumeError);

  if (hasError) {
    return (
      <div className="min-h-screen bg-[#fffaf5] flex flex-col items-center justify-center gap-4 p-4 text-center font-sans">
        <div className="w-16 h-16 rounded-full bg-red-50 flex items-center justify-center text-red-500 mb-2">
          <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
        </div>
        <h2 className="text-base font-black text-slate-800 uppercase tracking-wider">Gagal Memuat Soal</h2>
        <p className="text-xs font-semibold text-slate-500 max-w-sm leading-relaxed">
          Terjadi kesalahan saat mengambil data dari database. Silakan coba lagi atau kembali ke halaman utama.
        </p>
        <div className="flex gap-3 mt-2">
          <button
            onClick={() => {
              if (activeSessionId) {
                refetchResume();
              } else {
                refetchQuestions();
              }
            }}
            className="px-5 py-2.5 rounded-xl bg-[#F97316] hover:bg-[#EA580C] text-white font-extrabold text-xs uppercase tracking-wider active:scale-[0.98] transition-all cursor-pointer"
          >
            Coba Lagi
          </button>
          <Link
            href="/kaigofukushi-tryout"
            className="px-5 py-2.5 rounded-xl border border-orange-100/60 bg-white hover:bg-orange-50/40 text-slate-700 font-extrabold text-xs uppercase tracking-wider active:scale-[0.98] transition-all cursor-pointer"
          >
            Kembali
          </Link>
        </div>
      </div>
    );
  }

  if (!isAuthenticated || isPageLoading || !currentQuestion) {
    const noQuestionsFound = !isPageLoading && questions.length === 0;

    return (
      <div className="min-h-screen bg-[#fffaf5] flex flex-col items-center justify-center p-4 text-center font-sans">
        {noQuestionsFound ? (
          <div className="flex flex-col items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 mb-2">
              <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h2 className="text-base font-black text-slate-800 uppercase tracking-wider">Tidak Ada Soal</h2>
            <p className="text-xs font-semibold text-slate-500 max-w-sm leading-relaxed">
              Tidak ditemukan soal untuk paket kuis ini dalam database.
            </p>
            <Link
              href="/kaigofukushi-tryout"
              className="px-5 py-2.5 mt-2 rounded-xl bg-[#F97316] text-white font-extrabold text-xs uppercase tracking-wider hover:bg-[#EA580C] active:scale-[0.98] transition-all cursor-pointer"
            >
              Kembali ke Menu
            </Link>
          </div>
        ) : (
          <span className="text-xs font-black uppercase tracking-widest text-[#F97316] animate-pulse">
            {!isAuthenticated ? "Memeriksa autentikasi..." : "Memuat soal dari database..."}
          </span>
        )}
      </div>
    );
  }

  const selectedChoiceId = answers[currentQuestion.id];
  const selectedChoice = currentQuestion.choices.find((choice) => choice.id === selectedChoiceId);
  const correctChoice = currentQuestion.choices.find((choice) => choice.id === currentQuestion.correctChoiceId);
  const isCorrect = selectedChoiceId === currentQuestion.correctChoiceId;
  const renderJapaneseHtml = (key: string, html: string) => {
    if (!furiganaEnabled) {
      return html;
    }

    return furiganaHtml[key] || html;
  };
  const explanationHtml = keepOriginalExplanationOpen(
    renderJapaneseHtml(`${currentQuestion.id}:explanation`, currentQuestion.explanationHtml),
    originalExplanationOpen[currentQuestion.id] === true,
  );
  const progress = Math.round(((currentIndex + 1) / questions.length) * 100);

  return (
    <div className={`min-h-screen bg-[#fffaf5] font-sans text-slate-950 relative overflow-hidden ${furiganaEnabled ? "" : "kaigo-furigana-off"}`}>
      {/* Subtle background overlay */}
      <div className="absolute inset-0 bg-gradient-to-tr from-[#F97316]/5 to-amber-500/[0.02] pointer-events-none z-0" />

      {showResumeNotification && (
        <div className="fixed top-20 right-4 z-50 bg-[#111827] text-white rounded-2xl px-4 py-3 shadow-xl flex items-center gap-3 text-xs font-semibold animate-alert-in max-w-sm border border-white/5">
          <div className="w-5 h-5 rounded-full bg-[#F97316] flex items-center justify-center shrink-0 text-white">
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <div className="flex-grow text-left">
            <p className="font-black text-white">Sesi Kuis Dilanjutkan</p>
            <p className="text-[10px] text-slate-400 mt-0.5">
              Anda melanjutkan kuis {config?.title || resumedData?.session.title || "yang sebelumnya tertunda"}
            </p>
          </div>
          <button 
            onClick={() => setShowResumeNotification(false)}
            className="text-slate-400 hover:text-white font-bold ml-1.5 active:scale-95 transition-all cursor-pointer text-[10px]"
          >
            Tutup
          </button>
        </div>
      )}
      
      <header className="sticky top-0 z-50 border-b border-orange-100/20 bg-white/85 backdrop-blur-md shadow-xs">
        <div className="mx-auto max-w-7xl px-3 sm:px-6">
          <div className="flex flex-col gap-2 py-2.5 sm:gap-3 sm:py-3 lg:flex-row lg:items-center lg:justify-between">
            <div className="min-w-0 text-left">
              <div className="flex items-center gap-2 truncate text-[9px] sm:text-[10px] font-black uppercase tracking-widest text-slate-400">
                <Link href="/kaigofukushi-tryout" className="hover:text-[#F97316]">
                  過去問
                </Link>
                <span className="hidden sm:inline">/</span>
                <span className="hidden truncate sm:inline">{config?.title || "Paket Soal"}</span>
              </div>
              <h1 className="mt-0.5 truncate text-sm sm:mt-1 sm:text-base font-black text-slate-950">
                {currentQuestion.examRound} / No. {currentQuestion.number}
              </h1>
            </div>

            <div className="grid grid-cols-3 gap-1.5 sm:flex sm:flex-wrap sm:items-center sm:gap-2">
              <button
                onClick={toggleFurigana}
                className={`rounded-lg border px-2 py-2 text-[9px] sm:px-3 sm:text-[10px] font-black uppercase tracking-wider transition-all active:scale-[0.95] cursor-pointer ${
                  furiganaEnabled
                    ? "border-orange-200/65 bg-orange-50 text-[#F97316]"
                    : "border-orange-100/30 bg-[#fffaf5]/85 text-slate-550 hover:bg-orange-50/20"
                }`}
              >
                Furigana {furiganaEnabled ? "ON" : "OFF"}
              </button>
              <StatusPill label="Benar" value={`${totalCorrect}/${answeredCount || 0}`} />
              <StatusPill label="Soal" value={`${currentIndex + 1}/${questions.length}`} dark />
            </div>
          </div>
          <div className="h-1 bg-orange-100/30">
            <div className="h-full bg-[#F97316] transition-all duration-300" style={{ width: `${progress}%` }} />
          </div>
        </div>
      </header>

      <main className="mx-auto grid max-w-7xl grid-cols-1 gap-3 px-3 py-3 pb-24 sm:gap-5 sm:px-6 sm:py-6 sm:pb-28 lg:grid-cols-[260px_1fr] z-10 relative">
        <aside className="lg:sticky lg:top-[92px] lg:self-start z-10">
          <div className="rounded-xl sm:rounded-2xl border border-orange-100/20 bg-white p-3 sm:p-4 shadow-[0_8px_30px_rgba(127,64,15,0.03)] text-left">
            <div className="flex items-center justify-between border-b border-orange-100/20 pb-2 sm:pb-3">
              <h2 className="text-[10px] sm:text-xs font-black uppercase tracking-widest text-slate-550">Navigasi Soal</h2>
              <span className="text-xs font-black text-slate-900">{answeredCount}/{questions.length}</span>
            </div>

            <div className="mt-3 flex gap-1.5 overflow-x-auto pb-1 lg:grid lg:max-h-[calc(100vh-240px)] lg:grid-cols-5 lg:gap-2 lg:overflow-y-auto lg:overflow-x-hidden lg:pr-1">
              {questions.map((question, index) => {
                const isActive = index === currentIndex;
                const isDone = revealed[question.id];
                const isAnsweredCorrectly = answers[question.id] === question.correctChoiceId;

                return (
                  <button
                    key={question.id}
                    onClick={() => {
                      setCurrentIndex(index);
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                    className={`h-8 w-8 shrink-0 rounded-lg border text-[11px] font-black transition-all active:scale-95 duration-150 cursor-pointer lg:aspect-square lg:h-auto lg:w-auto ${
                      isActive
                        ? "border-[#F97316] bg-[#F97316] text-white shadow-xs"
                        : isDone && isAnsweredCorrectly
                        ? "border-emerald-250/20 bg-emerald-50 text-emerald-700"
                        : isDone
                        ? "border-red-250/20 bg-red-50 text-red-700"
                        : "border-orange-100/40 bg-white text-slate-650 hover:bg-orange-50/35 hover:text-slate-900"
                    }`}
                  >
                    {index + 1}
                  </button>
                );
              })}
            </div>
          </div>
        </aside>

        <section className="space-y-3 sm:space-y-4 z-10 text-left">
          <div className="overflow-hidden rounded-xl sm:rounded-2xl border border-orange-100/20 bg-white shadow-[0_8px_30px_rgba(127,64,15,0.03)]">
            <div className="flex items-start justify-between gap-3 border-b border-orange-100/20 bg-orange-50/15 px-4 py-3 sm:px-5 sm:py-4">
              <div>
                <p className="text-[10px] font-black uppercase tracking-widest text-[#F97316]">
                  {currentQuestion.subjectName}
                </p>
                <p className="mt-0.5 text-[11px] sm:text-xs font-bold text-slate-500">
                  Pilih satu jawaban yang paling tepat.
                </p>
              </div>
              <div className="flex items-center gap-2">
                {!isGuest && <BookmarkButton questionId={currentQuestion.id} />}
                <span className="shrink-0 rounded-lg bg-[#fffaf5]/70 px-2.5 py-1.5 text-[11px] sm:text-xs font-black text-slate-700 ring-1 ring-orange-100/20 shadow-2xs">
                  問題 {currentQuestion.number}
                </span>
              </div>
            </div>

            <div className="px-4 py-4 sm:px-7 sm:py-8">
              <div
                className="kaigo-rich-text text-[17px] font-black leading-8 text-slate-950 sm:text-xl sm:leading-9"
                dangerouslySetInnerHTML={{
                  __html: renderJapaneseHtml(`${currentQuestion.id}:prompt`, currentQuestion.promptHtml),
                }}
              />
            </div>
          </div>

          <div className="overflow-hidden rounded-xl sm:rounded-2xl border border-orange-100/20 bg-white shadow-[0_8px_30px_rgba(127,64,15,0.03)]">
            <div className="divide-y divide-orange-100/10 bg-white">
              {currentQuestion.choices.map((choice) => {
                const selected = selectedChoiceId === choice.id;
                const correct = currentRevealed && choice.id === currentQuestion.correctChoiceId;
                const wrong = currentRevealed && selected && choice.id !== currentQuestion.correctChoiceId;

                return (
                  <button
                    key={choice.id}
                    onClick={() => revealAnswer(choice.id)}
                    disabled={currentRevealed}
                    className={`grid w-full grid-cols-[34px_1fr] sm:grid-cols-[42px_1fr] gap-2.5 sm:gap-3 px-4 py-3.5 sm:px-5 sm:py-4 text-left transition-all duration-200 active:scale-[0.99] disabled:scale-100 disabled:cursor-default ${
                      correct
                        ? "bg-emerald-50/50 text-emerald-900"
                        : wrong
                        ? "bg-red-50/50 text-red-900"
                        : selected
                        ? "bg-orange-50/70"
                        : "bg-white hover:bg-orange-50/25"
                    } cursor-pointer`}
                  >
                    <span
                      className={`flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-full border text-xs font-black transition-all ${
                        correct
                          ? "border-emerald-500 bg-emerald-500 text-white shadow-xs"
                          : wrong
                          ? "border-red-500 bg-red-500 text-white shadow-xs"
                          : selected
                          ? "border-[#F97316] bg-[#F97316] text-white shadow-xs"
                          : "border-orange-200 bg-white text-slate-650"
                      }`}
                    >
                      {choice.label}
                    </span>
                    <span
                      className="kaigo-rich-text pt-0.5 text-[15px] sm:text-base font-bold leading-7 sm:leading-8 text-slate-800"
                      dangerouslySetInnerHTML={{
                        __html: renderJapaneseHtml(`${currentQuestion.id}:choice:${choice.id}`, choice.html),
                      }}
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {!currentRevealed && (
            <button
              onClick={() => revealAnswer(null)}
              className="w-full rounded-xl border border-orange-100 bg-white/85 px-4 py-3 text-[11px] sm:w-auto sm:px-5 sm:text-xs font-black uppercase tracking-wider text-slate-650 shadow-xs hover:bg-orange-50/45 active:scale-[0.98] transition-all cursor-pointer"
            >
              Lihat jawaban tanpa menjawab
            </button>
          )}

          {currentRevealed && (
            <div className="overflow-hidden rounded-xl sm:rounded-2xl border border-orange-100/20 bg-white shadow-[0_8px_30px_rgba(127,64,15,0.03)] text-left animate-fadeIn">
              <div className="flex flex-wrap items-center gap-2 border-b border-orange-100/20 bg-orange-50/15 px-4 py-3 sm:px-5 sm:py-4">
                <span
                  className={`rounded-lg px-3 py-1.5 text-[10px] font-black uppercase tracking-widest border ${
                    selectedChoiceId === null
                      ? "bg-slate-200 border-slate-300/40 text-slate-600"
                      : isCorrect
                      ? "bg-emerald-50 border-emerald-250/20 text-emerald-700"
                      : "bg-red-50 border-red-250/20 text-red-700"
                  }`}
                >
                  {selectedChoiceId === null ? "Tidak dijawab" : isCorrect ? "Benar" : "Salah"}
                </span>
                <span className="text-[11px] sm:text-xs font-black text-slate-500">Jawaban benar: {correctChoice?.label}</span>
              </div>

              <div className="grid grid-cols-1 divide-y divide-orange-100/10 md:grid-cols-2 md:divide-x md:divide-orange-100/25 md:divide-y-0">
                <AnswerPanel
                  title="Jawaban Anda"
                  html={
                    selectedChoice
                      ? renderJapaneseHtml(`${currentQuestion.id}:choice:${selectedChoice.id}`, selectedChoice.html)
                      : "Tidak memilih jawaban."
                  }
                />
                <AnswerPanel
                  title="Jawaban Benar"
                  html={
                    correctChoice
                      ? renderJapaneseHtml(`${currentQuestion.id}:choice:${correctChoice.id}`, correctChoice.html)
                      : ""
                  }
                  accent
                />
              </div>

              <div className="border-t border-orange-100/20 px-4 py-4 sm:px-5 sm:py-5">
                <p className="text-[10px] font-black uppercase tracking-widest text-[#F97316]">Pembahasan</p>
                <div
                  className={`kaigo-rich-text mt-2 text-[13px] sm:text-sm font-semibold leading-7 sm:leading-8 text-slate-700 ${
                    currentQuestion.year === 2025 ? "kaigo-hide-summary" : ""
                  }`}
                  onClick={(event) => {
                    const summary = (event.target as HTMLElement).closest(
                      "details.kaigo-id-original > summary",
                    );

                    if (!summary) {
                      return;
                    }

                    const details = summary.parentElement as HTMLDetailsElement;
                    const nextOpen = !details.open;

                    setOriginalExplanationOpen((current) => {
                      if (current[currentQuestion.id] === nextOpen) {
                        return current;
                      }

                      return {
                        ...current,
                        [currentQuestion.id]: nextOpen,
                      };
                    });
                  }}
                  dangerouslySetInnerHTML={{
                    __html: explanationHtml,
                  }}
                />
              </div>
            </div>
          )}
        </section>
      </main>

      <footer className="fixed bottom-0 left-0 right-0 z-40 border-t border-orange-100/20 bg-white/90 backdrop-blur-md">
        <div className="mx-auto grid max-w-7xl grid-cols-2 items-center gap-2 px-3 py-2.5 sm:flex sm:justify-between sm:gap-3 sm:px-6 sm:py-3">
          <button
            onClick={() => {
              setCurrentIndex((current) => Math.max(0, current - 1));
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            disabled={currentIndex === 0}
            className="rounded-xl border border-orange-100/60 bg-white px-4 py-3 sm:py-2.5 text-xs font-black uppercase tracking-wider text-slate-700 active:scale-[0.98] transition-all disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
          >
            Kembali
          </button>
          <div className="hidden text-xs font-black text-slate-550 sm:block">
            {currentQuestion.subjectName} / {currentIndex + 1} dari {questions.length}
          </div>
          <button
            onClick={goNext}
            disabled={!currentRevealed}
            className="rounded-xl bg-[#F97316] px-4 sm:px-5 py-3 text-xs font-black uppercase tracking-wider text-white shadow-sm hover:bg-[#EA580C] active:scale-[0.98] transition-all disabled:bg-slate-200 disabled:text-slate-400 disabled:cursor-not-allowed cursor-pointer"
          >
            {currentIndex < questions.length - 1 ? "Soal Berikutnya" : "Selesai"}
          </button>
        </div>
      </footer>

      <GuestLimitModal isOpen={showGuestModal} onClose={() => setShowGuestModal(false)} featureName="5 soal percobaan" />
    </div>
  );
}

function StatusPill({ label, value, dark = false }: { label: string; value: string; dark?: boolean }) {
  return (
    <div className={`min-w-0 rounded-lg px-2 py-2 sm:px-3 border ${dark ? "bg-slate-900 border-slate-800 text-white" : "bg-orange-50/40 border-orange-100/20 text-slate-850"}`}>
      <span className="hidden mr-2 text-[9px] font-black uppercase tracking-widest opacity-60 sm:inline">{label}</span>
      <span className="block truncate text-center text-[10px] sm:inline sm:text-xs font-black tabular-nums">{value}</span>
    </div>
  );
}

function AnswerPanel({ title, html, accent = false }: { title: string; html: string; accent?: boolean }) {
  return (
    <div className={`px-4 py-4 sm:px-5 sm:py-5 text-left ${accent ? "bg-emerald-50/30" : "bg-white"}`}>
      <p className={`text-[10px] font-black uppercase tracking-widest ${accent ? "text-emerald-700" : "text-slate-450"}`}>
        {title}
      </p>
      <div
        className="kaigo-rich-text mt-2 text-[13px] sm:text-sm font-bold leading-7 sm:leading-8 text-slate-800"
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </div>
  );
}

function BookmarkButton({ questionId }: { questionId: string }) {
  const utils = trpc.useUtils();
  const { data: isBookmarked = false } = trpc.bookmarks.isBookmarked.useQuery({ questionId });
  const toggleMutation = trpc.bookmarks.toggle.useMutation({
    onSuccess: () => {
      utils.bookmarks.isBookmarked.invalidate({ questionId });
    },
  });

  return (
    <button
      onClick={() => toggleMutation.mutate({ questionId })}
      disabled={toggleMutation.isPending}
      className={`shrink-0 rounded-lg p-2 transition-all border active:scale-90 cursor-pointer ${
        isBookmarked
          ? "bg-orange-50 border-orange-200 text-[#F97316] shadow-2xs"
          : "bg-white border-orange-100/50 text-slate-450 hover:text-[#F97316] hover:bg-orange-50/20"
      }`}
      title={isBookmarked ? "Hapus dari Bookmark" : "Simpan ke Bookmark"}
    >
      <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
        {isBookmarked ? (
          <path d="M17 3H7c-1.1 0-2 .9-2 2v16l7-3 7 3V5c0-1.1-.9-2-2-2z" />
        ) : (
          <path d="M17 3H7c-1.1 0-2 .9-2 2v16l7-3 7 3V5c0-1.1-.9-2-2-2zm0 15l-5-2.18L7 18V5h10v13z" />
        )}
      </svg>
    </button>
  );
}
