"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSession } from "next-auth/react";
import { trpc } from "@/lib/trpc/client";
import type { MigiiTheoryItem, MigiiTheoryType } from "@/lib/jlpt/theory";

// ─── Types ───────────────────────────────────────────────────────────────────

interface FlashcardSessionProps {
  allItems: MigiiTheoryItem[];
  level: string;
  levelLabel: string;
  type: MigiiTheoryType;
  unit: number | null;
}

type FrontFace = "term" | "definition";

interface Settings {
  frontFace: FrontFace;
  trackProgress: boolean;
  showHint: boolean;
  autoPlayAudio: boolean;
  autoplaySpeed: number; // seconds per side, 0 = off
  starredOnly: boolean;
}

interface CardFace {
  main: string;
  mainHtml: string | null;
  sub: string | undefined;
  isLarge: boolean;
  audioUrl: string | undefined;
}

// ─── Helpers ─────────────────────────────────────────────────────────────────

function getCardFaces(
  item: MigiiTheoryItem,
  frontFace: FrontFace
): { front: CardFace; back: CardFace } {
  let termMain: string;
  let termMainHtml: string | null = null;
  let termSub: string | undefined;

  if (item.type === "kanji") {
    termMain = item.kanji || item.title;
  } else if (item.type === "javi") {
    termMain = item.word || item.title;
    termSub = item.reading;
  } else {
    termMain = item.title;
    termMainHtml = item.titleHtml || null;
  }

  const term: CardFace = {
    main: termMain,
    mainHtml: termMainHtml,
    sub: termSub,
    isLarge: item.type !== "grammar",
    audioUrl: item.audioUrl,
  };

  const def: CardFace = {
    main: item.meaning || "—",
    mainHtml: null,
    sub: item.type === "kanji" ? item.reading : undefined,
    isLarge: false,
    audioUrl: item.audioUrl,
  };

  return frontFace === "term"
    ? { front: term, back: def }
    : { front: def, back: term };
}

function hintText(text: string): string {
  if (!text) return "___";
  return text[0] + "___";
}

function playAudio(url: string) {
  try {
    const audio = new Audio(url);
    void audio.play();
  } catch {
    // ignore
  }
}

// ─── Auth gate ────────────────────────────────────────────────────────────────

function useAuthGate() {
  const pathname = usePathname();
  const [ready, setReady] = useState(false);
  const { data: session, status } = useSession();

  useEffect(() => {
    if (status === "loading") return;
    if (!session) {
      window.location.replace(`/login?next=${encodeURIComponent(pathname)}`);
      return;
    }
    const u = session.user as any;
    const role = u?.role;
    const allowedMenus: string[] = u?.allowedMenus || [];
    const accessExpirationDate = u?.accessExpirationDate as string | undefined;
    const isExpired = accessExpirationDate
      ? new Date() > new Date(accessExpirationDate)
      : false;
    if (role !== "admin" && (isExpired || !allowedMenus.includes("theory"))) {
      window.location.replace(
        `/access-denied${isExpired ? "?expired=true" : ""}`
      );
      return;
    }
    setReady(true);
  }, [session, status, pathname]);

  return ready;
}

// ─── Icons ────────────────────────────────────────────────────────────────────

function IconArrowLeft({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.3} d="M15 19l-7-7 7-7" />
    </svg>
  );
}

function IconArrowRight({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.3} d="M9 5l7 7-7 7" />
    </svg>
  );
}

function IconStar({ filled }: { filled: boolean }) {
  return (
    <svg className="h-5 w-5" fill={filled ? "currentColor" : "none"} viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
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
  return (
    <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
      <path d="M5 3l14 9-14 9V3z" />
    </svg>
  );
}

function IconPause() {
  return (
    <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
      <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
    </svg>
  );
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

function IconClose() {
  return (
    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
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

function IconFlipCard() {
  return (
    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M7 16V4m0 0L3 8m4-4l4 4M17 8v12m0 0l4-4m-4 4l-4-4" />
    </svg>
  );
}

// ─── Options Modal ────────────────────────────────────────────────────────────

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
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm animate-modal-backdrop-in"
      onClick={onClose}
    >
      <div
        className="w-full max-w-sm rounded-3xl bg-white p-6 shadow-2xl animate-modal-panel-in mx-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-black text-slate-950">Opsi Flashcard</h2>
          <button
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-xl text-slate-400 hover:bg-slate-100 hover:text-slate-700 transition"
          >
            <IconClose />
          </button>
        </div>

        <div className="mt-5 space-y-5">
          {/* Front face */}
          <div>
            <p className="text-[11px] font-black uppercase tracking-[0.14em] text-slate-400">
              Kartu depan menampilkan
            </p>
            <div className="mt-2 grid grid-cols-2 gap-2">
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
                      ? "bg-[#08AFA2] text-white shadow-[0_8px_20px_rgba(8,175,162,0.2)]"
                      : "bg-slate-50 text-slate-600 hover:bg-slate-100"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          {/* Toggle options */}
          {(
            [
              [
                "trackProgress",
                "Track Progress",
                "Tandai Tahu / Masih Belajar per kartu",
              ],
              [
                "showHint",
                "Tampilkan Hint",
                "Petunjuk huruf pertama jawaban",
              ],
              [
                "autoPlayAudio",
                "Putar Audio Otomatis",
                "Putar audio saat kartu dibalik",
              ],
              [
                "starredOnly",
                "Hanya Kartu Bintang",
                "Pelajari hanya kartu yang dibintangi",
              ],
            ] as const
          ).map(([key, label, desc]) => (
            <div key={key} className="flex items-center justify-between gap-4">
              <div className="min-w-0">
                <p className="text-sm font-black text-slate-950">{label}</p>
                <p className="mt-0.5 text-xs font-bold text-slate-400">{desc}</p>
              </div>
              <button
                onClick={() =>
                  onChange({ [key]: !settings[key] } as Partial<Settings>)
                }
                className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full transition-colors ${
                  settings[key] ? "bg-[#08AFA2]" : "bg-slate-200"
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
            <p className="text-[11px] font-black uppercase tracking-[0.14em] text-slate-400">
              Kecepatan Autoplay (per sisi)
            </p>
            <div className="mt-2 grid grid-cols-4 gap-2">
              {([0, 2, 4, 6] as const).map((s) => (
                <button
                  key={s}
                  onClick={() => onChange({ autoplaySpeed: s })}
                  className={`rounded-2xl px-3 py-2.5 text-xs font-black transition ${
                    settings.autoplaySpeed === s
                      ? "bg-[#08AFA2] text-white"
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

// ─── Completion Screen ────────────────────────────────────────────────────────

function CompletionScreen({
  total,
  levelLabel,
  type,
  onRestart,
  onBack,
}: {
  total: number;
  levelLabel: string;
  type: MigiiTheoryType;
  onRestart: () => void;
  onBack: () => void;
}) {
  const typeLabel =
    type === "kanji"
      ? "Kanji"
      : type === "javi"
      ? "Kosakata"
      : "Tata Bahasa";

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#fffaf5] px-4">
      <div className="w-full max-w-md rounded-3xl bg-white p-10 text-center shadow-[0_20px_60px_rgba(127,64,15,0.08)]">
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#08AFA2]/10">
          <svg
            className="h-10 w-10 text-[#08AFA2]"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
        </div>
        <h1 className="mt-6 text-2xl font-black text-slate-950">
          Semua Kartu Dikuasai!
        </h1>
        <p className="mt-2 text-sm font-bold text-slate-500">
          Kamu sudah mempelajari {total} kartu {levelLabel} {typeLabel}
        </p>
        <div className="mt-8 grid grid-cols-2 gap-3">
          <button
            onClick={onRestart}
            className="flex items-center justify-center gap-2 rounded-2xl bg-[#08AFA2] px-5 py-3.5 text-sm font-black text-white shadow-[0_12px_26px_rgba(8,175,162,0.22)] transition hover:bg-[#078f86] active:scale-95"
          >
            <IconRepeat /> Ulangi
          </button>
          <button
            onClick={onBack}
            className="flex items-center justify-center gap-2 rounded-2xl bg-slate-100 px-5 py-3.5 text-sm font-black text-slate-700 transition hover:bg-slate-200 active:scale-95"
          >
            <IconArrowLeft /> Kembali
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Face Content ─────────────────────────────────────────────────────────────

function FaceContent({
  face,
  showHint,
  hintFace,
}: {
  face: CardFace;
  showHint: boolean;
  hintFace: CardFace;
}) {
  return (
    <div className="flex w-full flex-col items-center justify-center text-center gap-3">
      {showHint && (
        <div className="rounded-2xl bg-orange-50 px-4 py-1.5">
          <span className="text-sm font-black tracking-widest text-[#F97316]">
            {hintText(hintFace.main)}
          </span>
        </div>
      )}
      {face.mainHtml ? (
        <div
          className={`theory-rich-title font-black leading-tight text-slate-950 ${
            face.isLarge ? "text-5xl sm:text-7xl" : "text-xl sm:text-2xl"
          }`}
          dangerouslySetInnerHTML={{ __html: face.mainHtml }}
        />
      ) : (
        <span
          className={`font-black leading-tight text-slate-950 break-words ${
            face.isLarge ? "text-5xl sm:text-7xl" : "text-xl sm:text-2xl"
          }`}
        >
          {face.main}
        </span>
      )}
      {face.sub && (
        <span className="text-base font-bold text-slate-400 sm:text-lg">
          {face.sub}
        </span>
      )}
    </div>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────

export default function FlashcardSession({
  allItems,
  level,
  levelLabel,
  type,
  unit,
}: FlashcardSessionProps) {
  const authReady = useAuthGate();
  const levelId = level as "n1" | "n2" | "n3" | "n4" | "n5";
  const typeId = type as "kanji" | "javi" | "grammar";
  const utils = trpc.useUtils();

  const { data: bookmarkedIds = [] } = trpc.theory.getBookmarkedIds.useQuery(
    { level: levelId, type: typeId },
    { enabled: authReady }
  );
  const bookmarkedSet = useMemo(() => new Set(bookmarkedIds), [bookmarkedIds]);

  const toggleBookmarkMut = trpc.theory.toggleBookmark.useMutation({
    onSuccess: () =>
      void utils.theory.getBookmarkedIds.invalidate({
        level: levelId,
        type: typeId,
      }),
  });

  // ── Settings ───────────────────────────────────────────────────────────────
  const [settings, setSettings] = useState<Settings>({
    frontFace: "term",
    trackProgress: false,
    showHint: false,
    autoPlayAudio: false,
    autoplaySpeed: 0,
    starredOnly: false,
  });

  // ── Deck / shuffle ─────────────────────────────────────────────────────────
  const [isShuffled, setIsShuffled] = useState(false);
  const [deckOrder, setDeckOrder] = useState<number[]>([]);

  // ── Navigation ─────────────────────────────────────────────────────────────
  const [pos, setPos] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [hintVisible, setHintVisible] = useState(false);
  const [feedback, setFeedback] = useState<"know" | "still-learning" | null>(
    null
  );

  // ── Track progress ─────────────────────────────────────────────────────────
  const [knownIds, setKnownIds] = useState(new Set<string>());
  const [stillLearningIds, setStillLearningIds] = useState(new Set<string>());

  // ── UI ─────────────────────────────────────────────────────────────────────
  const [showOptions, setShowOptions] = useState(false);
  const [autoplayActive, setAutoplayActive] = useState(false);

  const feedbackTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const prevCardIdRef = useRef<string | null>(null);
  const cardSeqLenRef = useRef(0);

  // ── Derived ────────────────────────────────────────────────────────────────
  const typeLabel =
    type === "kanji"
      ? "Kanji"
      : type === "javi"
      ? "Kosakata"
      : "Tata Bahasa";

  const unitLabel =
    unit !== null ? `Pelajaran ${unit}` : "Semua Pelajaran";

  const baseItems = useMemo(
    () =>
      unit !== null ? allItems.filter((i) => i.unit === unit) : allItems,
    [allItems, unit]
  );

  const filteredItems = useMemo(
    () =>
      settings.starredOnly
        ? baseItems.filter((i) => bookmarkedSet.has(i.id))
        : baseItems,
    [baseItems, settings.starredOnly, bookmarkedSet]
  );

  const deck = useMemo<MigiiTheoryItem[]>(() => {
    if (!isShuffled || deckOrder.length !== filteredItems.length)
      return filteredItems;
    return deckOrder
      .map((i) => filteredItems[i])
      .filter(Boolean) as MigiiTheoryItem[];
  }, [filteredItems, isShuffled, deckOrder]);

  const cardSequence = useMemo(
    () =>
      settings.trackProgress
        ? deck.filter((c) => !knownIds.has(c.id))
        : deck,
    [deck, settings.trackProgress, knownIds]
  );

  const safePos = Math.min(pos, Math.max(0, cardSequence.length - 1));
  const currentCard = cardSequence[safePos] ?? null;
  const isComplete =
    settings.trackProgress &&
    deck.length > 0 &&
    cardSequence.length === 0;
  const isStarred = currentCard ? bookmarkedSet.has(currentCard.id) : false;

  // Keep ref in sync for stable callbacks
  useEffect(() => {
    cardSeqLenRef.current = cardSequence.length;
  }, [cardSequence.length]);

  // Clamp pos when sequence shrinks
  useEffect(() => {
    setPos((p) => Math.min(p, Math.max(0, cardSequence.length - 1)));
  }, [cardSequence.length]);

  // Reset flip/hint when card changes
  useEffect(() => {
    if (currentCard && currentCard.id !== prevCardIdRef.current) {
      prevCardIdRef.current = currentCard.id;
      setIsFlipped(false);
      setHintVisible(false);
    }
  }, [currentCard]);

  // ── Handlers ───────────────────────────────────────────────────────────────

  const handleFlip = useCallback(() => {
    if (!currentCard) return;
    setIsFlipped((prev) => {
      const next = !prev;
      if (next && settings.autoPlayAudio && currentCard.audioUrl) {
        playAudio(currentCard.audioUrl);
      }
      return next;
    });
    setHintVisible(false);
  }, [currentCard, settings.autoPlayAudio]);

  const handleNext = useCallback(() => {
    const len = cardSeqLenRef.current;
    if (!len) return;
    setPos((p) => (p + 1) % len);
    setIsFlipped(false);
    setHintVisible(false);
  }, []);

  const handlePrev = useCallback(() => {
    const len = cardSeqLenRef.current;
    if (!len) return;
    setPos((p) => (p - 1 + len) % len);
    setIsFlipped(false);
    setHintVisible(false);
  }, []);

  const scheduleAdvance = useCallback(
    (isKnow: boolean) => {
      if (feedbackTimerRef.current) clearTimeout(feedbackTimerRef.current);
      feedbackTimerRef.current = setTimeout(() => {
        setFeedback(null);
        setIsFlipped(false);
        setHintVisible(false);
        if (!isKnow || !settings.trackProgress) {
          // In TP + know: card removed from sequence, safePos auto-clamps
          // In TP + still-learning or normal mode: advance
          const len = cardSeqLenRef.current;
          if (len) setPos((p) => (p + 1) % len);
        }
      }, 600);
    },
    [settings.trackProgress]
  );

  const handleKnow = useCallback(() => {
    if (!currentCard || !isFlipped) return;
    setFeedback("know");
    if (settings.trackProgress) {
      setKnownIds((prev) => new Set([...prev, currentCard.id]));
    }
    scheduleAdvance(true);
  }, [currentCard, isFlipped, settings.trackProgress, scheduleAdvance]);

  const handleStillLearning = useCallback(() => {
    if (!currentCard || !isFlipped) return;
    setFeedback("still-learning");
    setStillLearningIds((prev) => new Set([...prev, currentCard.id]));
    scheduleAdvance(false);
  }, [currentCard, isFlipped, scheduleAdvance]);

  const handleStar = useCallback(() => {
    if (!currentCard) return;
    toggleBookmarkMut.mutate({ itemId: currentCard.id });
  }, [currentCard, toggleBookmarkMut]);

  const handleToggleShuffle = useCallback(() => {
    if (!isShuffled) {
      const order = filteredItems.map((_, i) => i);
      for (let i = order.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [order[i], order[j]] = [order[j], order[i]];
      }
      setDeckOrder(order);
      setIsShuffled(true);
    } else {
      setIsShuffled(false);
      setDeckOrder([]);
    }
    setPos(0);
    setIsFlipped(false);
    setHintVisible(false);
  }, [isShuffled, filteredItems]);

  const handleRestart = useCallback(() => {
    setKnownIds(new Set());
    setStillLearningIds(new Set());
    setPos(0);
    setIsFlipped(false);
    setHintVisible(false);
    setFeedback(null);
  }, []);

  const handleUpdateSettings = useCallback((partial: Partial<Settings>) => {
    setSettings((prev) => {
      const next = { ...prev, ...partial };
      if (partial.trackProgress === true && !prev.trackProgress) {
        setKnownIds(new Set());
        setStillLearningIds(new Set());
        setPos(0);
        setIsFlipped(false);
      }
      return next;
    });
  }, []);

  // ── Keyboard shortcuts ─────────────────────────────────────────────────────

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || showOptions) return;
      switch (e.key) {
        case " ":
          e.preventDefault();
          handleFlip();
          break;
        case "ArrowRight":
          e.preventDefault();
          handleNext();
          break;
        case "ArrowLeft":
          e.preventDefault();
          handlePrev();
          break;
        case "d":
        case "D":
          handleKnow();
          break;
        case "t":
        case "T":
          handleStillLearning();
          break;
        case "s":
        case "S":
          handleStar();
          break;
        case "h":
        case "H":
          handleToggleShuffle();
          break;
        case "a":
        case "A":
          if (currentCard?.audioUrl) playAudio(currentCard.audioUrl);
          break;
        case "p":
        case "P":
          setAutoplayActive((v) => !v);
          break;
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [
    showOptions,
    handleFlip,
    handleNext,
    handlePrev,
    handleKnow,
    handleStillLearning,
    handleStar,
    handleToggleShuffle,
    currentCard,
  ]);

  // ── Autoplay ───────────────────────────────────────────────────────────────

  useEffect(() => {
    if (!autoplayActive || !settings.autoplaySpeed) return;
    const timer = setTimeout(() => {
      if (!isFlipped) {
        setIsFlipped(true);
        if (settings.autoPlayAudio && currentCard?.audioUrl)
          playAudio(currentCard.audioUrl);
      } else {
        setIsFlipped(false);
        const len = cardSeqLenRef.current;
        if (len) setPos((p) => (p + 1) % len);
      }
    }, settings.autoplaySpeed * 1000);
    return () => clearTimeout(timer);
  }, [
    autoplayActive,
    settings.autoplaySpeed,
    settings.autoPlayAudio,
    isFlipped,
    pos,
    currentCard,
  ]);

  // Cleanup
  useEffect(
    () => () => {
      if (feedbackTimerRef.current) clearTimeout(feedbackTimerRef.current);
    },
    []
  );

  // ── Render: guards ─────────────────────────────────────────────────────────

  if (!authReady) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#fffaf5]">
        <div className="flex flex-col items-center gap-3">
          <div className="h-9 w-9 animate-spin rounded-full border-4 border-orange-100 border-t-[#F97316]" />
          <span className="text-xs font-black uppercase tracking-[0.16em] text-slate-400">
            Memuat...
          </span>
        </div>
      </div>
    );
  }

  if (isComplete) {
    return (
      <CompletionScreen
        total={deck.length}
        levelLabel={levelLabel}
        type={type}
        onRestart={handleRestart}
        onBack={() => window.history.back()}
      />
    );
  }

  if (!currentCard || cardSequence.length === 0) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-[#fffaf5] px-4">
        <p className="text-lg font-black text-slate-500">
          {settings.starredOnly
            ? "Tidak ada kartu bintang."
            : "Tidak ada kartu."}
        </p>
        {settings.starredOnly && (
          <button
            onClick={() => handleUpdateSettings({ starredOnly: false })}
            className="rounded-2xl bg-[#08AFA2] px-6 py-3 text-sm font-black text-white shadow-[0_12px_26px_rgba(8,175,162,0.22)] transition hover:bg-[#078f86] active:scale-95"
          >
            Tampilkan Semua Kartu
          </button>
        )}
      </div>
    );
  }

  // ── Render: main ───────────────────────────────────────────────────────────

  const { front, back } = getCardFaces(currentCard, settings.frontFace);
  const progressPct =
    deck.length > 0
      ? settings.trackProgress
        ? (knownIds.size / deck.length) * 100
        : ((safePos + 1) / cardSequence.length) * 100
      : 0;

  const frontLabel =
    settings.frontFace === "term" ? "Istilah (JP)" : "Definisi (ID)";
  const backLabel =
    settings.frontFace === "term" ? "Definisi (ID)" : "Istilah (JP)";

  return (
    <div className="flex min-h-screen flex-col bg-[#fffaf5]">
      {showOptions && (
        <OptionsModal
          settings={settings}
          onChange={handleUpdateSettings}
          onClose={() => setShowOptions(false)}
        />
      )}

      {/* Top bar */}
      <header className="flex h-14 shrink-0 items-center justify-between border-b border-orange-100/20 bg-white/90 px-4 backdrop-blur-xl sm:px-6">
        <Link
          href={`/theory/${level}/${type}${unit !== null ? `?unit=${unit}` : ""}`}
          className="flex items-center gap-2 text-sm font-black text-slate-600 transition hover:text-[#F97316]"
        >
          <IconArrowLeft className="h-4 w-4" />
          <span className="hidden sm:inline">
            {levelLabel} {typeLabel} / {unitLabel}
          </span>
          <span className="sm:hidden">Kembali</span>
        </Link>

        <span className="text-[11px] font-black uppercase tracking-[0.18em] text-slate-400">
          Flashcard
        </span>

        <div className="flex items-center gap-1">
          <button
            onClick={() => setAutoplayActive((v) => !v)}
            title={
              autoplayActive ? "Hentikan autoplay (P)" : "Autoplay (P)"
            }
            className={`flex h-9 w-9 items-center justify-center rounded-xl transition ${
              autoplayActive
                ? "bg-[#08AFA2] text-white"
                : "text-slate-400 hover:bg-slate-100 hover:text-slate-700"
            }`}
          >
            {autoplayActive ? <IconPause /> : <IconPlay />}
          </button>
          <button
            onClick={() => setShowOptions(true)}
            title="Opsi"
            className="flex h-9 w-9 items-center justify-center rounded-xl text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
          >
            <IconSettings />
          </button>
        </div>
      </header>

      {/* Main */}
      <main className="flex flex-1 flex-col items-center px-4 py-6 sm:px-6 sm:py-8">
        <div className="w-full max-w-3xl">

          {/* Progress bar */}
          <div className="relative h-1.5 overflow-hidden rounded-full bg-slate-200">
            <div
              className="absolute inset-y-0 left-0 rounded-full bg-[#08AFA2] transition-all duration-500"
              style={{ width: `${progressPct}%` }}
            />
          </div>

          {/* Counter + toolbar */}
          <div className="mt-3 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <span className="text-sm font-black text-slate-500">
                {settings.trackProgress
                  ? `${knownIds.size} / ${deck.length} dikuasai`
                  : `${safePos + 1} / ${cardSequence.length}`}
              </span>
              {settings.trackProgress && stillLearningIds.size > 0 && (
                <span className="rounded-full bg-orange-50 px-2.5 py-0.5 text-[11px] font-black text-[#F97316]">
                  {stillLearningIds.size} masih belajar
                </span>
              )}
            </div>

            <div className="flex items-center gap-1">
              {currentCard.audioUrl && (
                <button
                  onClick={() => playAudio(currentCard.audioUrl!)}
                  title="Putar audio (A)"
                  className="flex h-9 w-9 items-center justify-center rounded-xl text-slate-300 transition hover:bg-slate-100 hover:text-[#08AFA2]"
                >
                  <IconAudio />
                </button>
              )}
              <button
                onClick={handleStar}
                title={isStarred ? "Hapus bintang (S)" : "Bintangi (S)"}
                className={`flex h-9 w-9 items-center justify-center rounded-xl transition ${
                  isStarred
                    ? "text-[#F97316]"
                    : "text-slate-300 hover:text-[#F97316]"
                }`}
              >
                <IconStar filled={isStarred} />
              </button>
              <button
                onClick={handleToggleShuffle}
                title={isShuffled ? "Urutan normal (H)" : "Acak kartu (H)"}
                className={`flex h-9 w-9 items-center justify-center rounded-xl transition ${
                  isShuffled
                    ? "bg-[#08AFA2]/10 text-[#08AFA2]"
                    : "text-slate-300 hover:text-slate-600"
                }`}
              >
                <IconShuffle />
              </button>
            </div>
          </div>

          {/* Card */}
          <div
            className="flashcard-scene mt-4 cursor-pointer"
            onClick={handleFlip}
            role="button"
            tabIndex={0}
            aria-label={isFlipped ? "Kartu dibalik — klik untuk kembali" : "Klik untuk membalik kartu"}
            onKeyDown={(e) => e.key === "Enter" && handleFlip()}
          >
            <div
              className={`flashcard-card relative h-[260px] sm:h-[340px] w-full ${
                isFlipped ? "is-flipped" : ""
              }`}
            >
              {/* Front */}
              <div className="flashcard-face absolute inset-0 flex flex-col items-center justify-center rounded-3xl border border-orange-100/20 bg-white p-8 shadow-[0_20px_60px_rgba(127,64,15,0.06)]">
                {feedback && (
                  <div
                    className={`absolute inset-0 rounded-3xl transition-opacity ${
                      feedback === "know"
                        ? "bg-[#08AFA2]/15"
                        : "bg-[#F97316]/15"
                    }`}
                  />
                )}
                <FaceContent
                  face={front}
                  showHint={settings.showHint && hintVisible && !isFlipped}
                  hintFace={back}
                />
                <div className="absolute bottom-4 left-0 right-0 flex justify-center">
                  <span className="text-[11px] font-black uppercase tracking-[0.12em] text-slate-300">
                    {frontLabel} · Space untuk balik
                  </span>
                </div>
              </div>

              {/* Back */}
              <div className="flashcard-face flashcard-back absolute inset-0 flex flex-col items-center justify-center rounded-3xl border border-[#08AFA2]/20 bg-white p-8 shadow-[0_20px_60px_rgba(8,175,162,0.06)]">
                {feedback && (
                  <div
                    className={`absolute inset-0 rounded-3xl transition-opacity ${
                      feedback === "know"
                        ? "bg-[#08AFA2]/15"
                        : "bg-[#F97316]/15"
                    }`}
                  />
                )}
                <FaceContent face={back} showHint={false} hintFace={front} />
                <div className="absolute bottom-4 left-0 right-0 flex justify-center">
                  <span className="text-[11px] font-black uppercase tracking-[0.12em] text-[#08AFA2]/40">
                    {backLabel}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Hint toggle */}
          {settings.showHint && !isFlipped && (
            <div className="mt-3 flex justify-center">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setHintVisible((v) => !v);
                }}
                className="rounded-full bg-orange-50 px-4 py-1.5 text-xs font-black text-[#F97316] shadow-[0_4px_12px_rgba(249,115,22,0.18)] transition hover:bg-orange-100 hover:shadow-[0_6px_16px_rgba(249,115,22,0.24)] active:scale-95"
              >
                {hintVisible ? "Sembunyikan hint" : "Tampilkan hint"}
              </button>
            </div>
          )}

          {/* Navigation */}
          <div className="mt-5 flex items-center justify-between gap-4">
            <button
              onClick={handlePrev}
              aria-label="Kartu sebelumnya"
              className="flex h-12 w-12 items-center justify-center rounded-2xl border border-orange-100/30 bg-white text-slate-500 shadow-sm transition hover:border-[#08AFA2]/30 hover:text-[#08AFA2] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#08AFA2]"
            >
              <IconArrowLeft />
            </button>

            <button
              onClick={handleFlip}
              className="flex items-center gap-2 rounded-2xl bg-white px-5 py-3 text-sm font-black text-slate-600 shadow-sm border border-orange-100/30 transition hover:border-[#08AFA2]/30 hover:text-[#08AFA2] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#08AFA2]"
            >
              <IconFlipCard />
              {isFlipped ? "Tampilkan depan" : "Balik kartu"}
            </button>

            <button
              onClick={handleNext}
              aria-label="Kartu berikutnya"
              className="flex h-12 w-12 items-center justify-center rounded-2xl border border-orange-100/30 bg-white text-slate-500 shadow-sm transition hover:border-[#08AFA2]/30 hover:text-[#08AFA2] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#08AFA2]"
            >
              <IconArrowRight />
            </button>
          </div>

          {/* Know / Still Learning */}
          <div className="mt-4 grid grid-cols-2 gap-3">
            <button
              onClick={handleStillLearning}
              disabled={!isFlipped}
              className={`flex h-14 items-center justify-center gap-2 rounded-2xl text-sm font-black transition active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] ${
                feedback === "still-learning"
                  ? "bg-[#F97316] text-white shadow-[0_12px_30px_rgba(249,115,22,0.3)]"
                  : "border-2 border-[#F97316]/30 bg-orange-50 text-[#F97316] hover:bg-orange-100"
              }`}
            >
              <span className="text-base leading-none">✗</span>
              <span>Masih Belajar</span>
              <kbd className="rounded bg-orange-100/60 px-1.5 py-0.5 text-[10px] font-black">
                T
              </kbd>
            </button>
            <button
              onClick={handleKnow}
              disabled={!isFlipped}
              className={`flex h-14 items-center justify-center gap-2 rounded-2xl text-sm font-black transition active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#08AFA2] ${
                feedback === "know"
                  ? "bg-[#08AFA2] text-white shadow-[0_12px_30px_rgba(8,175,162,0.3)]"
                  : "border-2 border-[#08AFA2]/30 bg-[#08AFA2]/5 text-[#08AFA2] hover:bg-[#08AFA2]/10"
              }`}
            >
              <span className="text-base leading-none">✓</span>
              <span>Tahu</span>
              <kbd className="rounded bg-[#08AFA2]/10 px-1.5 py-0.5 text-[10px] font-black">
                D
              </kbd>
            </button>
          </div>

          {/* Keyboard shortcut legend */}
          <div className="mt-5 flex flex-wrap justify-center gap-x-5 gap-y-1.5">
            {[
              ["Space", "Balik"],
              ["← →", "Navigasi"],
              ["D", "Tahu"],
              ["T", "Masih Belajar"],
              ["S", "Bintang"],
              ["H", "Acak"],
              ["A", "Audio"],
              ["P", "Autoplay"],
            ].map(([key, label]) => (
              <span key={key} className="text-[11px] font-bold text-slate-300">
                <kbd className="font-black text-slate-400">{key}</kbd> {label}
              </span>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
