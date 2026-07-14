"use client";

import { useEffect, useRef, useState } from "react";
import type { MigiiTheoryItem } from "@/lib/jlpt/theory";
import { trpc } from "@/lib/trpc/client";

interface TheoryGamesProps {
  level: "n1" | "n2" | "n3" | "n4" | "n5";
  unitItems: MigiiTheoryItem[];
  allTypeItems: MigiiTheoryItem[];
  currentType: "kanji" | "javi" | "grammar";
  unit: number;
  levelLabel: string;
  onBack: () => void;
  initialMode: "match-word" | "multiple-choice" | "speaking" | "writing" | "unit-test";
  onUnitTestComplete?: (passed: boolean) => void;
}

function SpeakerIcon() {
  return (
    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
    </svg>
  );
}

function MicIcon({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
    </svg>
  );
}

function ResetIcon() {
  return (
    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.4} d="M4 4v6h6M20 20v-6h-6M5.2 16.2A8 8 0 0 0 18.8 8M18.8 7.8A8 8 0 0 0 5.2 16" />
    </svg>
  );
}

function ChevronLeftIcon() {
  return (
    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.4} d="M15 19l-7-7 7-7" />
    </svg>
  );
}

function CheckCircleIcon() {
  return (
    <svg className="h-16 w-16 text-[#08AFA2]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  );
}

function InfoIcon() {
  return (
    <svg className="h-5 w-5 text-slate-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  );
}

function playAudio(url?: string) {
  if (!url) return;
  const audio = new Audio(url);
  void audio.play();
}

export default function TheoryGames({
  level,
  unitItems,
  allTypeItems,
  currentType,
  unit,
  levelLabel,
  onBack,
  initialMode,
  onUnitTestComplete,
}: TheoryGamesProps) {
  const [mode, setMode] = useState(initialMode);

  if (unitItems.length === 0) {
    return (
      <div className="rounded-3xl border border-dashed border-slate-200 bg-white p-8 text-center shadow-sm">
        <h3 className="text-lg font-black text-slate-950">Materi tidak memadai</h3>
        <p className="mt-2 text-sm text-slate-500">Tidak ada cukup materi di pelajaran ini untuk memulai kuis.</p>
        <button
          onClick={onBack}
          className="mt-4 rounded-xl bg-[#08AFA2] px-5 py-2.5 text-xs font-black text-white hover:bg-[#078f86] transition"
        >
          Kembali ke Teori
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <header className="flex flex-col gap-4 rounded-3xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <button
            onClick={onBack}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-600 transition hover:border-[#08AFA2] hover:text-[#08AFA2]"
            aria-label="Kembali ke teori"
          >
            <ChevronLeftIcon />
          </button>
          <div>
            <span className="text-[10px] font-black uppercase tracking-[0.16em] text-[#F97316] sm:text-xs">Latihan Bab</span>
            <h1 className="text-base font-black leading-tight tracking-tight text-slate-950 sm:text-xl">
              JLPT {levelLabel} / Bab {unit} / {mode === "match-word" ? "Definisi" : mode === "multiple-choice" ? "Pilihan Ganda" : mode === "speaking" ? "Berbicara" : mode === "writing" ? "Menulis" : "Tes Bab"}
            </h1>
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5 sm:gap-2">
          {[
            { id: "match-word", label: "Definisi" },
            { id: "multiple-choice", label: "Pilihan Ganda" },
            { id: "speaking", label: "Berbicara" },
            { id: "writing", label: "Menulis", hidden: currentType !== "kanji" },
            { id: "unit-test", label: "Tes", isOrange: true },
          ].map((tab) => {
            if (tab.hidden) return null;
            const active = mode === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setMode(tab.id as typeof mode)}
                className={`rounded-full px-4 py-2 text-xs font-black transition ${
                  active
                    ? tab.isOrange
                      ? "bg-[#F97316] text-white shadow-[0_12px_26px_rgba(249,115,22,0.22)]"
                      : "bg-[#08AFA2] text-white shadow-[0_12px_26px_rgba(8,175,162,0.22)]"
                    : "bg-slate-50 text-slate-600 hover:bg-slate-100"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </header>

      <main className="min-w-0">
        {mode === "match-word" && (
          <MatchWordGame unitItems={unitItems} allTypeItems={allTypeItems} />
        )}
        {mode === "multiple-choice" && (
          <MultipleChoiceGame unitItems={unitItems} allTypeItems={allTypeItems} currentType={currentType} />
        )}
        {mode === "speaking" && (
          <SpeakingGame unitItems={unitItems} />
        )}
        {mode === "writing" && currentType === "kanji" && (
          <WritingGame unitItems={unitItems} />
        )}
        {mode === "unit-test" && (
          <UnitTestGame level={level} unit={unit} unitItems={unitItems} allTypeItems={allTypeItems} currentType={currentType} onComplete={onUnitTestComplete} />
        )}
      </main>
    </div>
  );
}

/* ==========================================================================
   1. DEFINISI (MATCH WORD GAME)
   ========================================================================== */
interface MatchItem {
  id: string;
  text: string;
  pairId: string;
}

function MatchWordGame({ unitItems }: { unitItems: MigiiTheoryItem[]; allTypeItems: MigiiTheoryItem[] }) {
  const [leftItems, setLeftItems] = useState<MatchItem[]>([]);
  const [rightItems, setRightItems] = useState<MatchItem[]>([]);
  const [selectedLeft, setSelectedLeft] = useState<string | null>(null);
  const [selectedRight, setSelectedRight] = useState<string | null>(null);
  const [matchedIds, setMatchedIds] = useState<Set<string>>(new Set());
  const [errorPair, setErrorPair] = useState<[string, string] | null>(null);
  const [success, setSuccess] = useState(false);

  const initGame = () => {
    // Ambil maksimal 6 item acak dari unit saat ini
    const shuffled = [...unitItems].sort(() => 0.5 - Math.random());
    const selected = shuffled.slice(0, Math.min(6, shuffled.length));

    const left = selected.map((item) => ({
      id: `l-${item.id}`,
      text: item.type === "kanji" ? item.kanji || item.title : item.word || item.title,
      pairId: item.id,
    }));

    const right = selected.map((item) => ({
      id: `r-${item.id}`,
      text: item.meaning || "",
      pairId: item.id,
    }));

    setLeftItems(left.sort(() => 0.5 - Math.random()));
    setRightItems(right.sort(() => 0.5 - Math.random()));
    setSelectedLeft(null);
    setSelectedRight(null);
    setMatchedIds(new Set());
    setErrorPair(null);
    setSuccess(false);
  };

  useEffect(() => {
    initGame();
  }, [unitItems]);

  const handleLeftClick = (id: string, pairId: string) => {
    if (matchedIds.has(pairId)) return;
    if (errorPair) return;
    setSelectedLeft(id === selectedLeft ? null : id);
  };

  const handleRightClick = (id: string, pairId: string) => {
    if (matchedIds.has(pairId)) return;
    if (errorPair) return;
    setSelectedRight(id === selectedRight ? null : id);
  };

  useEffect(() => {
    if (selectedLeft && selectedRight) {
      const leftObj = leftItems.find((l) => l.id === selectedLeft);
      const rightObj = rightItems.find((r) => r.id === selectedRight);

      if (leftObj && rightObj) {
        if (leftObj.pairId === rightObj.pairId) {
          // Cocok!
          const newMatched = new Set(matchedIds);
          newMatched.add(leftObj.pairId);
          setMatchedIds(newMatched);
          setSelectedLeft(null);
          setSelectedRight(null);

          // Cek sukses semua
          if (newMatched.size === leftItems.length) {
            setSuccess(true);
          }
        } else {
          // Gagal cocok
          setErrorPair([selectedLeft, selectedRight]);
          setTimeout(() => {
            setSelectedLeft(null);
            setSelectedRight(null);
            setErrorPair(null);
          }, 800);
        }
      }
    }
  }, [selectedLeft, selectedRight, leftItems, rightItems, matchedIds]);

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
      {success ? (
        <div className="py-12 flex flex-col items-center justify-center text-center">
          <CheckCircleIcon />
          <h2 className="mt-4 text-2xl font-black text-slate-950">Luar Biasa!</h2>
          <p className="mt-2 text-sm text-slate-500">Semua definisi bab ini telah terpasang dengan sempurna.</p>
          <button
            onClick={initGame}
            className="mt-6 flex items-center gap-2 rounded-2xl bg-[#08AFA2] px-6 py-3 text-sm font-black text-white hover:bg-[#078f86] transition shadow-md"
          >
            <ResetIcon />
            Main Lagi
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex items-center gap-2 rounded-2xl bg-orange-50 px-4 py-3 text-xs font-bold text-[#EA580C]">
            <InfoIcon />
            <span>Pilih salah satu kosakata di kolom kiri, lalu pasangkan dengan artinya di kolom kanan!</span>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <h3 className="text-xs font-black uppercase tracking-[0.14em] text-slate-400">Kosakata / Kanji</h3>
              {leftItems.map((item) => {
                const isMatched = matchedIds.has(item.pairId);
                const isSelected = selectedLeft === item.id;
                const isError = errorPair && errorPair[0] === item.id;

                return (
                  <button
                    key={item.id}
                    onClick={() => handleLeftClick(item.id, item.pairId)}
                    disabled={isMatched}
                    className={`w-full min-h-[64px] rounded-2xl border p-4 text-left transition text-base font-black ${
                      isMatched
                        ? "border-[#08AFA2]/20 bg-emerald-50 text-[#08AFA2]/40"
                        : isError
                        ? "border-red-500 bg-red-50 text-red-700 animate-shake"
                        : isSelected
                        ? "border-[#08AFA2] bg-emerald-50/50 text-[#08AFA2]"
                        : "border-slate-200 bg-slate-50 text-slate-900 hover:bg-slate-100"
                    }`}
                  >
                    {item.text}
                  </button>
                );
              })}
            </div>

            <div className="space-y-2">
              <h3 className="text-xs font-black uppercase tracking-[0.14em] text-slate-400">Arti / Definisi</h3>
              {rightItems.map((item) => {
                const isMatched = matchedIds.has(item.pairId);
                const isSelected = selectedRight === item.id;
                const isError = errorPair && errorPair[1] === item.id;

                return (
                  <button
                    key={item.id}
                    onClick={() => handleRightClick(item.id, item.pairId)}
                    disabled={isMatched}
                    className={`w-full min-h-[64px] rounded-2xl border p-4 text-left transition text-xs font-bold sm:text-sm ${
                      isMatched
                        ? "border-[#08AFA2]/20 bg-emerald-50 text-[#08AFA2]/40"
                        : isError
                        ? "border-red-500 bg-red-50 text-red-700 animate-shake"
                        : isSelected
                        ? "border-[#08AFA2] bg-emerald-50/50 text-[#08AFA2]"
                        : "border-slate-200 bg-slate-50 text-slate-900 hover:bg-slate-100"
                    }`}
                  >
                    {item.text}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ==========================================================================
   2. PILIHAN GANDA (MULTIPLE CHOICE GAME)
   ========================================================================== */
interface QuizQuestion {
  item: MigiiTheoryItem;
  questionKind: "meaning" | "reading";
  text: string;
  options: string[];
  correct: string;
  explanation: string;
}

function MultipleChoiceGame({
  unitItems,
  allTypeItems,
  currentType,
}: {
  unitItems: MigiiTheoryItem[];
  allTypeItems: MigiiTheoryItem[];
  currentType: "kanji" | "javi" | "grammar";
}) {
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [curIdx, setCurIdx] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [answered, setAnswered] = useState(false);

  const initQuiz = () => {
    // Generate 10 soal
    const pool = [...unitItems].sort(() => 0.5 - Math.random());
    const generated: QuizQuestion[] = [];

    const totalQuestions = Math.min(10, pool.length);
    for (let i = 0; i < totalQuestions; i++) {
      const item = pool[i];
      const quizType = currentType === "kanji" ? (Math.random() > 0.5 ? "reading" : "meaning") : "meaning";

      let text = "";
      let correct = "";
      let explanation = "";
      let distractors: string[] = [];

      if (currentType === "kanji") {
        const kanjiChar = item.kanji || item.title;
        if (quizType === "reading") {
          text = `Bagaimana cara membaca Kanji 「${kanjiChar}」?`;
          const readings = [item.onyomi, item.kunyomi].filter(Boolean).join(" / ");
          correct = readings || "-";
          explanation = `Kanji 「${kanjiChar}」 dibaca: ${correct}.`;

          distractors = allTypeItems
            .filter((x) => x.id !== item.id && (x.onyomi || x.kunyomi))
            .map((x) => [x.onyomi, x.kunyomi].filter(Boolean).join(" / "));
        } else {
          text = `Apa arti dari Kanji 「${kanjiChar}」?`;
          correct = item.meaning || "-";
          explanation = `Arti Kanji 「${kanjiChar}」 adalah 「${correct}」.`;

          distractors = allTypeItems.filter((x) => x.id !== item.id && x.meaning).map((x) => x.meaning!);
        }
      } else if (currentType === "javi") {
        const wordText = item.word || item.title;
        const rand = Math.random() > 0.5;
        if (rand && item.reading) {
          text = `Bagaimana cara membaca kosakata 「${wordText}」?`;
          correct = item.reading;
          explanation = `Kosakata 「${wordText}」 dibaca 「${correct}」 yang berarti 「${item.meaning || ""}」.`;
          distractors = allTypeItems.filter((x) => x.id !== item.id && x.reading).map((x) => x.reading!);
        } else {
          text = `Apa arti dari kosakata 「${wordText}」?`;
          correct = item.meaning || "-";
          explanation = `Kosakata 「${wordText}」 (${item.reading || ""}) memiliki arti 「${correct}」.`;
          distractors = allTypeItems.filter((x) => x.id !== item.id && x.meaning).map((x) => x.meaning!);
        }
      } else {
        const grammarText = item.title;
        text = `Apa arti atau fungsi pola tata bahasa 「${grammarText}」?`;
        correct = item.meaning || "-";
        explanation = `Pola tata bahasa 「${grammarText}」 berarti 「${correct}」.`;
        distractors = allTypeItems.filter((x) => x.id !== item.id && x.meaning).map((x) => x.meaning!);
      }

      // Bersihkan distraktor yang kosong, duplikat, atau sama dengan jawaban benar
      let cleanDist = Array.from(new Set(distractors))
        .filter((d) => d && d !== correct)
        .sort(() => 0.5 - Math.random());

      // Sediakan opsi statis jika distraktor kurang dari 3
      while (cleanDist.length < 3) {
        cleanDist.push(`Opsi distraktor cadangan ${cleanDist.length + 1}`);
      }

      const finalDist = cleanDist.slice(0, 3);
      const options = [correct, ...finalDist].sort(() => 0.5 - Math.random());

      generated.push({
        item,
        questionKind: quizType === "reading" ? "reading" : "meaning",
        text,
        options,
        correct,
        explanation,
      });
    }

    setQuestions(generated);
    setCurIdx(0);
    setSelectedOpt(null);
    setScore(0);
    setAnswered(false);
    setShowResult(false);
  };

  useEffect(() => {
    initQuiz();
  }, [unitItems]);

  const handleOptionSelect = (option: string) => {
    if (answered) return;
    setSelectedOpt(option);
    setAnswered(true);

    if (option === questions[curIdx].correct) {
      setScore((s) => s + 1);
    }
  };

  const handleNext = () => {
    if (curIdx + 1 < questions.length) {
      setCurIdx((i) => i + 1);
      setSelectedOpt(null);
      setAnswered(false);
    } else {
      setShowResult(true);
    }
  };

  if (questions.length === 0) return null;

  const currentQ = questions[curIdx];

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
      {showResult ? (
        <div className="py-12 flex flex-col items-center justify-center text-center">
          <CheckCircleIcon />
          <h2 className="mt-4 text-2xl font-black text-slate-950">Kuis Selesai!</h2>
          <p className="mt-2 text-sm text-slate-500">Skor Anda:</p>
          <div className="mt-4 text-5xl font-black text-[#08AFA2]">
            {score} <span className="text-xl text-slate-400">/ {questions.length}</span>
          </div>
          <button
            onClick={initQuiz}
            className="mt-8 flex items-center gap-2 rounded-2xl bg-[#08AFA2] px-6 py-3 text-sm font-black text-white hover:bg-[#078f86] transition shadow-md"
          >
            <ResetIcon />
            Coba Lagi
          </button>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <span className="rounded-full bg-orange-50 px-3 py-1 text-[11px] font-black text-[#F97316]">
              Soal {curIdx + 1} dari {questions.length}
            </span>
            <span className="text-xs font-bold text-slate-500">Skor: {score}</span>
          </div>

          <div className="min-h-[80px] rounded-2xl bg-slate-50 p-5 flex items-center justify-center text-center">
            <h2 className="text-base font-black leading-relaxed text-slate-950 sm:text-lg">{currentQ.text}</h2>
          </div>

          <div className="grid gap-3">
            {currentQ.options.map((opt, idx) => {
              const isSelected = selectedOpt === opt;
              const isCorrect = opt === currentQ.correct;
              const isWrong = isSelected && !isCorrect;

              return (
                <button
                  key={idx}
                  onClick={() => handleOptionSelect(opt)}
                  disabled={answered}
                  className={`w-full min-h-[58px] rounded-2xl border px-5 py-3 text-left transition text-sm font-bold flex items-center justify-between ${
                    answered
                      ? isCorrect
                        ? "border-[#08AFA2] bg-emerald-50 text-[#08AFA2]"
                        : isWrong
                        ? "border-red-500 bg-red-50 text-red-700"
                        : "border-slate-100 bg-slate-50/50 text-slate-400"
                      : "border-slate-200 bg-white text-slate-800 hover:border-[#08AFA2] hover:bg-slate-50"
                  }`}
                >
                  <span>{opt}</span>
                  {answered && isCorrect && (
                    <svg className="h-5 w-5 text-[#08AFA2]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  )}
                  {answered && isWrong && (
                    <svg className="h-5 w-5 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  )}
                </button>
              );
            })}
          </div>

          {answered && (
            <div className="rounded-2xl border border-orange-100 bg-orange-50/50 p-4 animate-fadeIn">
              <h4 className="text-xs font-black uppercase tracking-[0.12em] text-[#F97316]">Penjelasan:</h4>
              <div 
                className="tiptap-preview mt-1 text-xs font-bold leading-relaxed text-slate-700 sm:text-sm"
                dangerouslySetInnerHTML={{ __html: currentQ.explanation }}
              />
              {currentQ.item.audioUrl && (
                <div className="mt-3 flex items-center gap-2">
                  <button
                    onClick={() => playAudio(currentQ.item.audioUrl)}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white shadow-sm border border-orange-200 text-[#F97316]"
                  >
                    <SpeakerIcon />
                  </button>
                  <span className="text-[11px] font-bold text-slate-500">Putar Pelafalan</span>
                </div>
              )}
            </div>
          )}

          {answered && (
            <button
              onClick={handleNext}
              className="w-full rounded-2xl bg-[#08AFA2] py-3.5 text-sm font-black text-white hover:bg-[#078f86] transition shadow-md"
            >
              {curIdx + 1 < questions.length ? "Pertanyaan Berikutnya" : "Lihat Hasil"}
            </button>
          )}
        </div>
      )}
    </div>
  );
}

/* ==========================================================================
   3. BERBICARA (SPEAKING GAME)
   ========================================================================== */
function SpeakingGame({ unitItems }: { unitItems: MigiiTheoryItem[] }) {
  const [curIdx, setCurIdx] = useState(0);
  const [listening, setListening] = useState(false);
  const [spokenText, setSpokenText] = useState("");
  const [feedback, setFeedback] = useState<"correct" | "incorrect" | null>(null);
  const [supportSpeech, setSupportSpeech] = useState(true);

  const activeItem = unitItems[curIdx];

  useEffect(() => {
    // Cek browser support
    const SpeechRecognition =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setSupportSpeech(false);
    }
  }, []);

  const handleSpeech = () => {
    const SpeechRecognition =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

    if (!SpeechRecognition) return;

    setListening(true);
    setFeedback(null);
    setSpokenText("");

    const recognition = new SpeechRecognition();
    recognition.lang = "ja-JP";
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onresult = (event: any) => {
      const result = event.results[0][0].transcript;
      setSpokenText(result);

      // Bandingkan ucapan pengguna secara pintar dengan item kanji / word / reading
      const targetKanji = (activeItem.kanji || activeItem.word || activeItem.title).toLowerCase().trim();
      const targetReading = (activeItem.reading || "").toLowerCase().trim();

      const userText = result.toLowerCase().trim();

      if (userText === targetKanji || userText === targetReading || targetKanji.includes(userText)) {
        setFeedback("correct");
      } else {
        setFeedback("incorrect");
      }
    };

    recognition.onerror = () => {
      setListening(false);
      setFeedback("incorrect");
    };

    recognition.onend = () => {
      setListening(false);
    };

    recognition.start();
  };

  const handleNext = () => {
    if (curIdx + 1 < unitItems.length) {
      setCurIdx((i) => i + 1);
      setSpokenText("");
      setFeedback(null);
    } else {
      // Loop kembali
      setCurIdx(0);
      setSpokenText("");
      setFeedback(null);
    }
  };

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
      <div className="space-y-6 flex flex-col items-center justify-center text-center">
        {!supportSpeech && (
          <div className="w-full flex items-center gap-2 rounded-2xl bg-red-50 px-4 py-3 text-xs font-bold text-red-600">
            <InfoIcon />
            <span>Maaf, browser Anda tidak mendukung Speech Recognition API. Coba gunakan Google Chrome atau Edge.</span>
          </div>
        )}

        <div className="w-full flex justify-between">
          <span className="rounded-full bg-slate-100 px-3 py-1 text-[11px] font-black text-slate-500">
            Item {curIdx + 1} dari {unitItems.length}
          </span>
        </div>

        <div className="space-y-2">
          <h2 className="text-5xl font-black tracking-tight text-slate-950 sm:text-6xl">
            {activeItem.kanji || activeItem.word || activeItem.title}
          </h2>
          {activeItem.reading && <p className="text-lg font-bold text-red-500">{activeItem.reading}</p>}
          <p className="text-xs font-semibold text-slate-500 sm:text-sm">{activeItem.meaning || "-"}</p>
        </div>

        <div className="flex gap-4">
          {activeItem.audioUrl && (
            <button
              onClick={() => playAudio(activeItem.audioUrl)}
              className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-slate-50 hover:bg-slate-100 shadow-sm border border-slate-200 text-slate-600 transition"
              title="Dengarkan pengucapan"
            >
              <SpeakerIcon />
            </button>
          )}

          <button
            onClick={handleSpeech}
            disabled={!supportSpeech || listening}
            className={`inline-flex h-14 w-14 items-center justify-center rounded-full shadow-md text-white transition ${
              listening ? "bg-red-500 animate-pulse" : "bg-[#08AFA2] hover:bg-[#078f86]"
            }`}
            title="Mulai pelafalan suara"
          >
            <MicIcon />
          </button>
        </div>

        {listening && (
          <p className="text-xs font-black uppercase tracking-[0.16em] text-[#08AFA2] animate-pulse">
            Mendengarkan pelafalan Anda...
          </p>
        )}

        {spokenText && (
          <div className="space-y-1">
            <span className="text-[10px] font-black uppercase tracking-[0.12em] text-slate-400">Hasil Ucapan:</span>
            <p className="text-base font-black text-slate-900">「{spokenText}」</p>
          </div>
        )}

        {feedback === "correct" && (
          <div className="rounded-2xl border border-[#08AFA2]/20 bg-emerald-50/60 p-4 text-[#08AFA2] max-w-sm w-full">
            <p className="text-sm font-black">Pelafalan Benar! 🌟</p>
            <p className="mt-1 text-xs text-slate-600">Pelafalan Anda cocok dengan kata target.</p>
          </div>
        )}

        {feedback === "incorrect" && spokenText && (
          <div className="rounded-2xl border border-red-200 bg-red-50/60 p-4 text-red-600 max-w-sm w-full">
            <p className="text-sm font-black">Pelafalan Kurang Tepat 😢</p>
            <p className="mt-1 text-xs text-slate-600">Silakan dengarkan audio pembanding dan coba ulangi.</p>
          </div>
        )}

        <button
          onClick={handleNext}
          className="w-full max-w-xs rounded-2xl bg-slate-950 py-3.5 text-xs font-black uppercase tracking-[0.12em] text-white hover:bg-slate-900 transition"
        >
          Lanjut Berikutnya
        </button>
      </div>
    </div>
  );
}

/* ==========================================================================
   4. MENULIS (WRITING GAME)
   ========================================================================== */
function WritingGame({ unitItems }: { unitItems: MigiiTheoryItem[] }) {
  const [curIdx, setCurIdx] = useState(0);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isDrawing, setIsDrawing] = useState(false);

  const activeItem = unitItems[curIdx];

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  };

  // Persiapkan canvas ukuran responsif
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    canvas.width = canvas.parentElement?.clientWidth || 300;
    canvas.height = 300;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.strokeStyle = "#0F172A"; // Slate-900
    ctx.lineWidth = 6;
  }, [curIdx]);

  const handleStartDraw = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    setIsDrawing(true);

    const rect = canvas.getBoundingClientRect();
    let clientX = 0;
    let clientY = 0;

    if ("touches" in e) {
      clientX = e.touches[0].clientX;
      clientY = e.touches[0].clientY;
    } else {
      clientX = e.clientX;
      clientY = e.clientY;
    }

    ctx.beginPath();
    ctx.moveTo(clientX - rect.left, clientY - rect.top);
  };

  const handleDraw = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    let clientX = 0;
    let clientY = 0;

    if ("touches" in e) {
      clientX = e.touches[0].clientX;
      clientY = e.touches[0].clientY;
    } else {
      clientX = e.clientX;
      clientY = e.clientY;
    }

    ctx.lineTo(clientX - rect.left, clientY - rect.top);
    ctx.stroke();
  };

  const handleStopDraw = () => {
    setIsDrawing(false);
  };

  const handleNext = () => {
    if (curIdx + 1 < unitItems.length) {
      setCurIdx((i) => i + 1);
    } else {
      setCurIdx(0);
    }
  };

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
      <div className="grid gap-6 md:grid-cols-[1fr_300px]">
        <div className="flex flex-col items-center justify-center text-center space-y-4">
          <div className="w-full flex justify-between">
            <span className="rounded-full bg-slate-100 px-3 py-1 text-[11px] font-black text-slate-500">
              Kanji {curIdx + 1} dari {unitItems.length}
            </span>
          </div>

          <div className="space-y-1">
            <h2 className="text-7xl font-black text-slate-950">{activeItem.kanji || activeItem.title}</h2>
            {activeItem.meaning && <p className="text-sm font-bold text-slate-600">{activeItem.meaning}</p>}
          </div>

          {activeItem.strokeSvg ? (
            <div className="w-full max-w-[200px] border border-slate-100 rounded-2xl p-4 bg-slate-50">
              <p className="mb-2 text-[10px] font-black uppercase tracking-[0.12em] text-slate-400">Stroke Order</p>
              <div
                className="theory-kanji-stroke w-full aspect-square"
                dangerouslySetInnerHTML={{ __html: activeItem.strokeSvg }}
              />
            </div>
          ) : (
            <div className="w-full max-w-[200px] aspect-square rounded-2xl bg-slate-50 flex items-center justify-center text-xs font-bold text-slate-400 border border-dashed border-slate-200">
              Stroke belum tersedia
            </div>
          )}

          <button
            onClick={handleNext}
            className="w-full max-w-[200px] rounded-2xl bg-slate-950 py-3.5 text-xs font-black uppercase tracking-[0.12em] text-white hover:bg-slate-900 transition"
          >
            Kanji Berikutnya
          </button>
        </div>

        <div className="flex flex-col space-y-4">
          <h3 className="text-xs font-black uppercase tracking-[0.14em] text-slate-400">Papan Coret-Coret Kanji</h3>
          <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-slate-50/50 aspect-square w-full max-w-[300px] mx-auto">
            <canvas
              ref={canvasRef}
              onMouseDown={handleStartDraw}
              onMouseMove={handleDraw}
              onMouseUp={handleStopDraw}
              onMouseLeave={handleStopDraw}
              onTouchStart={handleStartDraw}
              onTouchMove={handleDraw}
              onTouchEnd={handleStopDraw}
              className="absolute left-0 top-0 h-full w-full cursor-crosshair touch-none"
            />
          </div>
          <button
            onClick={clearCanvas}
            className="w-full max-w-[300px] mx-auto flex items-center justify-center gap-2 rounded-2xl border border-slate-200 py-3.5 text-xs font-black uppercase tracking-[0.12em] text-slate-600 hover:bg-slate-50 transition"
          >
            <ResetIcon />
            Hapus Papan
          </button>
        </div>
      </div>
    </div>
  );
}

/* ==========================================================================
   5. TES BAB (UNIT TEST GAME)
   ========================================================================== */
function UnitTestGame({
  level,
  unit,
  unitItems,
  allTypeItems,
  currentType,
  onComplete,
}: {
  level: "n1" | "n2" | "n3" | "n4" | "n5";
  unit: number;
  unitItems: MigiiTheoryItem[];
  allTypeItems: MigiiTheoryItem[];
  currentType: "kanji" | "javi" | "grammar";
  onComplete?: (passed: boolean) => void;
}) {
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [attemptId, setAttemptId] = useState<string | null>(null);
  const [curIdx, setCurIdx] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [serverScore, setServerScore] = useState<number | null>(null);
  const [answers, setAnswers] = useState<Array<{
    itemId: string;
    questionKind: "meaning" | "reading";
    selectedAnswer: string | null;
    durationSeconds: number;
  }>>([]);
  const [timeLeft, setTimeLeft] = useState(120); // 2 menit
  const [showResult, setShowResult] = useState(false);
  const [answered, setAnswered] = useState(false);
  const startAttempt = trpc.theory.startQuizAttempt.useMutation({
    onSuccess: (data) => setAttemptId(data.attemptId),
  });
  const submitAttempt = trpc.theory.submitQuizAttempt.useMutation({
    onSuccess: (data) => {
      setServerScore(data.score);
      onComplete?.("passed" in data ? data.passed : data.score >= 75);
    },
  });

  const initTest = () => {
    // Generate 10 soal acak
    const pool = [...unitItems].sort(() => 0.5 - Math.random());
    const generated: QuizQuestion[] = [];

    const totalQuestions = Math.min(10, pool.length);
    for (let i = 0; i < totalQuestions; i++) {
      const item = pool[i];
      const quizType = currentType === "kanji" ? (Math.random() > 0.5 ? "reading" : "meaning") : "meaning";

      let text = "";
      let correct = "";
      let explanation = "";
      let distractors: string[] = [];

      if (currentType === "kanji") {
        const kanjiChar = item.kanji || item.title;
        if (quizType === "reading") {
          text = `Bentuk pembacaan yang benar untuk kanji 「${kanjiChar}」?`;
          const readings = [item.onyomi, item.kunyomi].filter(Boolean).join(" / ");
          correct = readings || "-";
          explanation = `Kanji 「${kanjiChar}」 memiliki pembacaan 「${correct}」.`;
          distractors = allTypeItems
            .filter((x) => x.id !== item.id && (x.onyomi || x.kunyomi))
            .map((x) => [x.onyomi, x.kunyomi].filter(Boolean).join(" / "));
        } else {
          text = `Arti yang tepat untuk huruf Kanji 「${kanjiChar}」?`;
          correct = item.meaning || "-";
          explanation = `Arti Kanji 「${kanjiChar}」 adalah 「${correct}」.`;
          distractors = allTypeItems.filter((x) => x.id !== item.id && x.meaning).map((x) => x.meaning!);
        }
      } else if (currentType === "javi") {
        const wordText = item.word || item.title;
        text = `Arti kata dari kosakata 「${wordText}」?`;
        correct = item.meaning || "-";
        explanation = `Kosakata 「${wordText}」 bermakna 「${correct}」.`;
        distractors = allTypeItems.filter((x) => x.id !== item.id && x.meaning).map((x) => x.meaning!);
      } else {
        const grammarText = item.title;
        text = `Bagaimana makna pola tata bahasa 「${grammarText}」?`;
        correct = item.meaning || "-";
        explanation = `Pola tatabahasa 「${grammarText}」 diartikan 「${correct}」.`;
        distractors = allTypeItems.filter((x) => x.id !== item.id && x.meaning).map((x) => x.meaning!);
      }

      let cleanDist = Array.from(new Set(distractors))
        .filter((d) => d && d !== correct)
        .sort(() => 0.5 - Math.random());

      while (cleanDist.length < 3) {
        cleanDist.push(`Opsi cadangan ${cleanDist.length + 1}`);
      }

      const finalDist = cleanDist.slice(0, 3);
      const options = [correct, ...finalDist].sort(() => 0.5 - Math.random());

      generated.push({
        item,
        questionKind: quizType === "reading" ? "reading" : "meaning",
        text,
        options,
        correct,
        explanation,
      });
    }

    setQuestions(generated);
    setAttemptId(null);
    setCurIdx(0);
    setSelectedOpt(null);
    setScore(0);
    setServerScore(null);
    setAnswers([]);
    setTimeLeft(120);
    setAnswered(false);
    setShowResult(false);
    if (generated.length > 0) {
      startAttempt.mutate({
        level,
        type: currentType,
        unit,
        questions: generated.map((question) => ({
          itemId: question.item.id,
          questionKind: question.questionKind,
        })),
      });
    }
  };

  useEffect(() => {
    initTest();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [unitItems]);

  // Timer Effect
  useEffect(() => {
    if (showResult) return;
    if (timeLeft <= 0) {
      completeAttempt();
      return;
    }

    const timer = setTimeout(() => {
      setTimeLeft((t) => t - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [timeLeft, showResult]);

  const handleOptionSelect = (option: string) => {
    if (answered) return;
    setSelectedOpt(option);
    setAnswered(true);
    const currentQuestion = questions[curIdx];
    setAnswers((current) => [
      ...current.filter((answer) => answer.itemId !== currentQuestion.item.id),
      {
        itemId: currentQuestion.item.id,
        questionKind: currentQuestion.questionKind,
        selectedAnswer: option,
        durationSeconds: 0,
      },
    ]);

    if (option === questions[curIdx].correct) {
      setScore((s) => s + 1);
    }
  };

  function completeAttempt() {
    setShowResult(true);
    if (!attemptId || submitAttempt.isPending) return;
    submitAttempt.mutate({
      attemptId,
      durationSeconds: 120 - timeLeft,
      answers: questions.map((question) => {
        const answer = answers.find((item) => item.itemId === question.item.id);
        return answer ?? {
          itemId: question.item.id,
          questionKind: question.questionKind,
          selectedAnswer: null,
          durationSeconds: 0,
        };
      }),
    });
  }

  const handleNext = () => {
    if (curIdx + 1 < questions.length) {
      setCurIdx((i) => i + 1);
      setSelectedOpt(null);
      setAnswered(false);
    } else {
      completeAttempt();
    }
  };

  if (questions.length === 0) return null;

  const currentQ = questions[curIdx];

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
  };

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
      {showResult ? (
        <div className="py-12 flex flex-col items-center justify-center text-center">
          <CheckCircleIcon />
          <h2 className="mt-4 text-2xl font-black text-slate-950">Tes Selesai!</h2>
          <p className="mt-2 text-sm text-slate-500">Skor Ujian:</p>
          <div className="mt-4 text-5xl font-black text-[#F97316]">
            {serverScore ?? Math.round((score / questions.length) * 100)} <span className="text-xl text-slate-400">/ 100</span>
          </div>
          <p className="mt-2 text-xs font-bold text-slate-500">
            {submitAttempt.isPending ? "Menyimpan hasil ke server..." : `Jumlah Benar: ${score} dari ${questions.length}`}
          </p>
          {submitAttempt.error && (
            <p className="mt-2 max-w-md rounded-xl bg-rose-50 px-3 py-2 text-xs font-bold text-rose-600">
              {submitAttempt.error.message}
            </p>
          )}
          <button
            onClick={initTest}
            className="mt-8 flex items-center gap-2 rounded-2xl bg-[#F97316] px-6 py-3 text-sm font-black text-white hover:bg-[#EA580C] transition shadow-md"
          >
            <ResetIcon />
            Ulangi Ujian
          </button>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <span className="rounded-full bg-[#F97316]/10 px-3 py-1 text-[11px] font-black text-[#F97316]">
              Soal {curIdx + 1} dari {questions.length}
            </span>
            <div className="flex items-center gap-2">
              <svg className="h-5 w-5 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span className={`text-sm font-black ${timeLeft < 30 ? "text-red-500 animate-pulse" : "text-slate-700"}`}>
                {formatTime(timeLeft)}
              </span>
            </div>
          </div>

          <div className="min-h-[80px] rounded-2xl bg-slate-50 p-5 flex items-center justify-center text-center">
            <h2 className="text-base font-black leading-relaxed text-slate-950 sm:text-lg">{currentQ.text}</h2>
          </div>

          <div className="grid gap-3">
            {currentQ.options.map((opt, idx) => {
              const isSelected = selectedOpt === opt;
              const isCorrect = opt === currentQ.correct;
              const isWrong = isSelected && !isCorrect;

              return (
                <button
                  key={idx}
                  onClick={() => handleOptionSelect(opt)}
                  disabled={answered}
                  className={`w-full min-h-[58px] rounded-2xl border px-5 py-3 text-left transition text-sm font-bold flex items-center justify-between ${
                    answered
                      ? isCorrect
                        ? "border-[#08AFA2] bg-emerald-50 text-[#08AFA2]"
                        : isWrong
                        ? "border-red-500 bg-red-50 text-red-700"
                        : "border-slate-100 bg-slate-50/50 text-slate-400"
                      : "border-slate-200 bg-white text-slate-800 hover:border-[#F97316] hover:bg-slate-50"
                  }`}
                >
                  <span>{opt}</span>
                </button>
              );
            })}
          </div>

          {answered && (
            <button
              onClick={handleNext}
              disabled={curIdx + 1 >= questions.length && !attemptId}
              className="w-full rounded-2xl bg-[#F97316] py-3.5 text-sm font-black text-white hover:bg-[#EA580C] transition shadow-md"
            >
              {curIdx + 1 < questions.length ? "Lanjut Ujian" : "Lihat Nilai"}
            </button>
          )}
        </div>
      )}
    </div>
  );
}
