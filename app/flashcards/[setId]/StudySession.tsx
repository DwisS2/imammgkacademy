"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";

// ─── Types ────────────────────────────────────────────────────────────────────

interface FlashCard {
  id: string;
  term: string;
  reading: string | null;
  definition: string;
  audioUrl: string | null;
  orderIndex: number;
}

interface StudySessionProps {
  setId: string;
  setTitle: string;
  cards: FlashCard[];
}

type FrontFace = "term" | "definition";

interface Settings {
  frontFace: FrontFace;
  trackProgress: boolean;
  showHint: boolean;
  autoPlayAudio: boolean;
  autoplaySpeed: number;
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

function hintText(text: string): string {
  if (!text) return "___";
  return text[0] + "___";
}

function playAudio(url: string) {
  try {
    new Audio(url).play().catch(() => null);
  } catch {
    // ignore
  }
}

function shuffleArray<T>(arr: T[]): number[] {
  const indices = arr.map((_, i) => i);
  for (let i = indices.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [indices[i], indices[j]] = [indices[j], indices[i]];
  }
  return indices;
}

// ─── Icons ────────────────────────────────────────────────────────────────────

function IconArrowLeft() {
  return (
    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.3} d="M15 19l-7-7 7-7" />
    </svg>
  );
}

function IconArrowRight() {
  return (
    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.3} d="M9 5l7 7-7 7" />
    </svg>
  );
}

function IconShuffle() {
  return (
    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M16 3h5v5M4 20l17-17M21 16v5h-5M4 4l17 17" />
    </svg>
  );
}

function IconPlay() {
  return <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M5 3l14 9-14 9V3z" /></svg>;
}

function IconPause() {
  return <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" /></svg>;
}

function IconSettings() {
  return (
    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  );
}

function IconAudio() {
  return (
    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
    </svg>
  );
}

function IconRepeat() {
  return (
    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v6h6M20 20v-6h-6M5.2 16.2A8 8 0 0 0 18.8 8M18.8 7.8A8 8 0 0 0 5.2 16" />
    </svg>
  );
}

// ─── Options Modal ─────────────────────────────────────────────────────────────

function OptionsModal({
  settings,
  onChange,
  onClose,
}: {
  settings: Settings;
  onChange: (s: Partial<Settings>) => void;
  onClose: () => void;
}) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-sm rounded-3xl bg-white p-6 shadow-2xl mx-4 max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-base font-black text-slate-900">Opsi Flashcard</h2>
          <button
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-xl text-slate-400 hover:bg-slate-100 transition"
          >
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="space-y-5">
          {/* Front face */}
          <div>
            <p className="text-[10px] font-black uppercase tracking-[0.14em] text-slate-400 mb-2">
              Kartu depan menampilkan
            </p>
            <div className="grid grid-cols-2 gap-2">
              {(
                [
                  ["term", "Istilah (JP)"],
                  ["definition", "Definisi (ID)"],
                ] as const
              ).map(([val, label]) => (
                <button
                  key={val}
                  onClick={() => onChange({ frontFace: val })}
                  className={`rounded-2xl px-4 py-3 text-sm font-black transition ${
                    settings.frontFace === val
                      ? "bg-[#F97316] text-white"
                      : "bg-slate-50 text-slate-600 hover:bg-slate-100"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          {/* Toggles */}
          {(
            [
              ["trackProgress", "Track Progress", "Tandai Tahu / Masih Belajar"],
              ["showHint", "Tampilkan Hint", "Petunjuk huruf pertama jawaban"],
              ["autoPlayAudio", "Putar Audio Otomatis", "Putar audio saat dibalik"],
            ] as const
          ).map(([key, label, desc]) => (
            <div key={key} className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-black text-slate-900">{label}</p>
                <p className="text-xs font-semibold text-slate-400">{desc}</p>
              </div>
              <button
                onClick={() => onChange({ [key]: !settings[key] } as Partial<Settings>)}
                className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full transition-colors ${
                  settings[key] ? "bg-[#F97316]" : "bg-slate-200"
                }`}
              >
                <span
                  className={`inline-block h-5 w-5 rounded-full bg-white shadow transition-transform ${
                    settings[key] ? "translate-x-6" : "translate-x-1"
                  }`}
                />
              </button>
            </div>
          ))}

          {/* Autoplay speed */}
          <div>
            <p className="text-[10px] font-black uppercase tracking-[0.14em] text-slate-400 mb-2">
              Kecepatan Autoplay (per sisi)
            </p>
            <div className="grid grid-cols-4 gap-2">
              {([0, 2, 4, 6] as const).map((s) => (
                <button
                  key={s}
                  onClick={() => onChange({ autoplaySpeed: s })}
                  className={`rounded-2xl px-3 py-2.5 text-xs font-black transition ${
                    settings.autoplaySpeed === s
                      ? "bg-[#F97316] text-white"
                      : "bg-slate-50 text-slate-600 hover:bg-slate-100"
                  }`}
                >
                  {s === 0 ? "Off" : `${s}d`}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Completion Screen ─────────────────────────────────────────────────────────

function CompletionScreen({
  total,
  setTitle,
  setId,
  onRestart,
}: {
  total: number;
  setTitle: string;
  setId: string;
  onRestart: () => void;
}) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#fffaf5] px-4">
      <div className="w-full max-w-md rounded-3xl bg-white p-10 text-center shadow-[0_20px_60px_rgba(127,64,15,0.08)]">
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-orange-50">
          <svg className="h-10 w-10 text-[#F97316]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <h1 className="mt-6 text-2xl font-black text-slate-900">
          Semua Kartu Dikuasai!
        </h1>
        <p className="mt-2 text-sm font-bold text-slate-500">
          Kamu sudah mempelajari {total} kartu dari &ldquo;{setTitle}&rdquo;
        </p>
        <div className="mt-8 grid grid-cols-2 gap-3">
          <button
            onClick={onRestart}
            className="flex items-center justify-center gap-2 rounded-2xl bg-[#F97316] px-5 py-3.5 text-sm font-black text-white transition hover:bg-[#EA580C] active:scale-95"
          >
            <IconRepeat /> Ulangi
          </button>
          <Link
            href="/flashcards"
            className="flex items-center justify-center gap-2 rounded-2xl bg-slate-100 px-5 py-3.5 text-sm font-black text-slate-700 transition hover:bg-slate-200 active:scale-95"
          >
            <IconArrowLeft /> Kembali
          </Link>
        </div>
      </div>
    </div>
  );
}

// ─── Main ─────────────────────────────────────────────────────────────────────

export default function StudySession({ setId, setTitle, cards }: StudySessionProps) {
  const [settings, setSettings] = useState<Settings>({
    frontFace: "term",
    trackProgress: false,
    showHint: false,
    autoPlayAudio: false,
    autoplaySpeed: 0,
  });

  const [isShuffled, setIsShuffled] = useState(false);
  const [deckOrder, setDeckOrder] = useState<number[]>([]);
  const [pos, setPos] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [hintVisible, setHintVisible] = useState(false);
  const [feedback, setFeedback] = useState<"know" | "still-learning" | null>(null);
  const [knownIds, setKnownIds] = useState(new Set<string>());
  const [showOptions, setShowOptions] = useState(false);
  const [autoplayActive, setAutoplayActive] = useState(false);

  const feedbackTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const prevCardIdRef = useRef<string | null>(null);
  const cardSeqLenRef = useRef(0);

  // Derived deck
  const deck = useMemo<FlashCard[]>(() => {
    if (!isShuffled || deckOrder.length !== cards.length) return cards;
    return deckOrder.map((i) => cards[i]).filter(Boolean) as FlashCard[];
  }, [cards, isShuffled, deckOrder]);

  const cardSequence = useMemo(
    () => (settings.trackProgress ? deck.filter((c) => !knownIds.has(c.id)) : deck),
    [deck, settings.trackProgress, knownIds]
  );

  const safePos = Math.min(pos, Math.max(0, cardSequence.length - 1));
  const currentCard = cardSequence[safePos] ?? null;
  const isComplete = settings.trackProgress && deck.length > 0 && cardSequence.length === 0;

  useEffect(() => {
    cardSeqLenRef.current = cardSequence.length;
  }, [cardSequence.length]);

  useEffect(() => {
    setPos((p) => Math.min(p, Math.max(0, cardSequence.length - 1)));
  }, [cardSequence.length]);

  // Reset flip/hint when card changes
  useEffect(() => {
    if (!currentCard) return;
    if (prevCardIdRef.current === currentCard.id) return;
    prevCardIdRef.current = currentCard.id;
    setIsFlipped(false);
    setHintVisible(false);
    setFeedback(null);

    if (settings.autoPlayAudio && currentCard.audioUrl) {
      playAudio(currentCard.audioUrl);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentCard?.id]);

  // Front/back content
  const frontTerm = currentCard
    ? { main: currentCard.term, sub: currentCard.reading ?? undefined, isLarge: true }
    : null;
  const backDef = currentCard
    ? { main: currentCard.definition, sub: undefined, isLarge: false }
    : null;
  const { front, back } =
    settings.frontFace === "term"
      ? { front: frontTerm, back: backDef }
      : { front: backDef, back: frontTerm };

  const hint = isFlipped
    ? hintText(front?.main ?? "")
    : hintText(back?.main ?? "");

  // Navigation
  const goNext = useCallback(() => {
    setPos((p) => {
      const max = cardSeqLenRef.current - 1;
      return p < max ? p + 1 : p;
    });
  }, []);

  const goPrev = useCallback(() => {
    setPos((p) => (p > 0 ? p - 1 : p));
  }, []);

  const flipCard = useCallback(() => {
    setIsFlipped((f) => {
      const next = !f;
      if (next && settings.autoPlayAudio && currentCard?.audioUrl) {
        playAudio(currentCard.audioUrl);
      }
      return next;
    });
  }, [settings.autoPlayAudio, currentCard]);

  // Keyboard
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (showOptions) return;
      const tag = (e.target as HTMLElement).tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;

      switch (e.key) {
        case " ":
        case "Enter":
          e.preventDefault();
          flipCard();
          break;
        case "ArrowRight":
        case "d":
        case "D":
          goNext();
          break;
        case "ArrowLeft":
        case "a":
        case "A":
          goPrev();
          break;
        case "s":
        case "S":
          toggleShuffle();
          break;
        case "h":
        case "H":
          setHintVisible((v) => !v);
          break;
        case "o":
        case "O":
          setShowOptions((v) => !v);
          break;
        case "p":
        case "P":
          setAutoplayActive((v) => !v);
          break;
        case "1":
          if (settings.trackProgress && isFlipped) markKnow();
          break;
        case "2":
          if (settings.trackProgress && isFlipped) markStillLearning();
          break;
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [showOptions, flipCard, goNext, goPrev, settings.trackProgress, isFlipped]);

  // Autoplay
  useEffect(() => {
    if (!autoplayActive || settings.autoplaySpeed === 0) return;
    const ms = settings.autoplaySpeed * 1000;
    const timer = setInterval(() => {
      setIsFlipped((f) => {
        if (!f) return true;
        setPos((p) => {
          const max = cardSeqLenRef.current - 1;
          if (p < max) return p + 1;
          setAutoplayActive(false);
          return p;
        });
        return false;
      });
    }, ms);
    return () => clearInterval(timer);
  }, [autoplayActive, settings.autoplaySpeed]);

  function toggleShuffle() {
    setIsShuffled((v) => {
      if (!v) {
        setDeckOrder(shuffleArray(cards));
      }
      setPos(0);
      setIsFlipped(false);
      return !v;
    });
  }

  function markKnow() {
    if (!currentCard) return;
    setKnownIds((s) => new Set([...s, currentCard.id]));
    setFeedback("know");
    if (feedbackTimerRef.current) clearTimeout(feedbackTimerRef.current);
    feedbackTimerRef.current = setTimeout(() => {
      setFeedback(null);
      goNext();
    }, 400);
  }

  function markStillLearning() {
    if (!currentCard) return;
    setFeedback("still-learning");
    if (feedbackTimerRef.current) clearTimeout(feedbackTimerRef.current);
    feedbackTimerRef.current = setTimeout(() => {
      setFeedback(null);
      goNext();
    }, 400);
  }

  function restartSession() {
    setKnownIds(new Set());
    setPos(0);
    setIsFlipped(false);
    setFeedback(null);
    setHintVisible(false);
  }

  if (isComplete) {
    return (
      <CompletionScreen
        total={deck.length}
        setTitle={setTitle}
        setId={setId}
        onRestart={restartSession}
      />
    );
  }

  if (!currentCard) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#fffaf5]">
        <p className="text-sm font-bold text-slate-400">Tidak ada kartu.</p>
      </div>
    );
  }

  const progress = cardSequence.length > 0 ? ((safePos) / cardSequence.length) * 100 : 0;
  const knownCount = knownIds.size;
  const stillLearningCount = cardSequence.length - (isFlipped ? 0 : 0);

  return (
    <div className="min-h-screen bg-[#fffaf5] flex flex-col">
      {showOptions && (
        <OptionsModal
          settings={settings}
          onChange={(partial) => setSettings((s) => ({ ...s, ...partial }))}
          onClose={() => setShowOptions(false)}
        />
      )}

      {/* Topbar */}
      <div className="sticky top-0 z-10 bg-[#fffaf5]/80 backdrop-blur-sm border-b border-slate-200/50">
        <div className="max-w-3xl mx-auto px-4 h-14 flex items-center justify-between gap-4">
          <Link
            href="/flashcards"
            className="flex items-center gap-1.5 text-sm font-black text-slate-600 hover:text-slate-900 transition"
          >
            <IconArrowLeft />
            <span className="hidden sm:inline">Flashcard</span>
          </Link>

          <div className="flex-1 text-center">
            <h1 className="text-sm font-black text-slate-900 truncate">{setTitle}</h1>
            <p className="text-[10px] font-bold text-slate-400">
              {safePos + 1} / {cardSequence.length}
            </p>
          </div>

          <div className="flex items-center gap-1">
            <button
              onClick={toggleShuffle}
              title="Acak (S)"
              className={`flex h-9 w-9 items-center justify-center rounded-xl transition ${
                isShuffled
                  ? "text-[#F97316] bg-orange-50"
                  : "text-slate-400 hover:bg-slate-100 hover:text-slate-700"
              }`}
            >
              <IconShuffle />
            </button>
            <button
              onClick={() => setAutoplayActive((v) => !v)}
              title="Autoplay (P)"
              disabled={settings.autoplaySpeed === 0}
              className={`flex h-9 w-9 items-center justify-center rounded-xl transition disabled:opacity-30 ${
                autoplayActive
                  ? "text-[#F97316] bg-orange-50"
                  : "text-slate-400 hover:bg-slate-100 hover:text-slate-700"
              }`}
            >
              {autoplayActive ? <IconPause /> : <IconPlay />}
            </button>
            <button
              onClick={() => setShowOptions(true)}
              title="Opsi (O)"
              className="flex h-9 w-9 items-center justify-center rounded-xl text-slate-400 hover:bg-slate-100 hover:text-slate-700 transition"
            >
              <IconSettings />
            </button>
          </div>
        </div>

        {/* Progress bar */}
        <div className="h-1 bg-slate-100">
          <div
            className="h-full bg-[#F97316] transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Track progress stats */}
      {settings.trackProgress && (
        <div className="max-w-3xl mx-auto px-4 pt-3 flex items-center gap-3">
          <span className="rounded-xl bg-emerald-50 px-3 py-1 text-xs font-black text-emerald-600">
            ✓ Tahu: {knownCount}
          </span>
          <span className="rounded-xl bg-orange-50 px-3 py-1 text-xs font-black text-[#F97316]">
            ↺ Belajar: {cardSequence.length - knownCount > 0 ? cardSequence.length : 0}
          </span>
        </div>
      )}

      {/* Card */}
      <div className="flex-1 flex items-center justify-center px-4 py-8">
        <div className="w-full max-w-2xl">
          <div
            className="flashcard-scene w-full cursor-pointer select-none"
            style={{ height: "320px" }}
            onClick={flipCard}
          >
            <div className={`flashcard-card w-full h-full relative ${isFlipped ? "is-flipped" : ""} ${
              feedback === "know"
                ? "ring-4 ring-emerald-400 ring-offset-4 rounded-3xl"
                : feedback === "still-learning"
                ? "ring-4 ring-[#F97316] ring-offset-4 rounded-3xl"
                : ""
            }`}>
              {/* Front */}
              <div className="flashcard-face absolute inset-0 rounded-3xl bg-white shadow-[0_20px_60px_rgba(127,64,15,0.1)] flex flex-col items-center justify-center p-8">
                {(settings.showHint || hintVisible) && !isFlipped && (
                  <div className="absolute top-4 left-4 rounded-xl bg-orange-50 px-3 py-1">
                    <span className="text-xs font-black tracking-widest text-[#F97316]">
                      {hint}
                    </span>
                  </div>
                )}
                <div className="flex flex-col items-center justify-center gap-3 text-center w-full">
                  <span className={`font-black leading-tight text-slate-900 break-words ${
                    front?.isLarge ? "text-5xl sm:text-7xl" : "text-xl sm:text-2xl"
                  }`}>
                    {front?.main ?? "—"}
                  </span>
                  {front?.sub && (
                    <span className="text-base font-bold text-slate-400">{front.sub}</span>
                  )}
                </div>
                {currentCard.audioUrl && (
                  <button
                    className="absolute bottom-4 right-4 flex h-9 w-9 items-center justify-center rounded-xl text-slate-300 hover:text-[#F97316] hover:bg-orange-50 transition"
                    onClick={(e) => {
                      e.stopPropagation();
                      if (currentCard.audioUrl) playAudio(currentCard.audioUrl);
                    }}
                  >
                    <IconAudio />
                  </button>
                )}
                <span className="absolute bottom-4 left-1/2 -translate-x-1/2 text-[10px] font-bold text-slate-300">
                  Space / klik untuk balik
                </span>
              </div>

              {/* Back */}
              <div className="flashcard-face flashcard-back absolute inset-0 rounded-3xl bg-white shadow-[0_20px_60px_rgba(127,64,15,0.1)] flex flex-col items-center justify-center p-8">
                {(settings.showHint || hintVisible) && isFlipped && (
                  <div className="absolute top-4 left-4 rounded-xl bg-orange-50 px-3 py-1">
                    <span className="text-xs font-black tracking-widest text-[#F97316]">
                      {hint}
                    </span>
                  </div>
                )}
                <div className="flex flex-col items-center justify-center gap-3 text-center w-full">
                  <span className={`font-black leading-tight text-slate-900 break-words ${
                    back?.isLarge ? "text-5xl sm:text-7xl" : "text-xl sm:text-2xl"
                  }`}>
                    {back?.main ?? "—"}
                  </span>
                  {back?.sub && (
                    <span className="text-base font-bold text-slate-400">{back.sub}</span>
                  )}
                </div>
                {currentCard.audioUrl && (
                  <button
                    className="absolute bottom-4 right-4 flex h-9 w-9 items-center justify-center rounded-xl text-slate-300 hover:text-[#F97316] hover:bg-orange-50 transition"
                    onClick={(e) => {
                      e.stopPropagation();
                      if (currentCard.audioUrl) playAudio(currentCard.audioUrl);
                    }}
                  >
                    <IconAudio />
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Track progress buttons */}
          {settings.trackProgress && isFlipped && (
            <div className="mt-4 grid grid-cols-2 gap-3">
              <button
                onClick={markStillLearning}
                className="flex items-center justify-center gap-2 rounded-2xl border-2 border-[#F97316]/30 bg-orange-50 py-3.5 text-sm font-black text-[#F97316] hover:bg-orange-100 transition active:scale-95"
              >
                ↺ Masih Belajar
                <span className="text-xs opacity-60 font-semibold">[2]</span>
              </button>
              <button
                onClick={markKnow}
                className="flex items-center justify-center gap-2 rounded-2xl border-2 border-emerald-200 bg-emerald-50 py-3.5 text-sm font-black text-emerald-600 hover:bg-emerald-100 transition active:scale-95"
              >
                ✓ Tahu
                <span className="text-xs opacity-60 font-semibold">[1]</span>
              </button>
            </div>
          )}

          {/* Nav */}
          <div className="mt-6 flex items-center justify-between">
            <button
              onClick={goPrev}
              disabled={safePos === 0}
              className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-slate-600 shadow-sm border border-slate-200 hover:border-slate-300 hover:shadow transition disabled:opacity-30 active:scale-95"
            >
              <IconArrowLeft />
            </button>
            <span className="text-sm font-black text-slate-400">
              {safePos + 1} / {cardSequence.length}
            </span>
            <button
              onClick={goNext}
              disabled={safePos === cardSequence.length - 1}
              className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-slate-600 shadow-sm border border-slate-200 hover:border-slate-300 hover:shadow transition disabled:opacity-30 active:scale-95"
            >
              <IconArrowRight />
            </button>
          </div>

          {/* Keyboard hints */}
          <div className="mt-5 flex flex-wrap items-center justify-center gap-3 text-[10px] font-bold text-slate-300">
            <span>← → Navigasi</span>
            <span>· Space Balik</span>
            <span>· S Acak</span>
            <span>· H Hint</span>
            <span>· O Opsi</span>
            <span>· P Autoplay</span>
          </div>
        </div>
      </div>
    </div>
  );
}
