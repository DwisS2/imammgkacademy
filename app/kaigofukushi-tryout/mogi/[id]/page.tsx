"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import { trpc } from "@/lib/trpc/client";
import { addKaigoFuriganaAsync, KAIGO_FURIGANA_STORAGE_KEY } from "@/lib/kaigofukushi/helpers";

type Phase = "quiz" | "results";

export default function MogiExamPage() {
  const params = useParams();
  const id = params.id as string;
  const router = useRouter();
  const { data: session, status } = useSession();

  // ── State ──────────────────────────────────────────────────────────────────
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [phase, setPhase] = useState<Phase>("quiz");
  const [currentIdx, setCurrentIdx] = useState(0);
  const [expandedSection, setExpandedSection] = useState<string | null>(null);
  const [showSubmitConfirm, setShowSubmitConfirm] = useState(false);
  const [showNavPanel, setShowNavPanel] = useState(false);
  const [showRetryConfirm, setShowRetryConfirm] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [serverScore, setServerScore] = useState<{ correct: number } | null>(null);
  const [highlightedQuestion, setHighlightedQuestion] = useState<number | null>(null);
  const [furiganaEnabled, setFuriganaEnabled] = useState(true);
  const [furiganaHtml, setFuriganaHtml] = useState<Record<string, string>>({});
  const hasInited = useRef(false);
  const saveAnswerTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const highlightTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // ── tRPC queries ───────────────────────────────────────────────────────────
  const { data: examData, isLoading: examLoading } = trpc.mogi.getExamDetail.useQuery(
    { examId: id },
    { enabled: !!sessionId, retry: 1 }
  );
  // Quiz phase: no answer field (prevents cheating via network tab)
  const { data: questions = [], isLoading: questionsLoading } = trpc.mogi.getQuestions.useQuery(
    { examId: id },
    { enabled: !!sessionId, retry: 1 }
  );
  // Results phase: includes answer field, gated server-side (session must be completed)
  const { data: questionsWithAnswers = [], isLoading: resultsQuestionsLoading } = trpc.mogi.getQuestionsWithAnswers.useQuery(
    { examId: id, sessionId: sessionId! },
    { enabled: phase === "results" && !!sessionId, retry: 1 }
  );

  // ── Mutations ──────────────────────────────────────────────────────────────
  const startSession = trpc.mogi.startSession.useMutation();
  const saveAnswer = trpc.mogi.saveAnswer.useMutation();
  const submitSession = trpc.mogi.submitSession.useMutation();

  // ── Auth check ─────────────────────────────────────────────────────────────
  useEffect(() => {
    if (status === "loading") return;
    // NextAuth session is the source of truth; localStorage may be absent
    // after the legacy session flag is cleared.
    if (!session) { router.push("/login"); return; }
    const role = (session.user as { role?: string })?.role;
    const allowedMenus = (session.user as { allowedMenus?: string[] })?.allowedMenus || [];
    const accessExpirationDate = (session.user as { accessExpirationDate?: string })?.accessExpirationDate;
    const isExpired = accessExpirationDate ? new Date() > new Date(accessExpirationDate) : false;
    if (role !== "admin" && (isExpired || !allowedMenus.includes("kaigofukushi-mogi"))) {
      router.push(isExpired ? "/access-denied?expired=true" : "/access-denied"); return;
    }
    const savedFurigana = localStorage.getItem(KAIGO_FURIGANA_STORAGE_KEY);
    setFuriganaEnabled(savedFurigana !== "false");
    setIsAuthenticated(true);
  }, [router, session, status]);

  // ── Single-shot init after auth ────────────────────────────────────────────
  useEffect(() => {
    if (!isAuthenticated || hasInited.current) return;
    hasInited.current = true;
    startSession.mutate({ examId: id, forceNew: false });
  }, [isAuthenticated, id]);

  // ── Hydrate from startSession response ─────────────────────────────────────
  useEffect(() => {
    if (!startSession.isSuccess || !startSession.data) return;
    const { sessionId: sid, status: sessionStatus, lastQuestionIndex, answers: savedAnswers } = startSession.data;
    setSessionId(sid);
    const ans: Record<number, number> = {};
    savedAnswers.forEach((a) => { if (a.selectedOption !== null) ans[a.questionNumber] = a.selectedOption; });
    setAnswers(ans);
    if (sessionStatus === "completed") { setPhase("results"); } else { setCurrentIdx(lastQuestionIndex); }
  }, [startSession.isSuccess, startSession.data]);

  useEffect(() => {
    if (startSession.isError) router.push("/kaigofukushi-tryout/mogi");
  }, [startSession.isError, router]);

  // ── Derived data ───────────────────────────────────────────────────────────
  const sections = examData?.sections ?? [];
  const exam = examData?.exam;

  const sectionMap = useMemo(() => {
    const map: Record<string, typeof sections[number]> = {};
    sections.forEach((s) => { map[s.id] = s; });
    return map;
  }, [sections]);

  const questionIdMap = useMemo(() => {
    const map: Record<number, string> = {};
    questions.forEach((q) => { map[q.number] = q.id; });
    return map;
  }, [questions]);

  // O(1) index lookup — replaces O(n) questions.indexOf() in navigator
  const questionIndexMap = useMemo(() => {
    const map: Record<number, number> = {};
    questions.forEach((q, idx) => { map[q.number] = idx; });
    return map;
  }, [questions]);

  const totalQ = questions.length;
  const currentQ = questions[currentIdx];
  const answeredCount = Object.keys(answers).length;
  const userAnswer = answers[currentQ?.number];
  const currentSection = currentQ ? sectionMap[currentQ.sectionId] : null;
  const progressPct = totalQ > 0 ? ((currentIdx + 1) / totalQ) * 100 : 0;
  const isLastQ = currentIdx === totalQ - 1;

  // clientCorrect uses server-verified isCorrect from savedAnswers — no q.answer needed
  const clientCorrect = useMemo(
    () => startSession.data?.answers.filter((a) => a.isCorrect).length ?? 0,
    [startSession.data]
  );
  const totalCorrect = serverScore?.correct ?? clientCorrect;
  const totalAnswered = answeredCount;
  const totalSkipped = totalQ - totalAnswered;
  const passingScore = exam?.passingScore ?? 75;
  const passed = totalCorrect >= passingScore;
  const scorePercent = totalQ > 0 ? Math.round((totalCorrect / totalQ) * 100) : 0;

  // sectionResults uses questionsWithAnswers (answer field required for accuracy)
  const sectionResults = useMemo(() => {
    return sections.map((sec) => {
      const qs = questionsWithAnswers.filter((q) => q.sectionId === sec.id);
      const answeredQs = qs.filter((q) => answers[q.number] !== undefined);
      const correct = qs.filter((q) => answers[q.number] === q.answer);
      return { ...sec, total: qs.length, answered: answeredQs.length, correct: correct.length, wrong: answeredQs.length - correct.length, skipped: qs.length - answeredQs.length };
    });
  }, [sections, questionsWithAnswers, answers]);

  // ── Handlers ───────────────────────────────────────────────────────────────
  const selectAnswer = (optionNo: number) => {
    if (phase !== "quiz" || !sessionId || !currentQ) return;
    const qId = questionIdMap[currentQ.number];
    if (!qId) return;
    setAnswers((prev) => ({ ...prev, [currentQ.number]: optionNo }));
    if (saveAnswerTimer.current) clearTimeout(saveAnswerTimer.current);
    saveAnswer.reset(); // clear previous error state before new save
    const capturedSessionId = sessionId;
    const capturedQId = qId;
    const capturedNumber = currentQ.number;
    const capturedIdx = currentIdx;
    saveAnswerTimer.current = setTimeout(() => {
      saveAnswer.mutate({ sessionId: capturedSessionId, questionId: capturedQId, questionNumber: capturedNumber, selectedOption: optionNo, currentIndex: capturedIdx });
    }, 300);
  };

  const goTo = (idx: number) => {
    if (idx >= 0 && idx < totalQ) { setCurrentIdx(idx); setShowNavPanel(false); }
  };

  const handleSubmit = () => {
    if (!sessionId || saveAnswer.isPending) return;
    if (saveAnswerTimer.current) clearTimeout(saveAnswerTimer.current);
    setSubmitError(null);
    submitSession.mutate(
      { sessionId },
      {
        onSuccess: (data) => {
          if ("correct" in data) setServerScore({ correct: data.correct });
          setPhase("results");
          setShowSubmitConfirm(false);
        },
        onError: (err) => {
          setSubmitError(err.message ?? "Gagal menyimpan hasil. Coba lagi.");
        },
      }
    );
  };

  const handleConfirmRetry = () => {
    if (saveAnswerTimer.current) clearTimeout(saveAnswerTimer.current);
    if (highlightTimer.current) clearTimeout(highlightTimer.current);
    startSession.reset();
    setAnswers({});
    setCurrentIdx(0);
    setPhase("quiz");
    setExpandedSection(null);
    setSessionId(null);
    setServerScore(null);
    setHighlightedQuestion(null);
    setSubmitError(null);
    setShowRetryConfirm(false);
    startSession.mutate({ examId: id, forceNew: true });
  };

  // Expand section → scroll to question → auto-clear highlight after 2s
  const jumpToQuestion = (questionNumber: number, sectionId: string) => {
    setExpandedSection(sectionId);
    setHighlightedQuestion(questionNumber);
    if (highlightTimer.current) clearTimeout(highlightTimer.current);
    setTimeout(() => {
      document.getElementById(`question-${questionNumber}`)?.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 80);
    highlightTimer.current = setTimeout(() => setHighlightedQuestion(null), 2000);
  };

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  const toggleFurigana = () => {
    setFuriganaEnabled((prev) => {
      const next = !prev;
      localStorage.setItem(KAIGO_FURIGANA_STORAGE_KEY, String(next));
      return next;
    });
  };

  // Process furigana for the current quiz question
  useEffect(() => {
    if (!furiganaEnabled || !currentQ || phase !== "quiz") return;
    let canceled = false;
    const opts = currentQ.options as Array<{ no: number; text_ja: string }>;
    const texts: [string, string][] = [
      [`${currentQ.number}:question`, currentQ.questionJa],
      ...opts.map((opt) => [`${currentQ.number}:opt:${opt.no}`, opt.text_ja] as [string, string]),
    ];
    if (currentQ.caseStudy) texts.push([`${currentQ.number}:case`, currentQ.caseStudy]);
    const unprocessed = texts.filter(([key]) => !furiganaHtml[key]);
    if (unprocessed.length === 0) return;
    Promise.all(unprocessed.map(async ([key, text]) => [key, await addKaigoFuriganaAsync(text)] as [string, string])).then((entries) => {
      if (canceled) return;
      setFuriganaHtml((prev) => ({ ...prev, ...Object.fromEntries(entries) }));
    });
    return () => { canceled = true; };
  }, [currentQ, furiganaEnabled, phase]);

  // Process furigana for results view when a section is expanded
  useEffect(() => {
    if (!furiganaEnabled || !expandedSection || phase !== "results" || questionsWithAnswers.length === 0) return;
    let canceled = false;
    const secQs = questionsWithAnswers.filter((q) => q.sectionId === expandedSection);
    const texts: [string, string][] = [];
    secQs.forEach((q) => {
      texts.push([`${q.number}:question`, q.questionJa]);
      if (q.caseStudy) texts.push([`${q.number}:case`, q.caseStudy]);
      const opts = q.options as Array<{ no: number; text_ja: string }>;
      opts.forEach((opt) => texts.push([`${q.number}:opt:${opt.no}`, opt.text_ja]));
    });
    const unprocessed = texts.filter(([key]) => !furiganaHtml[key]);
    if (unprocessed.length === 0) return;
    Promise.all(unprocessed.map(async ([key, text]) => [key, await addKaigoFuriganaAsync(text)] as [string, string])).then((entries) => {
      if (canceled) return;
      setFuriganaHtml((prev) => ({ ...prev, ...Object.fromEntries(entries) }));
    });
    return () => { canceled = true; };
  }, [expandedSection, furiganaEnabled, questionsWithAnswers, phase]);

  // ── Loading / error states ─────────────────────────────────────────────────
  if (!isAuthenticated || !sessionId || examLoading || questionsLoading) {
    const msg = !isAuthenticated
      ? "Memeriksa autentikasi..."
      : !sessionId
      ? startSession.isPending ? "Memulai sesi..." : "Menghubungi server..."
      : "Memuat soal...";
    return (
      <div className="min-h-screen bg-[#0c1827] flex items-center justify-center">
        <span className="text-xs font-black uppercase tracking-widest text-[#F97316] animate-pulse">{msg}</span>
      </div>
    );
  }

  if (!exam || questions.length === 0) {
    return (
      <div className="min-h-screen bg-[#0c1827] flex flex-col items-center justify-center gap-3">
        <p className="text-sm font-black text-white/60">Ujian tidak ditemukan.</p>
        <Link href="/kaigofukushi-tryout/mogi" className="text-[11px] font-black uppercase tracking-wider text-[#F97316] hover:underline">
          Kembali ke Katalog
        </Link>
      </div>
    );
  }

  // ════════════════════════════════════════════════════════════════════════════
  // RESULTS VIEW
  // ════════════════════════════════════════════════════════════════════════════
  if (phase === "results") {
    return (
      <div className="min-h-screen bg-[#fffaf5]">
        <Navbar />

        <main className="mx-auto max-w-3xl px-4 sm:px-6 pt-[72px] pb-16">

          {/* ── Score Hero ── */}
          <section className="mt-5 rounded-2xl sm:rounded-3xl overflow-hidden bg-[#0c1827] p-5 sm:p-8">
            <div className="flex items-center justify-between mb-4">
              <p className="text-[10px] font-black uppercase tracking-[0.2em] text-orange-300">
                Hasil 模擬試験 · {exam.round}
              </p>
              <button onClick={toggleFurigana}
                className={`flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-[9px] font-black uppercase tracking-wider transition-all cursor-pointer ${
                  furiganaEnabled
                    ? "border-orange-400/50 bg-[#F97316]/15 text-orange-300"
                    : "border-white/10 bg-white/5 text-white/40 hover:bg-white/10"
                }`}>
                <span>ふ</span>
                <span>Furigana {furiganaEnabled ? "ON" : "OFF"}</span>
              </button>
            </div>
            <div className="flex items-center justify-between gap-4">
              <div>
                <div className="flex items-end gap-2">
                  <span className="text-[4rem] sm:text-[5rem] font-black text-white leading-none">{totalCorrect}</span>
                  <span className="text-2xl font-black text-white/30 mb-2">/{totalQ}</span>
                </div>
                <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-black uppercase tracking-wider ${
                  passed ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30" : "bg-red-500/20 text-red-300 border border-red-500/30"
                }`}>
                  <span className={`h-1.5 w-1.5 rounded-full ${passed ? "bg-emerald-400" : "bg-red-400"}`} />
                  {passed ? "LULUS" : "BELUM LULUS"}
                </span>
              </div>
              <div className="relative flex h-24 w-24 sm:h-28 sm:w-28 shrink-0 items-center justify-center">
                <svg className="absolute inset-0 -rotate-90 w-full h-full" viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r="44" fill="none" stroke="rgba(255,255,255,0.07)" strokeWidth="9" />
                  <circle cx="50" cy="50" r="44" fill="none"
                    stroke={passed ? "#10b981" : "#ef4444"} strokeWidth="9" strokeLinecap="round"
                    strokeDasharray={`${2 * Math.PI * 44}`}
                    strokeDashoffset={`${2 * Math.PI * 44 * (1 - scorePercent / 100)}`}
                  />
                </svg>
                <span className="text-xl font-black text-white">{scorePercent}%</span>
              </div>
            </div>

            <div className="mt-5 grid grid-cols-3 gap-2">
              {[
                { label: "Benar", value: totalCorrect, color: "text-emerald-400" },
                { label: "Salah", value: totalAnswered - totalCorrect, color: "text-red-400" },
                { label: "Skip", value: totalSkipped, color: "text-white/40" },
              ].map((s) => (
                <div key={s.label} className="rounded-xl bg-white/5 px-3 py-2.5 text-center">
                  <span className="block text-[9px] font-black uppercase tracking-widest text-white/50">{s.label}</span>
                  <span className={`mt-0.5 block text-xl font-black ${s.color}`}>{s.value}</span>
                </div>
              ))}
            </div>

            <div className="mt-4">
              <div className="flex justify-between text-[9px] font-black text-white/30 mb-1">
                <span>0</span><span>Lulus ≥ {passingScore}</span><span>{totalQ}</span>
              </div>
              <div className="relative h-2.5 w-full rounded-full bg-white/10 overflow-hidden">
                <div className={`h-full rounded-full transition-all duration-700 ${passed ? "bg-emerald-500" : "bg-red-500"}`}
                  style={{ width: `${(totalCorrect / totalQ) * 100}%` }} />
                <div className="absolute top-0 bottom-0 w-0.5 bg-amber-400" style={{ left: `${(passingScore / totalQ) * 100}%` }} />
              </div>
              <p className="mt-1.5 text-[10px] font-semibold text-white/30 text-center">Min. {passingScore} soal benar untuk lulus</p>
            </div>
          </section>

          {/* ── Peta Jawaban ── */}
          <section className="mt-3 rounded-2xl bg-white border border-orange-100/30 p-4 sm:p-5 shadow-[0_4px_16px_rgba(127,64,15,0.03)]">
            <div className="flex items-center justify-between mb-3">
              <p className="text-[10px] font-black uppercase tracking-[0.18em] text-slate-400">Peta Jawaban</p>
              <div className="flex items-center gap-3 text-[9px] font-bold text-slate-500">
                <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded bg-emerald-200 inline-block" />Benar</span>
                <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded bg-red-200 inline-block" />Salah</span>
                <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded bg-slate-100 inline-block" />Skip</span>
              </div>
            </div>
            <div className="flex flex-wrap gap-1">
              {resultsQuestionsLoading ? (
                <span className="text-[10px] font-semibold text-slate-400 animate-pulse">Memuat peta jawaban...</span>
              ) : questionsWithAnswers.map((q) => {
                const userAns = answers[q.number];
                const isCorrect = userAns === q.answer;
                const isSkipped = userAns === undefined;
                return (
                  <button
                    key={q.number}
                    onClick={() => jumpToQuestion(q.number, q.sectionId)}
                    className={`w-8 h-8 rounded-md text-[9px] font-black transition-all active:scale-95 cursor-pointer ${
                      isSkipped ? "bg-slate-100 text-slate-400" :
                      isCorrect ? "bg-emerald-100 text-emerald-700" : "bg-red-100 text-red-700"
                    }`}
                    title={`Q${q.number}: ${isSkipped ? "Skip" : isCorrect ? "Benar" : "Salah"}`}
                  >
                    {q.number}
                  </button>
                );
              })}
            </div>
          </section>

          {/* ── Section Breakdown ── */}
          <section className="mt-3">
            <div className="mb-3">
              <p className="text-[10px] font-black uppercase tracking-[0.18em] text-[#F97316]">Analisis Per Bidang</p>
              <h2 className="mt-0.5 text-lg font-black text-slate-950">Breakdown {sections.length} Seksi</h2>
            </div>

            {resultsQuestionsLoading ? (
              <div className="rounded-2xl border border-orange-100/20 bg-white p-8 text-center">
                <span className="text-xs font-black uppercase tracking-widest text-[#F97316] animate-pulse">Memuat analisis...</span>
              </div>
            ) : (
              <div className="space-y-2">
                {sectionResults.map((sec) => {
                  const pct = sec.total > 0 ? Math.round((sec.correct / sec.total) * 100) : 0;
                  const isOpen = expandedSection === sec.id;
                  const secQuestions = questionsWithAnswers.filter((q) => q.sectionId === sec.id);

                  return (
                    <div key={sec.id} id={`section-${sec.id}`} className="rounded-2xl border border-orange-100/20 bg-white overflow-hidden shadow-[0_2px_12px_rgba(127,64,15,0.03)]">
                      <button
                        onClick={() => setExpandedSection(isOpen ? null : sec.id)}
                        className="w-full flex items-center gap-3 px-4 py-3.5 text-left hover:bg-orange-50/40 transition-colors cursor-pointer"
                      >
                        <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-xs font-black ${
                          pct >= 80 ? "bg-emerald-50 text-emerald-600" :
                          pct >= 60 ? "bg-amber-50 text-amber-600" : "bg-red-50 text-red-600"
                        }`}>{pct}%</div>
                        <div className="flex-1 min-w-0">
                          <p className="text-xs font-black text-slate-950 truncate">{sec.label}</p>
                          <div className="mt-1.5 flex items-center gap-2">
                            <div className="flex-1 h-1.5 rounded-full bg-slate-100 overflow-hidden">
                              <div className={`h-full rounded-full ${pct >= 80 ? "bg-emerald-400" : pct >= 60 ? "bg-amber-400" : "bg-red-400"}`}
                                style={{ width: `${pct}%` }} />
                            </div>
                            <span className="text-[10px] font-black text-slate-500 shrink-0">{sec.correct}/{sec.total}</span>
                          </div>
                          <div className="mt-1 flex items-center gap-2 text-[9px] font-bold sm:hidden">
                            <span className="text-emerald-600">{sec.correct} benar</span>
                            {sec.wrong > 0 && <span className="text-red-500">{sec.wrong} salah</span>}
                            {sec.skipped > 0 && <span className="text-slate-400">{sec.skipped} skip</span>}
                          </div>
                        </div>
                        <div className="hidden sm:flex items-center gap-2 shrink-0 text-[10px] font-bold">
                          <span className="text-emerald-600">{sec.correct} benar</span>
                          {sec.wrong > 0 && <span className="text-red-500">{sec.wrong} salah</span>}
                          {sec.skipped > 0 && <span className="text-slate-400">{sec.skipped} skip</span>}
                        </div>
                        <svg className={`w-4 h-4 text-slate-300 transition-transform shrink-0 ${isOpen ? "rotate-180" : ""}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
                        </svg>
                      </button>

                      {isOpen && (
                        <div className="border-t border-orange-100/20 divide-y divide-orange-100/10">
                          {secQuestions.map((q) => {
                            const userAns = answers[q.number];
                            const isCorrect = userAns === q.answer;
                            const isSkipped = userAns === undefined;
                            const opts = q.options as Array<{ no: number; text_ja: string; explanation_id: string; explanation_ja?: string }>;
                            const expl = q.explanation as { cara_cepat: string; penjelasan_id: string; keyword_kokushi: string[]; inti_soal: string; jebakan_soal: string; penjelasan_ja: string; materi_inti?: string; hafalan_10detik: string };

                            return (
                              <div key={q.number} id={`question-${q.number}`} className={`p-4 transition-colors duration-500 ${highlightedQuestion === q.number ? "bg-orange-50/60" : ""}`}>
                                <div className="flex items-start gap-3">
                                  <div className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-[10px] font-black ${
                                    isSkipped ? "bg-slate-100 text-slate-500" :
                                    isCorrect ? "bg-emerald-100 text-emerald-700" : "bg-red-100 text-red-700"
                                  }`}>{q.number}</div>
                                  <div className="flex-1 min-w-0">
                                    <p className="text-[10px] font-black uppercase tracking-wider text-slate-400">{q.theme}</p>
                                    {q.caseStudy && (
                                      <div className="mt-2 rounded-xl bg-slate-50 border border-slate-100 p-3">
                                        <span className="text-[9px] font-black uppercase tracking-widest text-[#F97316] block mb-1">事例</span>
                                        {furiganaEnabled && furiganaHtml[`${q.number}:case`] ? (
                                          <p className="kaigo-rich-text text-[11px] font-semibold leading-relaxed text-slate-600" dangerouslySetInnerHTML={{ __html: furiganaHtml[`${q.number}:case`] }} />
                                        ) : (
                                          <p className="text-[11px] font-semibold leading-relaxed text-slate-600">{q.caseStudy}</p>
                                        )}
                                      </div>
                                    )}
                                    {furiganaEnabled && furiganaHtml[`${q.number}:question`] ? (
                                      <p className="kaigo-rich-text mt-1.5 text-xs font-bold leading-relaxed text-slate-800" dangerouslySetInnerHTML={{ __html: furiganaHtml[`${q.number}:question`] }} />
                                    ) : (
                                      <p className="mt-1.5 text-xs font-bold leading-relaxed text-slate-800">{q.questionJa}</p>
                                    )}
                                    <p className="mt-0.5 text-[11px] font-semibold text-slate-500 leading-relaxed">{q.questionTranslationId}</p>
                                  </div>
                                </div>

                                <div className="mt-3 space-y-1.5 pl-10">
                                  {opts.map((opt) => {
                                    const isUserChoice = userAns === opt.no;
                                    const isRightAnswer = opt.no === q.answer;
                                    return (
                                      <div key={opt.no} className={`rounded-xl px-3 py-2.5 flex items-start gap-2.5 ${
                                        isRightAnswer ? "bg-emerald-50 border border-emerald-200/60" :
                                        isUserChoice ? "bg-red-50 border border-red-200/60" : "bg-slate-50 border border-slate-100"
                                      }`}>
                                        <div className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[9px] font-black ${
                                          isRightAnswer ? "bg-emerald-500 text-white" :
                                          isUserChoice ? "bg-red-400 text-white" : "bg-slate-200 text-slate-500"
                                        }`}>{opt.no}</div>
                                        <div className="flex-1 min-w-0">
                                          {furiganaEnabled && furiganaHtml[`${q.number}:opt:${opt.no}`] ? (
                                            <p className={`kaigo-rich-text text-[11px] font-semibold leading-relaxed ${
                                              isRightAnswer ? "text-emerald-800 font-bold" : isUserChoice ? "text-red-700" : "text-slate-600"
                                            }`} dangerouslySetInnerHTML={{ __html: furiganaHtml[`${q.number}:opt:${opt.no}`] }} />
                                          ) : (
                                            <p className={`text-[11px] font-semibold leading-relaxed ${
                                              isRightAnswer ? "text-emerald-800 font-bold" : isUserChoice ? "text-red-700" : "text-slate-600"
                                            }`}>{opt.text_ja}</p>
                                          )}
                                          {(opt.explanation_id || opt.explanation_ja) && (
                                            <p className="mt-1 text-[10px] font-semibold text-slate-500 leading-relaxed kaigo-rich-text" dangerouslySetInnerHTML={{ __html: `? ${opt.explanation_id || opt.explanation_ja}` }} />
                                          )}
                                        </div>
                                        {isRightAnswer && (
                                          <span className="shrink-0 rounded-full bg-emerald-100 px-2 py-0.5 text-[9px] font-black text-emerald-700 uppercase tracking-wider whitespace-nowrap">BENAR</span>
                                        )}
                                        {isUserChoice && !isRightAnswer && (
                                          <span className="shrink-0 rounded-full bg-red-100 px-2 py-0.5 text-[9px] font-black text-red-600 uppercase tracking-wider whitespace-nowrap">KAMU</span>
                                        )}
                                      </div>
                                    );
                                  })}
                                </div>

                                {expl && (
                                  <div className="mt-3 ml-10 rounded-xl bg-[#fffaf5] border border-orange-100/40 p-3 space-y-2">
                                    <p className="text-[10px] font-black uppercase tracking-widest text-[#F97316]">Pembahasan</p>
                                    <p className="text-[11px] font-semibold leading-relaxed text-slate-600 kaigo-rich-text" dangerouslySetInnerHTML={{ __html: expl.penjelasan_id }} />
                                    {expl.cara_cepat && (
                                      <div className="rounded-lg bg-amber-50 border border-amber-100/60 px-2.5 py-2">
                                        <span className="text-[9px] font-black uppercase tracking-widest text-amber-600">Cara Cepat</span>
                                        <p className="mt-0.5 text-[10px] font-semibold text-amber-800 kaigo-rich-text" dangerouslySetInnerHTML={{ __html: expl.cara_cepat }} />
                                      </div>
                                    )}
                                    {expl.inti_soal && (
                                      <div className="rounded-lg bg-blue-50 border border-blue-100/60 px-2.5 py-2">
                                        <span className="text-[9px] font-black uppercase tracking-widest text-blue-600">Inti Soal</span>
                                        <p className="mt-0.5 text-[10px] font-semibold text-blue-800 kaigo-rich-text" dangerouslySetInnerHTML={{ __html: expl.inti_soal }} />
                                      </div>
                                    )}
                                    {expl.jebakan_soal && (
                                      <div className="rounded-lg bg-red-50 border border-red-100/60 px-2.5 py-2">
                                        <span className="text-[9px] font-black uppercase tracking-widest text-red-500">Penjelasan Hasil</span>
                                        <p className="mt-0.5 text-[10px] font-semibold text-red-700 kaigo-rich-text" dangerouslySetInnerHTML={{ __html: expl.jebakan_soal }} />
                                      </div>
                                    )}
                                    {expl.materi_inti && (
                                      <div className="rounded-lg bg-rose-50 border border-rose-100/60 px-2.5 py-2">
                                        <span className="text-[9px] font-black uppercase tracking-widest text-rose-600">Jawaban Soal</span>
                                        <p className="mt-0.5 text-[10px] font-semibold text-rose-800 kaigo-rich-text" dangerouslySetInnerHTML={{ __html: expl.materi_inti }} />
                                      </div>
                                    )}
                                    {expl.penjelasan_ja && (
                                      <div className="rounded-lg bg-slate-50 border border-slate-100 px-2.5 py-2">
                                        <span className="text-[9px] font-black uppercase tracking-widest text-slate-500">Penjelasan 日本語</span>
                                        <p className="mt-0.5 text-[10px] font-semibold text-slate-700 kaigo-rich-text" dangerouslySetInnerHTML={{ __html: expl.penjelasan_ja }} />
                                      </div>
                                    )}
                                    {expl.hafalan_10detik && (
                                      <div className="rounded-lg bg-violet-50 border border-violet-100/60 px-2.5 py-2">
                                        <span className="text-[9px] font-black uppercase tracking-widest text-violet-600">Hafalan 10 Detik</span>
                                        <p className="mt-0.5 text-[10px] font-semibold text-violet-800 kaigo-rich-text" dangerouslySetInnerHTML={{ __html: expl.hafalan_10detik }} />
                                      </div>
                                    )}
                                    {expl.keyword_kokushi?.length > 0 && (
                                      <div className="flex flex-wrap gap-1">
                                        {expl.keyword_kokushi.map((kw) => (
                                          <span key={kw} className="rounded-full bg-[#0c1827] px-2 py-0.5 text-[9px] font-black text-orange-300">{kw}</span>
                                        ))}
                                      </div>
                                    )}
                                  </div>
                                )}
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </section>

          {/* ── Actions ── */}
          <div className="mt-6 grid grid-cols-2 gap-3">
            <button
              onClick={() => setShowRetryConfirm(true)}
              disabled={startSession.isPending}
              className="rounded-xl bg-[#0c1827] py-3.5 text-xs font-black uppercase tracking-wider text-white transition-all hover:bg-[#162336] active:scale-[0.98] disabled:opacity-50"
            >
              Ulangi
            </button>
            <Link
              href="/kaigofukushi-tryout/mogi"
              className="rounded-xl border-2 border-orange-200 py-3.5 text-center text-xs font-black uppercase tracking-wider text-[#F97316] transition-all hover:bg-orange-50 active:scale-[0.98]"
            >
              Katalog
            </Link>
          </div>
        </main>

        {/* ── Back to top ── */}
        <button
          onClick={scrollToTop}
          className="fixed bottom-6 right-4 sm:right-6 z-40 flex h-10 w-10 items-center justify-center rounded-full bg-[#0c1827] border border-white/10 shadow-lg text-white/50 hover:text-white hover:bg-[#162336] transition-all active:scale-95 cursor-pointer"
          title="Kembali ke atas"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 15l7-7 7 7" />
          </svg>
        </button>

        {/* ── Retry confirm modal ── */}
        {showRetryConfirm && (
          <div className="fixed inset-0 z-[80] flex items-end sm:items-center justify-center p-0 sm:p-4">
            <button onClick={() => setShowRetryConfirm(false)} className="absolute inset-0 bg-black/60 backdrop-blur-sm cursor-default" />
            <div className="relative w-full sm:max-w-sm rounded-t-3xl sm:rounded-3xl bg-[#0f1e30] border border-white/10 p-5 sm:p-6 shadow-[0_-8px_40px_rgba(0,0,0,0.4)] sm:shadow-[0_24px_60px_rgba(0,0,0,0.5)]">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-amber-500/20 border border-amber-500/30 mb-4">
                <svg className="h-5 w-5 text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
              </div>
              <h3 className="text-lg font-black text-white">Mulai Ujian Baru?</h3>
              <p className="mt-2 text-[12px] font-semibold leading-relaxed text-white/55">
                Skor kamu saat ini (<span className="text-white font-black">{totalCorrect}/{totalQ}</span>) akan tetap tersimpan di riwayat. Ujian baru dimulai dari soal nomor 1.
              </p>
              <div className="mt-5 flex flex-col gap-2">
                <button onClick={handleConfirmRetry} disabled={startSession.isPending}
                  className="w-full rounded-xl bg-[#F97316] py-3 text-xs font-black uppercase tracking-wider text-white transition-all hover:bg-[#EA580C] active:scale-[0.98] cursor-pointer disabled:opacity-70">
                  {startSession.isPending ? "Memproses..." : "Ya, Mulai Baru"}
                </button>
                <button onClick={() => setShowRetryConfirm(false)}
                  className="w-full rounded-xl border border-white/10 py-3 text-xs font-black uppercase tracking-wider text-white/60 transition-all hover:bg-white/10 active:scale-[0.98] cursor-pointer">
                  Batal
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  // ════════════════════════════════════════════════════════════════════════════
  // QUIZ VIEW
  // ════════════════════════════════════════════════════════════════════════════
  return (
    <div className="min-h-screen bg-[#0c1827] flex flex-col">

      {/* ── Fixed Top Bar ─────────────────────────────────────────────────── */}
      <header className="fixed inset-x-0 top-0 z-50 bg-[#0c1827]/98 backdrop-blur-sm border-b border-white/10">
        <div className="mx-auto max-w-5xl px-3 sm:px-6 h-14 flex items-center gap-2 sm:gap-3">
          <Link
            href="/kaigofukushi-tryout/mogi"
            className="flex h-9 w-9 sm:w-auto sm:px-3 shrink-0 items-center justify-center gap-1.5 rounded-xl border border-white/10 bg-white/5 text-white/50 hover:bg-white/10 hover:text-white transition-all text-[10px] font-black uppercase tracking-wider"
          >
            <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
            </svg>
            <span className="hidden sm:inline">Katalog</span>
          </Link>

          <div className="flex-1 flex items-center justify-center gap-1.5">
            <span className="text-lg font-black text-white leading-none">{currentIdx + 1}</span>
            <span className="text-sm font-black text-white/25">/ {totalQ}</span>
            <span className="mx-2 h-3.5 w-px bg-white/15" />
            <span className="text-[10px] font-black text-white/40 uppercase tracking-wider hidden sm:inline">Dijawab</span>
            <span className="text-sm font-black text-[#F97316]">{answeredCount}</span>
            <span className="text-[10px] font-bold text-white/25">/{totalQ}</span>
            {saveAnswer.isError && (
              <span className="ml-1 h-1.5 w-1.5 rounded-full bg-red-400" title="Gagal menyimpan jawaban!" />
            )}
            {saveAnswer.isPending && (
              <span className="ml-1 h-1.5 w-1.5 rounded-full bg-amber-400 animate-pulse" title="Menyimpan..." />
            )}
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button onClick={toggleFurigana}
              className={`h-9 rounded-xl border px-2 text-[9px] font-black uppercase tracking-wider transition-all cursor-pointer flex items-center gap-1 ${
                furiganaEnabled
                  ? "border-orange-400/50 bg-[#F97316]/15 text-orange-300"
                  : "border-white/10 bg-white/5 text-white/40 hover:bg-white/10"
              }`}>
              <span>ふ</span>
              <span>{furiganaEnabled ? "ON" : "OFF"}</span>
            </button>
            <button onClick={() => setShowNavPanel(true)}
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white/60 hover:bg-white/10 transition-all cursor-pointer">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h7" />
              </svg>
            </button>
            <button onClick={() => setShowSubmitConfirm(true)} disabled={saveAnswer.isPending}
              title={saveAnswer.isPending ? "Menunggu jawaban tersimpan..." : undefined}
              className="h-9 rounded-xl bg-[#F97316] px-3 sm:px-4 text-[10px] font-black uppercase tracking-wider text-white hover:bg-[#EA580C] active:scale-[0.98] transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed">
              Submit
            </button>
          </div>
        </div>
        <div className="h-0.5 bg-white/5">
          <div className="h-full bg-[#F97316] transition-all duration-300" style={{ width: `${progressPct}%` }} />
        </div>
      </header>

      {/* ── Main Quiz Body ─────────────────────────────────────────────────── */}
      <main className="flex-1 mx-auto w-full max-w-3xl px-4 sm:px-6 pt-[60px] pb-24">
        {currentQ && (
          <div className="py-4 flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F97316]/15 border border-[#F97316]/25 px-3 py-1 text-[10px] font-black uppercase tracking-wider text-orange-300">
              {currentSection?.label ?? ""}
            </span>
            {currentQ.theme && (
              <span className="text-[10px] font-semibold text-white/30 truncate max-w-[200px] sm:max-w-none">{currentQ.theme}</span>
            )}
          </div>
        )}

        {currentQ && (
          <div className="rounded-2xl bg-white/5 border border-white/8 p-4 sm:p-6">
            <div className="flex items-center gap-2 mb-4">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#F97316] text-sm font-black text-white shadow-[0_4px_14px_rgba(249,115,22,0.45)]">
                {currentQ.number}
              </div>
              <span className="text-[10px] font-black uppercase tracking-widest text-white/25">問題</span>
            </div>

            {currentQ.caseStudy && (
              <div className="mb-4 rounded-xl bg-white/5 border border-white/10 p-4">
                <p className="text-[9px] font-black uppercase tracking-widest text-[#F97316] mb-2">事例</p>
                {furiganaEnabled && furiganaHtml[`${currentQ.number}:case`] ? (
                  <p className="kaigo-rich-text text-sm font-semibold leading-relaxed text-white/80" dangerouslySetInnerHTML={{ __html: furiganaHtml[`${currentQ.number}:case`] }} />
                ) : (
                  <p className="text-sm font-semibold leading-relaxed text-white/80">{currentQ.caseStudy}</p>
                )}
              </div>
            )}

            {furiganaEnabled && furiganaHtml[`${currentQ.number}:question`] ? (
              <p className="kaigo-rich-text text-sm sm:text-base font-bold leading-relaxed text-white" dangerouslySetInnerHTML={{ __html: furiganaHtml[`${currentQ.number}:question`] }} />
            ) : (
              <p className="text-sm sm:text-base font-bold leading-relaxed text-white">{currentQ.questionJa}</p>
            )}
            <p className="mt-2 text-xs sm:text-sm font-semibold leading-relaxed text-white/40">{currentQ.questionTranslationId}</p>

            <div className="mt-5 space-y-2">
              {(currentQ.options as Array<{ no: number; text_ja: string }>).map((opt) => {
                const isSelected = userAnswer === opt.no;
                return (
                  <button key={opt.no} onClick={() => selectAnswer(opt.no)}
                    className={`w-full flex items-start gap-3 rounded-xl border px-3.5 py-3 text-left transition-all duration-150 cursor-pointer active:scale-[0.99] ${
                      isSelected
                        ? "border-[#F97316]/70 bg-[#F97316]/12 shadow-[0_0_0_1px_rgba(249,115,22,0.4)]"
                        : "border-white/8 bg-white/4 hover:border-white/15 hover:bg-white/8"
                    }`}>
                    <div className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border text-xs font-black transition-all ${
                      isSelected ? "border-[#F97316] bg-[#F97316] text-white" : "border-white/20 text-white/40"
                    }`}>{opt.no}</div>
                    {furiganaEnabled && furiganaHtml[`${currentQ.number}:opt:${opt.no}`] ? (
                      <p className={`kaigo-rich-text text-sm font-semibold leading-relaxed pt-0.5 ${isSelected ? "text-white" : "text-white/65"}`}
                         dangerouslySetInnerHTML={{ __html: furiganaHtml[`${currentQ.number}:opt:${opt.no}`] }} />
                    ) : (
                      <p className={`text-sm font-semibold leading-relaxed pt-0.5 ${isSelected ? "text-white" : "text-white/65"}`}>
                        {opt.text_ja}
                      </p>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {currentSection && (
          <p className="mt-3 text-center text-[9px] font-semibold text-white/20">{currentSection.range}</p>
        )}
      </main>

      {/* ── Fixed Bottom Nav ───────────────────────────────────────────────── */}
      <nav className="fixed inset-x-0 bottom-0 z-40 bg-[#0c1827]/96 backdrop-blur-xl border-t border-white/10">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 py-3 grid grid-cols-3 items-center gap-2">
          <button onClick={() => goTo(currentIdx - 1)} disabled={currentIdx === 0}
            className="flex items-center justify-center gap-1.5 rounded-xl border border-white/10 bg-white/5 h-11 px-3 text-xs font-black uppercase tracking-wider text-white/60 transition-all hover:bg-white/10 disabled:opacity-20 disabled:cursor-not-allowed active:scale-[0.97] cursor-pointer">
            <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
            </svg>
            <span className="hidden sm:inline">Sebelumnya</span>
          </button>

          <div className="flex items-center justify-center">
            {userAnswer === undefined && (
              isLastQ ? (
                <button onClick={() => setShowNavPanel(true)}
                  className="text-[10px] font-black uppercase tracking-wider text-white/30 hover:text-white/60 transition-colors cursor-pointer py-2 px-3">
                  Peta Soal
                </button>
              ) : (
                <button onClick={() => goTo(currentIdx + 1)}
                  className="text-[10px] font-black uppercase tracking-wider text-white/30 hover:text-white/60 transition-colors cursor-pointer py-2 px-3">
                  Lewati
                </button>
              )
            )}
          </div>

          {!isLastQ ? (
            <button onClick={() => goTo(currentIdx + 1)}
              className="flex items-center justify-center gap-1.5 rounded-xl bg-[#F97316] h-11 px-3 text-xs font-black uppercase tracking-wider text-white shadow-[0_4px_14px_rgba(249,115,22,0.35)] transition-all hover:bg-[#EA580C] active:scale-[0.97] cursor-pointer">
              <span className="hidden sm:inline">Selanjutnya</span>
              <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          ) : (
            <button onClick={() => setShowSubmitConfirm(true)} disabled={saveAnswer.isPending}
              title={saveAnswer.isPending ? "Menunggu jawaban tersimpan..." : undefined}
              className="flex items-center justify-center gap-1.5 rounded-xl bg-[#F97316] h-11 px-3 text-xs font-black uppercase tracking-wider text-white shadow-[0_4px_14px_rgba(249,115,22,0.35)] transition-all hover:bg-[#EA580C] active:scale-[0.97] cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed">
              <span>Submit</span>
              <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </button>
          )}
        </div>
      </nav>

      {/* ── Question Navigator Panel ─────────────────────────────────────────── */}
      {showNavPanel && (
        <div className="fixed inset-0 z-[70] flex items-end sm:items-center justify-center">
          <button onClick={() => setShowNavPanel(false)} className="absolute inset-0 bg-black/60 backdrop-blur-sm cursor-default" />
          <div className="relative w-full sm:max-w-lg max-h-[88vh] sm:max-h-[80vh] rounded-t-3xl sm:rounded-3xl bg-[#0f1e30] border border-white/10 p-5 flex flex-col shadow-[0_-8px_40px_rgba(0,0,0,0.4)] sm:shadow-[0_24px_60px_rgba(0,0,0,0.5)]">
            <div className="flex items-center justify-between mb-3">
              <div>
                <p className="text-[10px] font-black uppercase tracking-[0.18em] text-orange-300">Navigasi Soal</p>
                <p className="text-xs font-bold text-white/40 mt-0.5">{answeredCount}/{totalQ} dijawab</p>
              </div>
              <button onClick={() => setShowNavPanel(false)} className="h-8 w-8 rounded-xl bg-white/10 flex items-center justify-center text-white/60 hover:bg-white/20 transition-colors cursor-pointer">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
            </div>
            <div className="flex gap-4 mb-3 text-[9px] font-black uppercase tracking-wider text-white/40">
              <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded bg-[#F97316]" />Dijawab</span>
              <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded bg-white/15" />Belum</span>
              <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded border-2 border-white/70" />Sekarang</span>
            </div>
            <div className="overflow-y-auto flex-1 -mx-1 px-1">
              {sections.map((sec) => {
                const secQs = questions.filter((q) => q.sectionId === sec.id);
                return (
                  <div key={sec.id} className="mb-4">
                    <p className="text-[9px] font-black uppercase tracking-widest text-white/25 mb-2">{sec.label}</p>
                    <div className="flex flex-wrap gap-1.5">
                      {secQs.map((q) => {
                        const isAnswered = answers[q.number] !== undefined;
                        const isCurrent = q.number === currentQ?.number;
                        return (
                          <button key={q.number} onClick={() => goTo(questionIndexMap[q.number] ?? 0)}
                            className={`w-9 h-9 rounded-xl text-[10px] font-black transition-all active:scale-95 cursor-pointer ${
                              isCurrent ? "border-2 border-white/80 bg-transparent text-white" :
                              isAnswered ? "bg-[#F97316] text-white" : "bg-white/8 text-white/40 hover:bg-white/15"
                            }`}>{q.number}</button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="pt-3 border-t border-white/10 mt-2">
              <button onClick={() => { setShowNavPanel(false); setShowSubmitConfirm(true); }} disabled={saveAnswer.isPending}
                className="w-full rounded-xl bg-[#F97316] py-3 text-xs font-black uppercase tracking-wider text-white transition-all hover:bg-[#EA580C] active:scale-[0.98] cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed">
                {saveAnswer.isPending ? "Menyimpan jawaban..." : "Submit Semua Jawaban"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── Submit Confirm Modal ─────────────────────────────────────────────── */}
      {showSubmitConfirm && (
        <div className="fixed inset-0 z-[80] flex items-end sm:items-center justify-center p-0 sm:p-4">
          <button onClick={() => setShowSubmitConfirm(false)} className="absolute inset-0 bg-black/60 backdrop-blur-sm cursor-default" />
          <div className="relative w-full sm:max-w-sm rounded-t-3xl sm:rounded-3xl bg-[#0f1e30] border border-white/10 p-5 sm:p-6 shadow-[0_-8px_40px_rgba(0,0,0,0.4)] sm:shadow-[0_24px_60px_rgba(0,0,0,0.5)]">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#F97316]/20 border border-[#F97316]/30 mb-4">
              <svg className="h-5 w-5 text-[#F97316]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
              </svg>
            </div>
            <h3 className="text-lg font-black text-white">Submit Jawaban?</h3>
            <div className="mt-3 grid grid-cols-3 gap-2 text-center">
              <div className="rounded-xl bg-white/5 p-2.5">
                <span className="block text-[9px] font-black uppercase tracking-wider text-white/70">Dijawab</span>
                <span className="block text-xl font-black text-[#F97316]">{answeredCount}</span>
              </div>
              <div className="rounded-xl bg-white/5 p-2.5">
                <span className="block text-[9px] font-black uppercase tracking-wider text-white/70">Skip</span>
                <span className="block text-xl font-black text-white/80">{totalSkipped}</span>
              </div>
              <div className="rounded-xl bg-white/5 p-2.5">
                <span className="block text-[9px] font-black uppercase tracking-wider text-white/70">Total</span>
                <span className="block text-xl font-black text-white">{totalQ}</span>
              </div>
            </div>
            {saveAnswer.isPending && (
              <p className="mt-3 text-[11px] font-semibold text-amber-300 leading-relaxed flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-amber-400 animate-pulse shrink-0" />
                Menyimpan jawaban terakhir... tunggu sebentar.
              </p>
            )}
            {!saveAnswer.isPending && totalSkipped > 0 && (
              <p className="mt-3 text-[11px] font-semibold text-amber-300 leading-relaxed">
                Masih ada {totalSkipped} soal yang belum dijawab. Soal yang dilewati dianggap salah.
              </p>
            )}
            {submitError && (
              <p className="mt-3 text-[11px] font-semibold text-red-400 leading-relaxed flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-red-400 shrink-0" />
                {submitError}
              </p>
            )}
            <div className="mt-4 flex flex-col gap-2">
              <button onClick={handleSubmit} disabled={submitSession.isPending || saveAnswer.isPending}
                className="w-full rounded-xl bg-[#F97316] py-3 text-xs font-black uppercase tracking-wider text-white transition-all hover:bg-[#EA580C] active:scale-[0.98] cursor-pointer disabled:opacity-70">
                {submitSession.isPending ? "Menyimpan..." : saveAnswer.isPending ? "Menunggu..." : "Ya, Submit Sekarang"}
              </button>
              <button onClick={() => { setShowSubmitConfirm(false); setSubmitError(null); }}
                className="w-full rounded-xl border border-white/10 py-3 text-xs font-black uppercase tracking-wider text-white/60 transition-all hover:bg-white/10 active:scale-[0.98] cursor-pointer">
                Lanjut Mengerjakan
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
