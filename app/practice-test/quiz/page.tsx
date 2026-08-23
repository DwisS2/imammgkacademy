"use client";

import React, { useState, useEffect, useMemo } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useSession } from "next-auth/react";
import { trpc } from "@/lib/trpc/client";
import GuestLimitModal from "@/components/GuestLimitModal";
import { AskAiQuestionButton } from "@/components/ai/AskAiQuestionButton";
import { ContextualTutorLauncher } from "@/components/ai/ContextualTutorLauncher";

interface Question {
  id: string;
  level: string;
  text: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
  section: string;
  course?: string;
  sourceUrl?: string;
  audioUrl?: string;
  imageUrls?: string[];
  source?: string;
}

function BookmarkButton({ questionId }: { questionId: string }) {
  const utils = trpc.useUtils();
  const { data: isBookmarked = false } = trpc.jlptBookmarks.isBookmarked.useQuery({ questionId });
  const toggleMutation = trpc.jlptBookmarks.toggle.useMutation({
    onSuccess: () => {
      utils.jlptBookmarks.isBookmarked.invalidate({ questionId });
    },
  });

  return (
    <button
      onClick={() => toggleMutation.mutate({ questionId })}
      disabled={toggleMutation.isPending}
      className={`shrink-0 rounded-lg p-2 transition-all border cursor-pointer active:scale-95 ${
        isBookmarked
          ? "bg-orange-50 border-orange-200/50 text-[#F97316]"
          : "bg-white border-orange-100/20 text-slate-400 hover:text-[#F97316]"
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

export default function QuizPage() {
  const router = useRouter();
  const { data: session, status } = useSession();
  const isGuest = status === "unauthenticated";
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [showGuestModal, setShowGuestModal] = useState(false);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [userEmail, setUserEmail] = useState("user@domain.com");

  // Timer state
  const [timeLeft, setTimeLeft] = useState(1200);
  const [timeSpent, setTimeSpent] = useState(0);
  const [isTimeUp, setIsTimeUp] = useState(false);

  // Selected Answers: Map of question ID -> chosen option
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, string>>({});
  const [showResumeNotification, setShowResumeNotification] = useState(false);
  
  // Navigation & UI state
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [confirmSubmitOpen, setConfirmSubmitOpen] = useState(false);
  const [resultsOpen, setResultsOpen] = useState(false);
  const [isWindowBlurred, setIsWindowBlurred] = useState(false);

  // Load active session from URL or localStorage
  useEffect(() => {
    if (status === "loading") return;

    if (isGuest) {
      setIsAuthenticated(true);
      if (typeof window !== "undefined" && window.innerWidth < 768) {
        setIsSidebarOpen(false);
      }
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

    if (role !== "admin" && (isExpired || !allowedMenus.includes("practice-test"))) {
      router.push(isExpired ? "/access-denied?expired=true" : "/access-denied");
      return;
    }

    setIsAuthenticated(true);
    if (session.user?.email) setUserEmail(session.user.email);

    // Get sessionId from URL params or localStorage
    const params = new URLSearchParams(window.location.search);
    const urlSessionId = params.get("sessionId");
    const activeId = urlSessionId || localStorage.getItem("jlpt_active_session_id");

    if (activeId) {
      setSessionId(activeId);
      if (!urlSessionId) {
        window.history.replaceState(null, "", `/practice-test/quiz?sessionId=${activeId}`);
      }
    } else {
      router.push("/practice-test");
    }

    // Close sidebar by default on mobile screens (width < 768)
    if (typeof window !== "undefined" && window.innerWidth < 768) {
      setIsSidebarOpen(false);
    }
  }, [router, session, status, isGuest]);

  // Query to resume session
  const { data: resumedData, isLoading: isLoadingResume, error: resumeError, refetch: refetchResume } = trpc.jlptProgress.resumeSession.useQuery(
    { sessionId: sessionId! },
    {
      enabled: !isGuest && !!sessionId,
      retry: false,
    }
  );

  // Guest questions (no auth needed, limited to 5)
  const { data: rawGuestQuestions = [], isLoading: isLoadingGuestQuestions } = trpc.jlptQuestions.guestList.useQuery(
    undefined,
    { enabled: isGuest && isAuthenticated }
  );

  const authQuestions: Question[] = useMemo(() => {
    if (!resumedData) return [];
    return resumedData.questions.map((q) => ({
      id: q.id,
      level: q.level,
      text: q.questionText,
      options: q.options,
      correctAnswer: q.correctAnswer,
      explanation: q.explanation,
      section: q.section,
      course: q.course ?? undefined,
      sourceUrl: q.sourceUrl ?? undefined,
      audioUrl: q.audioUrl ?? undefined,
      imageUrls: (q.imageUrls as string[]) ?? undefined,
      source: q.dataSource ?? undefined,
    }));
  }, [resumedData]);

  const guestQuestionsFormatted: Question[] = useMemo(() => {
    return rawGuestQuestions.map((q) => ({
      id: q.id,
      level: q.level,
      text: q.questionText,
      options: (q.options ?? []) as string[],
      correctAnswer: q.correctAnswer,
      explanation: q.explanation,
      section: "Demo",
      course: (q as any).course ?? undefined,
      sourceUrl: (q as any).sourceUrl ?? undefined,
      audioUrl: (q as any).audioUrl ?? undefined,
      imageUrls: ((q as any).imageUrls as string[]) ?? undefined,
      source: (q as any).dataSource ?? undefined,
    }));
  }, [rawGuestQuestions]);

  const questions: Question[] = isGuest ? guestQuestionsFormatted : authQuestions;
  const level = isGuest ? "JLPT" : (resumedData?.session.level || "JLPT N3");
  const sections = useMemo(() => {
    if (isGuest) return ["Demo"];
    return (resumedData?.session.sections as string[]) || ["Kosakata"];
  }, [resumedData, isGuest]);

  const isPageLoading = isGuest ? isLoadingGuestQuestions : (isLoadingResume || !sessionId);

  // Mutations
  const submitAnswerMutation = trpc.jlptProgress.submitAnswer.useMutation();
  const completeSessionMutation = trpc.jlptProgress.completeSession.useMutation({
    onSuccess: async () => {
      localStorage.removeItem("jlpt_active_session_id");
      await refetchResume();
      setResultsOpen(true);
    },
    onError: (err) => {
      alert(`Gagal menyelesaikan sesi: ${err.message}`);
    }
  });

  // Populate resumed session state when loaded
  useEffect(() => {
    if (resumedData) {
      const initialAnswers: Record<string, string> = {};
      resumedData.answers.forEach((ans) => {
        if (ans.chosenAnswer) {
          initialAnswers[ans.questionId] = ans.chosenAnswer;
        }
      });
      setSelectedAnswers(initialAnswers);

      // Find the first section that has unanswered questions to resume from
      const sectionList = (resumedData.session.sections as string[]) || [];
      let firstUncompletedStep = 0;
      for (let i = 0; i < sectionList.length; i++) {
        const sec = sectionList[i];
        const secQuestions = resumedData.questions.filter((q) => q.section === sec);
        const answeredInSec = secQuestions.filter((q) => !!initialAnswers[q.id]).length;
        if (answeredInSec < secQuestions.length) {
          firstUncompletedStep = i;
          break;
        }
      }
      setCurrentStepIndex(firstUncompletedStep);

      const dbSpent = resumedData.session.timeSpentSeconds || 0;
      const totalLimit = sectionList.length * 1200;
      setTimeSpent(dbSpent);
      setTimeLeft(Math.max(0, totalLimit - dbSpent));

      setShowResumeNotification(true);
      const timer = setTimeout(() => {
        setShowResumeNotification(false);
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [resumedData]);

  // Timer countdown hook
  useEffect(() => {
    if (!isAuthenticated || resultsOpen || isPageLoading || isGuest) return;

    if (timeLeft <= 0) {
      setIsTimeUp(true);
      handleForceSubmit();
      return;
    }

    const timer = setInterval(() => {
      if (document.visibilityState === "visible") {
        setTimeLeft(prev => prev - 1);
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft, isAuthenticated, resultsOpen, isPageLoading]);

  // Time spent counter hook
  useEffect(() => {
    if (!isAuthenticated || resultsOpen || isPageLoading || isGuest) return;

    const timer = setInterval(() => {
      if (document.visibilityState === "visible") {
        setTimeSpent(prev => prev + 1);
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [isAuthenticated, resultsOpen, isPageLoading]);

  // Security Protections Hook
  useEffect(() => {
    if (!isAuthenticated || resultsOpen || isPageLoading || isGuest) return;

    const handleContextMenu = (e: MouseEvent) => {
      e.preventDefault();
      alert("Peringatan Keamanan: Klik kanan dinonaktifkan untuk melindungi kerahasiaan soal ujian.");
    };

    const handleClipboard = (e: ClipboardEvent) => {
      e.preventDefault();
    };

    const handleDragStart = (e: DragEvent) => {
      e.preventDefault();
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "PrintScreen") {
        e.preventDefault();
        if (typeof navigator !== "undefined" && navigator.clipboard) {
          navigator.clipboard.writeText("");
        }
        alert("Peringatan Keamanan: Tangkapan layar (Screenshot) dilarang selama ujian.");
      }

      const isCtrlOrCmd = e.ctrlKey || e.metaKey;
      if (isCtrlOrCmd) {
        if (["c", "v", "x", "C", "V", "X"].includes(e.key)) {
          e.preventDefault();
          return;
        }
        if (e.key === "p" || e.key === "P") {
          e.preventDefault();
          alert("Peringatan Keamanan: Pencetakan lembar ujian (Print) dinonaktifkan.");
          return;
        }
        if (e.key === "s" || e.key === "S") {
          e.preventDefault();
          alert("Peringatan Keamanan: Pengunduhan halaman kuis (Save/Download) dinonaktifkan.");
          return;
        }
        if (e.key === "u" || e.key === "U") {
          e.preventDefault();
          return;
        }
      }

      if (e.key === "F12") {
        e.preventDefault();
        return;
      }
    };

    const handleBlur = () => {
      setIsWindowBlurred(true);
    };

    const handleFocus = () => {
      setIsWindowBlurred(false);
    };

    const printBlockerStyle = document.createElement("style");
    printBlockerStyle.id = "quiz-print-blocker";
    printBlockerStyle.innerHTML = `
      @media print {
        body { display: none !important; }
        html { display: none !important; }
      }
    `;
    document.head.appendChild(printBlockerStyle);

    document.addEventListener("contextmenu", handleContextMenu);
    document.addEventListener("copy", handleClipboard);
    document.addEventListener("cut", handleClipboard);
    document.addEventListener("paste", handleClipboard);
    document.addEventListener("dragstart", handleDragStart);
    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("blur", handleBlur);
    window.addEventListener("focus", handleFocus);

    return () => {
      document.removeEventListener("contextmenu", handleContextMenu);
      document.removeEventListener("copy", handleClipboard);
      document.removeEventListener("cut", handleClipboard);
      document.removeEventListener("paste", handleClipboard);
      document.removeEventListener("dragstart", handleDragStart);
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("blur", handleBlur);
      window.removeEventListener("focus", handleFocus);
      
      const injectedStyle = document.getElementById("quiz-print-blocker");
      if (injectedStyle) {
        injectedStyle.remove();
      }
    };
  }, [isAuthenticated, resultsOpen, isPageLoading]);

  if (resumeError) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center gap-4 p-4 text-center font-sans">
        <div className="w-16 h-16 rounded-full bg-red-50 flex items-center justify-center text-red-500 mb-2">
          <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
        </div>
        <h2 className="text-base font-black text-slate-800 uppercase tracking-wider">Gagal Memuat Kuis</h2>
        <p className="text-xs font-semibold text-slate-500 max-w-sm leading-relaxed">
          Terjadi kesalahan saat memulihkan sesi ujian dari database.
        </p>
        <div className="flex gap-3 mt-2">
          <button
            onClick={() => refetchResume()}
            className="px-5 py-2.5 rounded-xl bg-[#F97316] hover:bg-[#EA580C] text-white font-extrabold text-xs uppercase tracking-wider shadow-sm transition-all cursor-pointer"
          >
            Coba Lagi
          </button>
          <Link
            href="/practice-test"
            className="px-5 py-2.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-600 font-extrabold text-xs uppercase tracking-wider transition-all cursor-pointer"
          >
            Kembali
          </Link>
        </div>
      </div>
    );
  }

  if (!isAuthenticated || isPageLoading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center font-sans">
        <div className="flex flex-col items-center gap-3">
          <svg className="animate-spin h-8 w-8 text-[#F97316]" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
          </svg>
          <span className="text-xs font-bold text-slate-500">Memuat sesi kuis...</span>
        </div>
      </div>
    );
  }

  if (questions.length === 0) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-4 text-center font-sans">
        <div className="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 mb-2">
          <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <h2 className="text-base font-black text-slate-800 uppercase tracking-wider">Tidak Ada Soal</h2>
        <p className="text-xs font-semibold text-slate-500 max-w-sm leading-relaxed">
          Tidak ditemukan soal untuk sesi kuis JLPT ini.
        </p>
        <Link
          href="/practice-test"
          className="px-5 py-2.5 mt-2 rounded-xl bg-[#F97316] text-white font-extrabold text-xs uppercase tracking-wider hover:bg-[#EA580C] cursor-pointer"
        >
          Kembali ke Menu
        </Link>
      </div>
    );
  }

  // Format Timer
  const formatTime = (seconds: number) => {
    const min = Math.floor(seconds / 60);
    const sec = seconds % 60;
    return `${min.toString().padStart(2, "0")}:${sec.toString().padStart(2, "0")}`;
  };

  // Option selection
  const handleSelectOption = (questionId: string, option: string) => {
    const q = questions.find(item => item.id === questionId);
    const isCorrect = q ? q.correctAnswer === option : false;

    setSelectedAnswers(prev => ({
      ...prev,
      [questionId]: option
    }));

    if (sessionId) {
      submitAnswerMutation.mutate({
        sessionId,
        questionId,
        chosenAnswer: option,
        isCorrect,
        isSkipped: false,
        totalTimeSpentSeconds: timeSpent,
      });
    }
  };

  // Active section data
  const activeSection = sections[currentStepIndex] || "Kosakata";
  const currentQuestions = questions.filter(q => q.section === activeSection);
  const answeredCount = currentQuestions.filter(q => !!selectedAnswers[q.id]).length;
  const progressPercent = currentQuestions.length > 0
    ? Math.round((answeredCount / currentQuestions.length) * 100)
    : 0;
  const sectionTitles: Record<string, string> = {
    Kosakata: "問題 １: 語彙 (Kosakata)",
    Huruf: "問題 ２: 文字 (Huruf)",
    "Tata bahasa": "問題 ３: 文法 (Tata Bahasa)",
    Tantangan: "チャレンジ (Tantangan)",
    "Pemahaman Mendengar": "聴解 (Pemahaman Mendengar)",
    "Pemahaman Membaca": "読解 (Pemahaman Membaca)",
  };
  const sectionTitle = sectionTitles[activeSection] || activeSection;
  const activeTutorQuestion = currentQuestions[0];
  const activeTutorQuestionNumber = activeTutorQuestion
    ? questions.findIndex((question) => question.id === activeTutorQuestion.id) + 1
    : undefined;

  // Confirm Submit click handler
  const handleSubmitStep = () => {
    setConfirmSubmitOpen(false);
    
    if (currentStepIndex < sections.length - 1) {
      setCurrentStepIndex(prev => prev + 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      handleFinalizeQuiz();
    }
  };

  const handleForceSubmit = () => {
    handleFinalizeQuiz();
  };

  const handleFinalizeQuiz = () => {
    if (isGuest) {
      setShowGuestModal(true);
      return;
    }
    if (sessionId) {
      completeSessionMutation.mutate({ sessionId });
    } else {
      setResultsOpen(true);
    }
  };

  return (
    <div className="min-h-screen bg-[#fffaf5] flex flex-col font-sans select-none text-[#1C1C1C] relative">
      <ContextualTutorLauncher
        pathname="/practice-test/quiz"
        context={activeTutorQuestion ? {
          pageType: "quiz",
          questionId: activeTutorQuestion.id,
          questionNumber: activeTutorQuestionNumber,
          level: activeTutorQuestion.level as "N5" | "N4" | "N3" | "N2" | "N1",
          material: activeTutorQuestion.section ?? activeTutorQuestion.course ?? "JLPT",
          lessonId: sessionId ?? "practice-test-quiz",
          question: activeTutorQuestion.text,
          userAnswer: selectedAnswers[activeTutorQuestion.id],
          correctAnswer: activeTutorQuestion.correctAnswer,
          explanation: activeTutorQuestion.explanation,
          answerStatus: selectedAnswers[activeTutorQuestion.id]
            ? selectedAnswers[activeTutorQuestion.id] === activeTutorQuestion.correctAnswer ? "correct" : "incorrect"
            : "unanswered",
        } : { pageType: "quiz", level: "N5", material: "JLPT", lessonId: sessionId ?? "practice-test-quiz" }}
      />
      {showResumeNotification && (
        <div className="fixed top-20 right-4 z-50 bg-[#111827] text-white rounded-2xl px-4 py-3 shadow-xl flex items-center gap-3 text-xs font-semibold animate-alert-in max-w-sm border border-slate-800">
          <div className="w-5 h-5 rounded-full bg-orange-500 flex items-center justify-center shrink-0 text-white">
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <div className="flex-grow text-left">
            <p className="font-black text-white">Sesi Ujian Dilanjutkan</p>
            <p className="text-[10px] text-slate-400 mt-0.5">
              Anda melanjutkan kuis {level} yang sebelumnya tertunda.
            </p>
          </div>
          <button 
            onClick={() => setShowResumeNotification(false)}
            className="text-slate-400 hover:text-white font-bold ml-1.5 cursor-pointer text-[10px]"
          >
            Tutup
          </button>
        </div>
      )}
      
      {/* ==================== 1. TOP HEADER (BREADCRUMBS & TIMER) ==================== */}
      <header className="sticky top-0 bg-white/95 backdrop-blur-md border-b border-orange-100/10 shadow-[0_4px_30px_rgba(127,64,15,0.02)] z-30 py-3 sm:py-3.5">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col gap-2.5 sm:gap-3">
          
          {/* Breadcrumbs */}
          <div className="hidden sm:flex items-center gap-1.5 text-[9px] font-bold text-slate-400">
            <Link href="/practice-test" className="hover:text-[#F97316] transition-colors">Halaman rumah</Link>
            <span>&gt;</span>
            <Link href="/practice-test" className="hover:text-[#F97316] transition-colors">Latihan Ujian</Link>
            <span>&gt;</span>
            <span className="text-slate-600">{level.split(" ")[1] || level}</span>
          </div>

          {/* Main Header Action Row */}
          <div className="flex items-center justify-between gap-3">
            
            {/* Left: Level and Subtest Title */}
            <div className="flex flex-col gap-0.5">
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 bg-[#F97316]/10 text-[#F97316] rounded-md text-[10px] font-black uppercase tracking-wider">
                  {level}
                </span>
                <span className="text-xs sm:text-sm font-black text-slate-800">
                  {activeSection}
                </span>
              </div>
              <span className="text-[10px] font-semibold text-slate-400">
                Bagian {currentStepIndex + 1} dari {sections.length} • Terjawab {answeredCount}/{currentQuestions.length}
              </span>
            </div>

            {/* Right: Timer Capsule & Submit CTA Button */}
            <div className="flex items-center gap-2 sm:gap-3 shrink-0">
              {/* Timer Capsule */}
              <div className="px-2.5 py-1.5 sm:px-3.5 sm:py-2 rounded-xl bg-orange-50 border border-orange-100 flex items-center gap-1.5 sm:gap-2 font-black text-xs sm:text-sm text-[#EA580C]">
                <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0 animate-pulse" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span>{formatTime(timeLeft)}</span>
              </div>

              {/* Submit / Next Button */}
              <button
                onClick={() => setConfirmSubmitOpen(true)}
                className="px-4 py-2 sm:px-5 sm:py-2.5 rounded-xl bg-[#F97316] hover:bg-[#EA580C] text-white font-extrabold text-[10px] sm:text-xs uppercase tracking-widest shadow-md shadow-orange-500/10 hover:scale-103 active:scale-98 transition-all flex items-center gap-1.5 cursor-pointer shrink-0"
              >
                <span>{currentStepIndex < sections.length - 1 ? "LANJUT" : "KIRIM"}</span>
                <svg className="w-3 h-3 sm:w-3.5 sm:h-3.5" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
                </svg>
              </button>
            </div>

          </div>

          {/* Stepper Visual Timeline */}
          <div className="flex items-center gap-2 py-1.5 border-t border-slate-100/50 justify-between sm:justify-start w-full overflow-x-auto no-scrollbar select-none">
            <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest mr-2 shrink-0">
              Tahapan:
            </span>
            <div className="flex items-center gap-1.5 sm:gap-2.5">
              {sections.map((sectionName, idx) => {
                const isActive = idx === currentStepIndex;
                const isCompleted = idx < currentStepIndex;
                
                let stepStyle = "border-slate-200 text-slate-400 bg-white";
                if (isActive) stepStyle = "border-[#F97316] text-[#F97316] bg-orange-50/50 shadow-xs shadow-orange-500/10";
                else if (isCompleted) stepStyle = "bg-[#F97316] border-[#F97316] text-white";

                return (
                  <React.Fragment key={sectionName}>
                    {idx > 0 && (
                      <div className={`w-3.5 sm:w-6 h-0.5 rounded-full shrink-0 ${idx <= currentStepIndex ? 'bg-[#F97316]' : 'bg-slate-200'}`} />
                    )}
                    <div className="flex items-center gap-1 sm:gap-2 shrink-0">
                      <span className={`w-5 h-5 sm:w-5.5 sm:h-5.5 rounded-full border flex items-center justify-center text-[9px] sm:text-[10px] font-black shrink-0 ${stepStyle}`}>
                        {isCompleted ? "✓" : idx + 1}
                      </span>
                      <span className={`text-[9px] sm:text-xs shrink-0 ${isActive ? "text-[#F97316] font-black" : isCompleted ? "text-slate-700" : "text-slate-400"} ${isActive ? "inline" : "hidden sm:inline"}`}>
                        {sectionName}
                      </span>
                    </div>
                  </React.Fragment>
                );
              })}
            </div>
          </div>

          {/* HUD Progress Bar */}
          <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden relative">
            <div 
              className="bg-gradient-to-r from-[#F97316] to-[#F59E0B] h-full rounded-full transition-all duration-500"
              style={{ width: `${Math.max(4, progressPercent)}%` }}
            />
          </div>

        </div>
      </header>

      {/* ==================== 2. TWO-COLUMN LAYOUT ==================== */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 w-full flex-grow flex flex-col md:flex-row gap-8 items-start relative z-10 pb-28">
        
        {/* Left Column Sidebar */}
        {isSidebarOpen && (
          <aside className="w-full md:w-64 bg-white border border-orange-100/20 rounded-[24px] p-5 shadow-[0_10px_30px_-10px_rgba(127,64,15,0.03)] shrink-0 md:sticky md:top-24 flex flex-col gap-5 self-start">
            <div className="flex items-center justify-between border-b border-orange-100/20 pb-3">
              <h4 className="text-[11px] font-black text-slate-800 uppercase tracking-widest">
                Peta Ujian
              </h4>
              <button 
                onClick={() => setIsSidebarOpen(false)}
                className="text-[10px] font-black text-slate-400 hover:text-slate-600 tracking-wider uppercase transition-colors hidden md:block cursor-pointer"
              >
                Sembunyikan
              </button>
            </div>

            {/* Render all sections selected by user */}
            <div className="flex flex-col gap-4">
              {sections.map((sectionName, idx) => {
                const isActive = idx === currentStepIndex;
                const isCompleted = idx < currentStepIndex;
                const isLocked = idx > currentStepIndex;
                
                const sectionQuestions = questions.filter(q => q.section === sectionName);
                const sectionAnswered = sectionQuestions.filter(q => !!selectedAnswers[q.id]).length;

                return (
                  <div 
                    key={sectionName} 
                    className={`p-3 rounded-xl border transition-all ${
                      isActive 
                        ? "border-orange-200 bg-orange-50/20 shadow-[0_8px_20px_-8px_rgba(249,115,22,0.08)]" 
                        : isCompleted 
                          ? "border-orange-100/10 bg-slate-50/35" 
                          : "border-orange-100/5 bg-slate-50/10 opacity-70"
                    }`}
                  >
                    {/* Section Title & Status Badge */}
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className={`text-[11px] font-black tracking-tight ${isActive ? "text-[#F97316]" : "text-slate-700"}`}>
                        {sectionName}
                      </span>
                      
                      {isActive && (
                        <span className="px-1.5 py-0.5 bg-[#F97316]/10 text-[#F97316] rounded text-[8px] font-black uppercase tracking-wider animate-pulse">
                          Aktif
                        </span>
                      )}
                      {isCompleted && (
                        <span className="px-1.5 py-0.5 bg-emerald-50 text-emerald-600 rounded text-[8px] font-black uppercase tracking-wider flex items-center gap-0.5">
                          Selesai ✓
                        </span>
                      )}
                      {isLocked && (
                        <span className="px-1.5 py-0.5 bg-slate-100 text-slate-400 rounded text-[8px] font-black uppercase tracking-wider flex items-center gap-0.5">
                          Terkunci 🔒
                        </span>
                      )}
                    </div>

                    {/* Section stats / descriptions */}
                    <div className="text-[10px] font-bold text-slate-400 flex items-center justify-between">
                      <span>Progress:</span>
                      <span className={isActive ? "text-[#F97316] font-black" : "text-slate-600"}>
                        {sectionAnswered} / {sectionQuestions.length} Soal
                      </span>
                    </div>

                    {/* Render question numbers grid ONLY for active section */}
                    {isActive && (
                      <div className="mt-3.5 pt-3 border-t border-orange-100/15">
                        <div className="grid grid-cols-5 gap-1.5">
                          {sectionQuestions.map((q, qIdx) => {
                            const isAnswered = !!selectedAnswers[q.id];
                            return (
                              <a
                                key={q.id}
                                href={`#q-${q.id}`}
                                className={`w-8.5 h-8.5 rounded-lg flex items-center justify-center text-[11px] font-black transition-all hover:scale-105 active:scale-90 ${
                                  isAnswered
                                    ? "bg-[#F97316] text-white shadow-sm border border-[#F97316]"
                                    : "bg-slate-50 border border-orange-100/20 text-slate-500 hover:bg-orange-50"
                                }`}
                              >
                                {qIdx + 1}
                              </a>
                            );
                          })}
                        </div>
                      </div>
                    )}
                    
                    {/* Small locked helper text */}
                    {isLocked && (
                      <p className="text-[8px] text-slate-400 mt-1 font-semibold leading-relaxed">
                        Terbuka setelah menyelesaikan bagian sebelumnya
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </aside>
        )}

        {/* Right Column (Question Sheet area) */}
        <section className="flex-grow flex flex-col gap-8 w-full">
          {/* Drawer trigger button if sidebar is hidden */}
          {!isSidebarOpen && (
            <button
              onClick={() => setIsSidebarOpen(true)}
              className="px-4 py-2.5 rounded-xl bg-white border border-slate-100 text-xs font-black text-slate-700 hover:bg-slate-50 transition-all flex items-center gap-2 shadow-xs cursor-pointer max-w-max"
            >
              <svg className="w-4 h-4 text-[#F97316]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
              <span>Tampilkan Daftar Soal</span>
            </button>
          )}

          {/* Section Japanese Title Card */}
          <div className="bg-white rounded-2xl p-5 border border-orange-100/20 shadow-[0_10px_30px_rgba(127,64,15,0.03)] flex flex-col gap-3">
            <h2 className="text-xl font-black text-slate-800 tracking-tight text-left">
              {sectionTitle}
            </h2>
            <p className="text-xs font-semibold text-slate-600 leading-relaxed text-balance text-left">
              ( ) に なに を いれますか。１・２・３・４から いちばん いい ものaを ひとつ えらんでください。
            </p>
          </div>

          {/* List of active step Question Cards */}
          <div className="flex flex-col gap-6 w-full">
            {currentQuestions.map((q, idx) => (
              <div
                key={q.id}
                id={`q-${q.id}`}
                className="bg-white rounded-[32px] p-6 md:p-8 border border-orange-100/15 shadow-[0_12px_40px_-12px_rgba(127,64,15,0.03)] flex flex-col gap-5 scroll-mt-28 transition-all duration-300 hover:shadow-[0_15px_45px_-8px_rgba(127,64,15,0.06)] relative overflow-hidden group/card text-left"
              >
                {/* Watermark */}
                <div className="absolute inset-0 pointer-events-none opacity-[0.02] overflow-hidden select-none z-0 flex flex-wrap gap-8 items-center justify-center rotate-[-15deg] scale-110">
                  {Array.from({ length: 16 }).map((_, i) => (
                    <span key={i} className="text-[9px] font-black tracking-widest uppercase shrink-0">
                      {userEmail} • DILARANG MENYALIN
                    </span>
                  ))}
                </div>

                {/* Question text & index header */}
                <div className="flex items-start gap-4 relative z-10 justify-between">
                  <div className="flex items-start gap-4 flex-grow">
                    <span className="w-7 h-7 rounded-lg bg-slate-50 border border-orange-100/20 flex items-center justify-center font-black text-slate-600 shrink-0 text-sm">
                      {idx + 1}
                    </span>
                    <p className="text-base sm:text-lg font-bold text-slate-800 leading-relaxed text-balance select-none flex-grow text-left">
                      {q.text}
                    </p>
                  </div>
                  {!isGuest && <div className="flex flex-wrap items-center gap-2"><BookmarkButton questionId={q.id} />{sessionId && selectedAnswers[q.id] ? <AskAiQuestionButton attemptType="jlpt_practice" attemptId={sessionId} questionId={q.id} module="jlpt_practice" tutorContext={{ pageType: "quiz", questionNumber: idx + 1, level: q.level as "N5" | "N4" | "N3" | "N2" | "N1", material: q.course ?? q.section ?? "JLPT", lessonId: sessionId, question: q.text, userAnswer: selectedAnswers[q.id], correctAnswer: q.correctAnswer, explanation: q.explanation, answerStatus: selectedAnswers[q.id] === q.correctAnswer ? "correct" : "incorrect" }} /> : null}</div>}
                </div>

                {(q.audioUrl || (q.imageUrls && q.imageUrls.length > 0)) && (
                  <div className="relative z-10 flex flex-col gap-4 rounded-2xl border border-orange-100/15 bg-slate-50/60 p-4">
                    {q.imageUrls && q.imageUrls.length > 0 && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {q.imageUrls.map((imageUrl) => (
                          <img
                            key={imageUrl}
                            src={imageUrl}
                            alt=""
                            className="w-full max-h-80 rounded-xl object-contain bg-white border border-orange-100/15"
                            draggable={false}
                          />
                        ))}
                      </div>
                    )}
                    {q.audioUrl && (
                      <audio
                        controls
                        preload="metadata"
                        src={q.audioUrl}
                        className="w-full"
                      />
                    )}
                  </div>
                )}

                {/* 4 Options */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 relative z-10">
                  {q.options.map((opt, optIdx) => {
                    const isSelected = selectedAnswers[q.id] === opt;
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => handleSelectOption(q.id, opt)}
                        className={`px-5 py-3.5 rounded-2xl flex items-center gap-3.5 text-xs sm:text-sm font-semibold text-slate-750 text-left border cursor-pointer select-none transition-all duration-300 active:scale-[0.98] ${
                          isSelected
                            ? "border border-[#F97316]/50 bg-[#F97316]/5 font-extrabold text-slate-850 shadow-[0_8px_20px_-8px_rgba(249,115,22,0.1)]"
                            : "border-orange-100/10 bg-slate-50/50 hover:bg-orange-50/20 hover:border-orange-100/30"
                        }`}
                      >
                        {/* Option Badge */}
                        <div className={`w-6 h-6 rounded-full border flex items-center justify-center shrink-0 transition-all font-black text-[10px] ${
                          isSelected 
                            ? "border-[#F97316] bg-[#F97316] text-white shadow-xs" 
                            : "border-orange-100/30 bg-white text-slate-400"
                        }`}>
                          {optIdx + 1}
                        </div>
                        <span>{opt}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          {/* Sticky Bottom Glassmorphic HUD Bar */}
          <div className="fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-md border-t border-orange-100/20 shadow-[0_-8px_30px_rgba(127,64,15,0.03)] z-40">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-4">
              
              <div className="flex flex-col gap-0.5 text-center sm:text-left">
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                  Progress Pengisian
                </span>
                <div className="flex items-center gap-2 justify-center sm:justify-start">
                  <span className="text-xs font-black text-slate-800">
                    {activeSection}: {answeredCount} dari {currentQuestions.length} Terjawab
                  </span>
                  <span className="text-[10px] px-1.5 py-0.5 bg-orange-50/60 text-[#F97316] rounded-md font-bold">
                    {progressPercent}%
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-end">
                {currentStepIndex > 0 ? (
                  <button
                    type="button"
                    onClick={() => {
                      setCurrentStepIndex(prev => prev - 1);
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                    className="px-5 py-2.5 rounded-xl border border-orange-100/30 bg-white hover:bg-slate-50/50 text-slate-600 font-extrabold text-xs uppercase tracking-widest flex items-center gap-2 cursor-pointer transition-all active:scale-[0.98]"
                  >
                    <span>← Kembali</span>
                  </button>
                ) : (
                  <div />
                )}

                <button
                  type="button"
                  onClick={() => setConfirmSubmitOpen(true)}
                  className="px-6 py-3 rounded-xl bg-[#F97316] hover:bg-[#EA580C] text-white font-extrabold text-xs uppercase tracking-wider shadow-lg shadow-orange-500/15 flex items-center gap-2 cursor-pointer transition-all active:scale-98"
                >
                  <span>
                    {currentStepIndex < sections.length - 1 
                      ? `Lanjut ke ${sections[currentStepIndex + 1]} →` 
                      : "Kumpulkan Ujian ✓"}
                  </span>
                </button>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* ==================== 3. CONFIRM SUBMIT MODAL ==================== */}
      {confirmSubmitOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div 
            onClick={() => setConfirmSubmitOpen(false)} 
            className="absolute inset-0 bg-[#111827]/60 backdrop-blur-xs transition-all duration-300 animate-fadeIn" 
          />
          <div className="bg-white rounded-[32px] w-full max-w-sm p-6 sm:p-8 shadow-[0_20px_60px_rgba(127,64,15,0.1)] border border-orange-100/20 relative z-10 animate-scaleUp flex flex-col gap-5 text-center items-center">
            
            <div className="w-12 h-12 rounded-full bg-[#F97316]/10 text-[#F97316] flex items-center justify-center animate-bounce">
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>
            
            <div className="flex flex-col gap-1.5">
              <h3 className="text-base font-black text-slate-800 tracking-tight">
                {currentStepIndex < sections.length - 1 ? "Kumpulkan & Lanjut?" : "Kumpulkan Semua Jawaban?"}
              </h3>
              <p className="text-xs text-slate-400 font-semibold leading-relaxed">
                {currentStepIndex < sections.length - 1 ? (
                  <>
                    Anda telah mengisi <strong className="text-slate-800">{answeredCount}/{currentQuestions.length}</strong> pertanyaan pada bagian <strong>{activeSection}</strong>. Apakah Anda ingin melanjutkan ke bagian berikutnya: <strong>{sections[currentStepIndex + 1]}</strong>?
                  </>
                ) : (
                  <>
                    Anda telah menyelesaikan bagian terakhir kuis. Apakah Anda yakin ingin mengumpulkan seluruh lembar jawaban Anda dan memproses hasil simulasi ujian?
                  </>
                )}
              </p>
            </div>

            <div className="flex items-center gap-3.5 w-full mt-2">
              <button
                onClick={() => setConfirmSubmitOpen(false)}
                className="w-1/2 py-2.5 rounded-xl bg-slate-50 hover:bg-slate-100 text-slate-500 font-extrabold text-xs uppercase tracking-wider transition-colors cursor-pointer"
              >
                Batal
              </button>
              <button
                onClick={handleSubmitStep}
                className="w-1/2 py-2.5 rounded-xl bg-[#F97316] hover:bg-[#EA580C] text-white font-extrabold text-xs uppercase tracking-wider shadow-sm transition-colors cursor-pointer"
              >
                {currentStepIndex < sections.length - 1 ? "Lanjut" : "Kumpulkan"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ==================== 4. SUMMARY RESULTS OVERLAY ==================== */}
      {resultsOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-[#111827]/75 backdrop-blur-xs transition-all duration-300 animate-fadeIn" />
          
          <div className="bg-white rounded-[32px] w-full max-w-2xl max-h-[85vh] overflow-y-auto shadow-[0_20px_60px_rgba(127,64,15,0.1)] border border-orange-100/20 relative z-10 animate-scaleUp flex flex-col">
            
            <div className="sticky top-0 bg-white/95 backdrop-blur-xs px-6 py-5 border-b border-orange-100/20 flex items-center justify-between z-10">
              <h3 className="text-base sm:text-lg font-black text-slate-800 tracking-tight">
                Hasil Evaluasi Ujian Kuis
              </h3>
              <button
                onClick={() => router.push("/practice-test")}
                className="px-3.5 py-1.5 rounded-xl bg-slate-50 hover:bg-slate-100 text-slate-500 font-extrabold text-[10px] uppercase tracking-wider transition-colors cursor-pointer"
              >
                Kembali ke Dasbor
              </button>
            </div>

            <div className="p-6 sm:p-8 space-y-8 flex-grow">
              
              {/* Score Display Card */}
              {(() => {
                const totalCorrect = questions.filter(q => selectedAnswers[q.id] === q.correctAnswer).length;
                const scorePercent = questions.length > 0
                  ? Math.round((totalCorrect / questions.length) * 100)
                  : 0;
                const isPassed = scorePercent >= 60;

                return (
                  <div className="p-6 bg-slate-50/50 rounded-2xl border border-orange-100/20 flex flex-col sm:flex-row items-center justify-around gap-6 text-center sm:text-left">
                    <div className="relative w-28 h-28 flex flex-col items-center justify-center rounded-full border-8 border-slate-200 bg-white">
                      <span className="text-2xl font-black text-[#F97316]">{scorePercent}%</span>
                      <span className="text-[8px] font-extrabold text-slate-400 uppercase tracking-widest mt-0.5">Akurasi</span>
                    </div>
                    
                    <div className="flex flex-col gap-2">
                      <div className="flex items-center justify-center sm:justify-start gap-2">
                        <h4 className="text-base font-black text-slate-800">{level}</h4>
                        <span className={`px-2 py-0.5 rounded text-[8px] font-black uppercase tracking-widest ${
                          isPassed ? "bg-emerald-50 text-emerald-600" : "bg-rose-50 text-rose-600"
                        }`}>
                          {isPassed ? "LULUS" : "TIDAK LULUS"}
                        </span>
                      </div>
                      <p className="text-xs text-slate-400 font-semibold leading-relaxed max-w-sm">
                        Selamat! Anda telah menyelesaikan sesi latihan JLPT. Hasil perekaman sistem menunjukkan Anda berhasil menjawab benar sebanyak <strong className="text-slate-700">{totalCorrect}</strong> dari <strong className="text-slate-700">{questions.length}</strong> total pertanyaan ujian.
                      </p>
                    </div>
                  </div>
                );
              })()}

              {/* Questions Breakdown List */}
              <div className="space-y-6">
                <h4 className="text-xs font-black text-slate-700 uppercase tracking-widest border-b border-orange-100/20 pb-2">
                  Detail Jawaban & Pembahasan
                </h4>

                {sections.map((sectionName) => {
                  const sectionQuestions = questions.filter(q => q.section === sectionName);
                  return (
                    <div key={sectionName} className="space-y-4">
                      <h5 className="text-xs font-black text-[#F97316] uppercase tracking-wider px-2.5 py-1 bg-orange-50 rounded-lg inline-block">
                        Bagian: {sectionName}
                      </h5>
                      
                      <div className="space-y-4.5">
                        {sectionQuestions.map((q, idx) => {
                          const isCorrect = selectedAnswers[q.id] === q.correctAnswer;
                          return (
                            <div 
                              key={q.id}
                              className={`p-4.5 rounded-xl border flex flex-col gap-3 transition-colors ${
                                isCorrect 
                                  ? "bg-emerald-50/15 border-emerald-200/40" 
                                  : "bg-red-50/15 border-red-200/40"
                              }`}
                            >
                              <div className="flex items-start gap-2.5">
                                <span className={`w-5 h-5 rounded flex items-center justify-center text-[10px] font-black shrink-0 ${
                                  isCorrect 
                                    ? "bg-emerald-500 text-white" 
                                    : "bg-red-500 text-white"
                                }`}>
                                  {idx + 1}
                                </span>
                                <span className="text-xs font-bold text-slate-800 leading-relaxed text-balance text-left">{q.text}</span>
                              </div>

                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px] font-bold text-left">
                                <div className="flex items-center gap-1.5">
                                  <span className="text-slate-400">Jawaban Anda:</span>
                                  <span className={isCorrect ? "text-emerald-600 font-black" : "text-red-500 font-black"}>
                                    {selectedAnswers[q.id] || "(Belum dijawab)"}
                                  </span>
                                </div>
                                {!isCorrect && (
                                  <div className="flex items-center gap-1.5">
                                    <span className="text-slate-400">Jawaban Benar:</span>
                                    <span className="text-emerald-600 font-black">{q.correctAnswer}</span>
                                  </div>
                                )}
                              </div>

                              <div className="text-[10px] font-semibold text-slate-500 bg-white/60 p-2.5 rounded-lg border border-orange-100/25 leading-relaxed text-balance text-left">
                                <strong className="text-slate-700 font-black block mb-0.5">Pembahasan:</strong>
                                <div className="tiptap-preview" dangerouslySetInnerHTML={{ __html: q.explanation }} />
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="sticky bottom-0 bg-slate-50 border-t border-orange-100/20 px-6 py-4.5 flex justify-end gap-3.5 z-10">
              <button
                onClick={() => {
                  setSelectedAnswers({});
                  setCurrentStepIndex(0);
                  setTimeSpent(0);
                  const totalLimit = sections.length * 1200;
                  setTimeLeft(totalLimit);
                  setIsTimeUp(false);
                  setResultsOpen(false);
                }}
                className="px-5 py-2.5 rounded-xl border border-slate-200/80 bg-white hover:bg-slate-50 text-slate-600 font-extrabold text-xs uppercase tracking-widest transition-colors cursor-pointer"
              >
                Ulangi Latihan
              </button>
              <button
                onClick={() => router.push("/practice-test")}
                className="px-6 py-2.5 rounded-xl bg-[#F97316] hover:bg-[#EA580C] text-white font-extrabold text-xs uppercase tracking-widest shadow-sm transition-colors cursor-pointer"
              >
                Kembali ke Dasbor
              </button>
            </div>
          </div>
        </div>
      )}

      <GuestLimitModal isOpen={showGuestModal} onClose={() => setShowGuestModal(false)} featureName="5 soal percobaan" />

      {/* ==================== 5. SECURITY BLUR OVERLAY ==================== */}
      {!isGuest && isWindowBlurred && (
        <div 
          onClick={() => setIsWindowBlurred(false)}
          className="fixed inset-0 z-[100] bg-[#111827]/85 backdrop-blur-md flex flex-col items-center justify-center p-6 text-center select-none text-white cursor-pointer animate-fadeIn"
        >
          <div className="w-16 h-16 rounded-full bg-orange-500/20 text-[#F97316] flex items-center justify-center mb-4 animate-pulse">
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
          </div>
          <h3 className="text-lg font-black tracking-tight">Ujian Ditangguhkan Sementara</h3>
          <p className="text-xs text-slate-400 font-semibold max-w-sm mt-2 leading-relaxed text-balance">
            Layar dikunci untuk mencegah kecurangan dan melindungi hak cipta soal kuis. Klik di mana saja pada layar ini untuk melanjutkan ujian kembali.
          </p>
        </div>
      )}
    </div>
  );
}
