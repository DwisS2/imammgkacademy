"use client";

import { Children, type CSSProperties, type ReactNode, useEffect, useRef, useState } from "react";
import Image from "next/image";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import {
  AcademicCapIcon,
  ArrowRightIcon,
  ArrowPathIcon,
  BookOpenIcon,
  ChartBarIcon,
  BriefcaseIcon,
  BuildingStorefrontIcon,
  ChatBubbleLeftRightIcon,
  ChevronDownIcon,
  ClipboardDocumentListIcon,
  PaperClipIcon,
  SparklesIcon,
  SpeakerWaveIcon,
  StopIcon,
  ClockIcon,
  UserIcon,
  ArrowsPointingInIcon,
  ArrowsPointingOutIcon,
} from "@heroicons/react/24/outline";
import { trpc } from "@/lib/trpc/client";
import { consumeValidatedAnswerStream } from "@/lib/ai/stream-protocol";
import { normalizeTutorCitationDisplay } from "@/lib/ai/tutor-runtime";
import {
  tutorContextLabel,
  tutorSuggestions,
  type TutorContextLike,
  type TutorPageContext,
} from "@/lib/ai/tutor-context";
import type { PracticePayload, SpeechSegment } from "@/lib/ai/agent/contracts";
import {
  changeTutorTextSize,
  tutorTextSizePx,
  type TutorPanelMode,
  type TutorTextSize,
} from "@/lib/ai/tutor-panel";

type Citation = {
  chunkId: string;
  rank: number;
  quotedSpan?: string;
  sourceTitle?: string;
  sourceHref?: string | null;
  page?: number | null;
  timestampSeconds?: number | null;
};
type ChatLine = {
  id?: string;
  role: "user" | "assistant";
  text: string;
  messageId?: string;
  citations?: Citation[];
  practice?: PracticePayload;
  speechSegments?: SpeechSegment[];
};
type LocalAttachment = {
  localId: string;
  name: string;
  previewUrl: string;
  file?: File;
  attachmentId?: string;
  status: "uploading" | "ready" | "error";
  error?: string;
};
type ChatState =
  | "idle"
  | "loading"
  | "timeout"
  | "rate_limit"
  | "token_limit"
  | "provider_unavailable"
  | "feature_disabled"
  | "content_not_eligible"
  | "active_exam"
  | "error";
type KnowledgeModule =
  | "theory"
  | "jlpt_practice"
  | "jlpt_mock"
  | "kaigo"
  | "mogi"
  | "flashcard"
  | "video"
  | "kokushi";
type TutorMode = "tutor" | "practice" | "conversation" | "review";
type PracticeDifficulty = "Mudah" | "Sedang" | "Sulit";
type ConversationScenario =
  "cafe" | "konbini" | "introduction" | "workplace" | "free";
type ConversationCorrection = "ringan" | "normal" | "detail";
type ConversationRatio = "sedikit" | "seimbang" | "penuh";

const japaneseRunPattern =
  /[\u3040-\u30ff\u3400-\u4dbf\u4e00-\u9fff々〆ヵ]+(?:[（(][^）)]*[）)])?(?:[ー・、。！？…「」『』【】]*)/g;

function japaneseTextParts(text: string) {
  const parts: Array<{ text: string; japanese: boolean }> = [];
  let lastIndex = 0;
  for (const match of text.matchAll(japaneseRunPattern)) {
    const index = match.index ?? 0;
    if (index > lastIndex)
      parts.push({ text: text.slice(lastIndex, index), japanese: false });
    parts.push({ text: match[0], japanese: true });
    lastIndex = index + match[0].length;
  }
  if (lastIndex < text.length)
    parts.push({ text: text.slice(lastIndex), japanese: false });
  return parts;
}

function speechTextForJapaneseRun(
  text: string,
  speechSegments?: SpeechSegment[],
) {
  const structured = speechSegments?.find((segment) =>
    text.includes(segment.japanese),
  );
  if (structured?.reading) return structured.reading;
  const reading = /[（(]([^）)]+)[）)]/.exec(text)?.[1];
  return (reading ?? text).replace(/[（）()「」『』【】]/g, "").trim();
}

function speechTextForAnswer(text: string, speechSegments?: SpeechSegment[]) {
  const structured = speechSegments
    ?.map((segment) => segment.reading || segment.japanese)
    .filter(Boolean)
    .join("。 ");
  if (structured) return structured;

  return japaneseTextParts(normalizeTutorCitationDisplay(text))
    .filter((part) => part.japanese)
    .map((part) => part.text)
    .join("。 ");
}

let stopActiveSpeech: (() => void) | undefined;

function japaneseFallbackAudioUrl(text: string) {
  return `https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=ja&q=${encodeURIComponent(text.slice(0, 200))}`;
}

function formatExamStart(value?: string | Date | null) {
  if (!value) return "—";
  return new Intl.DateTimeFormat("id-ID", {
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(value));
}

function formatExamProgress(answered?: number | null, total?: number | null) {
  if (typeof answered !== "number" || typeof total !== "number") return "—";
  return `${answered} / ${total} soal`;
}

function formatExamRemaining(exam: {
  time_limit_seconds?: number | null;
  time_spent_seconds?: number | null;
}) {
  if (!exam.time_limit_seconds) return "Tidak dibatasi";
  const remaining = Math.max(
    0,
    exam.time_limit_seconds - (exam.time_spent_seconds ?? 0),
  );
  const minutes = Math.floor(remaining / 60);
  return minutes > 0 ? `${minutes} menit` : `${remaining} detik`;
}

function JapaneseSpeechButton({
  text,
  rate,
  label,
}: {
  text: string;
  rate: number;
  label: string;
}) {
  const [status, setStatus] = useState<
    "idle" | "playing" | "unsupported" | "error"
  >("idle");
  const cancelledRef = useRef(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  function speak() {
    const synthesis = window.speechSynthesis;
    if (status === "playing") {
      cancelledRef.current = true;
      synthesis?.cancel();
      audioRef.current?.pause();
      audioRef.current = null;
      setStatus("idle");
      if (stopActiveSpeech) stopActiveSpeech = undefined;
      return;
    }
    stopActiveSpeech?.();
    cancelledRef.current = false;
    const finish = () => {
      audioRef.current = null;
      setStatus("idle");
      if (stopActiveSpeech === stop) stopActiveSpeech = undefined;
    };
    const fail = () => {
      audioRef.current = null;
      if (!cancelledRef.current) setStatus("error");
      if (stopActiveSpeech === stop) stopActiveSpeech = undefined;
    };
    const stop = () => {
      cancelledRef.current = true;
      synthesis?.cancel();
      audioRef.current?.pause();
      audioRef.current = null;
      finish();
    };
    const playNativeSpeech = () => {
      if (!synthesis || typeof window.SpeechSynthesisUtterance !== "function") {
        fail();
        return;
      }
      const utterance = new window.SpeechSynthesisUtterance(text);
      utterance.lang = "ja-JP";
      utterance.rate = rate;
      const japaneseVoice =
        synthesis
          .getVoices()
          .find((voice) => voice.lang.toLowerCase() === "ja-jp") ??
        synthesis
          .getVoices()
          .find((voice) => voice.lang.toLowerCase().startsWith("ja"));
      if (japaneseVoice) utterance.voice = japaneseVoice;
      utterance.onend = finish;
      utterance.onerror = fail;
      synthesis.cancel();
      synthesis.resume();
      setStatus("playing");
      synthesis.speak(utterance);
    };
    const playFallbackAudio = () => {
      const audio = new Audio(japaneseFallbackAudioUrl(text));
      audio.preload = "auto";
      audio.volume = 1;
      audio.muted = false;
      audio.setAttribute("playsinline", "true");
      audio.playbackRate = rate;
      audio.onended = finish;
      audio.onerror = playNativeSpeech;
      audioRef.current = audio;
      setStatus("playing");
      audio.load();
      void audio.play().catch(fail);
    };
    stopActiveSpeech = stop;
    // Start the real audio request directly. Native speech is only a fallback;
    // this avoids browsers that expose speechSynthesis but silently fail Japanese voices.
    playFallbackAudio();
  }

  return (
    <button
      type="button"
      onClick={speak}
      title={
        status === "unsupported" || status === "error"
          ? "Audio Jepang tidak tersedia di browser ini."
          : `${label} ${rate === 1 ? "normal" : "pelan"}`
      }
      aria-label={
        status === "unsupported" || status === "error"
          ? "Audio Jepang tidak tersedia di browser ini."
          : `${label} ${rate === 1 ? "normal" : "pelan"}`
      }
      className={`inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-[10px] font-black transition ${status === "playing" ? "bg-orange-100 text-orange-700" : status === "error" || status === "unsupported" ? "text-rose-500" : "text-slate-400 hover:bg-orange-50 hover:text-orange-700"}`}
    >
      {status === "playing" ? (
        <StopIcon className="h-3 w-3" aria-hidden="true" />
      ) : (
        <SpeakerWaveIcon className="h-3 w-3" aria-hidden="true" />
      )}
      {status === "playing"
        ? "Berhenti"
        : status === "unsupported" || status === "error"
          ? "Coba lagi"
          : label}
    </button>
  );
}

function renderJapaneseChildren(children: ReactNode) {
  return Children.toArray(children).flatMap((child, childIndex) => {
    if (typeof child !== "string") return child;
    return japaneseTextParts(child).map((part, partIndex) =>
      part.japanese ? (
        <span key={`${childIndex}-${partIndex}`} className="whitespace-nowrap">
          {part.text}
        </span>
      ) : (
        part.text
      ),
    );
  });
}

function TutorAnswerText({
  text,
  speechSegments,
}: {
  text: string;
  speechSegments?: SpeechSegment[];
}) {
  const speechText = speechTextForAnswer(text, speechSegments);

  const rendered = normalizeTutorCitationDisplay(text)
    .split(/(\[\d+\])/g)
    .map((part, index) => {
      const marker = /^\[(\d+)\]$/.exec(part);
      return marker ? (
        <sup
          key={`${part}-${index}`}
          aria-label={`Sumber ${marker[1]}`}
          className="mx-0.5 inline-flex h-4 min-w-4 translate-y-[-0.15em] items-center justify-center rounded-md bg-orange-100 px-1 text-[9px] font-black leading-none text-orange-700"
        >
          {marker[1]}
        </sup>
      ) : (
        <ReactMarkdown
          key={`${part}-${index}`}
          remarkPlugins={[remarkGfm]}
          components={{
            p: ({ children }) => <>{renderJapaneseChildren(children)}</>,
            li: ({ children }) => <li>{renderJapaneseChildren(children)}</li>,
            blockquote: ({ children }) => (
              <blockquote>
                {renderJapaneseChildren(children)}
              </blockquote>
            ),
            strong: ({ children }) => (
              <strong className="font-black text-slate-950">
                {renderJapaneseChildren(children)}
              </strong>
            ),
            em: ({ children }) => (
              <em>{renderJapaneseChildren(children)}</em>
            ),
          }}
        >
          {part}
        </ReactMarkdown>
      );
    });

  return (
    <>
      {speechText ? (
        <div className="mb-3 flex items-center justify-end gap-2 border-b border-orange-100 pb-2">
          <span className="text-[10px] font-bold text-slate-400">
            Dengarkan teks Jepang
          </span>
          <JapaneseSpeechButton text={speechText} rate={1} label="Dengarkan" />
        </div>
      ) : null}
      {rendered}
    </>
  );
}

function TutorMascot() {
  return (
    <div
      className="relative mx-auto h-44 w-56 sm:h-52 sm:w-64"
      aria-hidden="true"
    >
      <Image
        src="/images/mascot/robot.png"
        alt="Maskot Tutor AI"
        fill
        sizes="(max-width: 640px) 220px, 260px"
        className="object-contain drop-shadow-[0_18px_22px_rgba(234,88,12,0.24)]"
        priority
      />
      <div className="hidden">
        <div className="absolute inset-5 rounded-full bg-orange-200/40 blur-2xl" />
        <div className="absolute left-1/2 top-0 h-8 w-8 -translate-x-1/2 rounded-full bg-orange-500 shadow-[0_5px_14px_rgba(234,88,12,0.35)]" />
        <div className="absolute left-1/2 top-6 h-10 w-1 -translate-x-1/2 rounded-full bg-orange-300" />
        <div className="absolute left-1/2 top-10 h-32 w-48 -translate-x-1/2 rounded-[42%] border-4 border-orange-200 bg-gradient-to-b from-white to-orange-50 shadow-[0_18px_30px_-12px_rgba(234,88,12,0.45)] sm:h-36 sm:w-56">
          <div className="absolute left-1/2 top-7 h-20 w-36 -translate-x-1/2 rounded-[42%] bg-[#211b1a] shadow-inner sm:h-24 sm:w-40">
            <div className="absolute left-8 top-8 h-3 w-5 rounded-full border-[3px] border-orange-100 border-b-0 sm:left-9 sm:top-9" />
            <div className="absolute right-8 top-8 h-3 w-5 rounded-full border-[3px] border-orange-100 border-b-0 sm:right-9 sm:top-9" />
            <div className="absolute bottom-5 left-1/2 h-4 w-8 -translate-x-1/2 rounded-b-full border-b-[3px] border-orange-100 sm:bottom-6" />
          </div>
          <div className="absolute -left-4 top-12 h-12 w-5 rounded-full bg-orange-500 shadow-md" />
          <div className="absolute -right-4 top-12 h-12 w-5 rounded-full bg-orange-500 shadow-md" />
        </div>
        <span className="absolute left-2 top-24 text-3xl text-orange-400">
          ✦
        </span>
        <span className="absolute right-1 top-20 text-2xl text-amber-400">
          ✦
        </span>
      </div>
    </div>
  );
}

function PromptGlyph({ index }: { index: number }) {
  const Icon =
    index === 1
      ? ChatBubbleLeftRightIcon
      : index === 2
        ? ClipboardDocumentListIcon
        : BookOpenIcon;
  return <Icon className="h-6 w-6" aria-hidden="true" />;
}

function ConversationGlyph({ index }: { index: number }) {
  const Icon =
    [
      BuildingStorefrontIcon,
      BuildingStorefrontIcon,
      UserIcon,
      BriefcaseIcon,
      SparklesIcon,
    ][index] ?? ChatBubbleLeftRightIcon;
  return <Icon className="h-6 w-6" aria-hidden="true" />;
}

const promptCardMeta = [
  {
    icon: "▤",
    tone: "orange",
    subtitle: "Ringkasan konsep dan penjelasan mudah",
  },
  { icon: "•••", tone: "green", subtitle: "Contoh penggunaan dalam kalimat" },
  { icon: "☷", tone: "purple", subtitle: "Latihan untuk memahami materi ini" },
] as const;

const practicePromptMeta = [
  { subtitle: "5 soal campuran sesuai levelmu" },
  { subtitle: "Partikel dan pola kalimat" },
  { subtitle: "Arti dan penggunaan kata" },
  { subtitle: "Bacaan, arti, dan konteks" },
  { subtitle: "Soal dari materi yang sering salah" },
] as const;

const conversationScenarios: Array<{
  id: ConversationScenario;
  label: string;
  description: string;
}> = [
  { id: "cafe", label: "Kafe", description: "Memesan makanan dan minuman" },
  {
    id: "konbini",
    label: "Konbini",
    description: "Belanja dan bertanya harga",
  },
  {
    id: "introduction",
    label: "Perkenalan diri",
    description: "Kenalan dan bicara tentang diri",
  },
  {
    id: "workplace",
    label: "Tempat kerja",
    description: "Percakapan sehari-hari di kantor",
  },
  {
    id: "free",
    label: "Percakapan bebas",
    description: "Ngobrol tentang topik pilihanmu",
  },
];

const conversationPromptMeta = [
  { subtitle: "Memesan makanan dan minuman" },
  { subtitle: "Belanja dan bertanya harga" },
  { subtitle: "Kenalan dan bicara tentang diri" },
  { subtitle: "Percakapan sehari-hari di kantor" },
  { subtitle: "Ngobrol tentang topik pilihanmu" },
] as const;

function conversationSuggestions() {
  return conversationScenarios.map((scenario) => scenario.label);
}

const reviewPromptMeta = [
  { subtitle: "Soal yang pernah kamu jawab salah" },
  { subtitle: "Kosakata atau kanji yang jarang diulang" },
  { subtitle: "Area dengan akurasi terendah" },
  { subtitle: "Review singkat sekitar 10 menit" },
] as const;

function reviewSuggestions() {
  return [
    "Review kesalahan terakhir",
    "Review materi mulai terlupa",
    "Review topik terlemah",
    "Mulai review cepat hari ini",
  ];
}

function ReviewGlyph({ index }: { index: number }) {
  const Icon =
    [ArrowPathIcon, ClockIcon, ChartBarIcon, SparklesIcon][index] ??
    ArrowPathIcon;
  return <Icon className="h-6 w-6" aria-hidden="true" />;
}

function practiceSuggestions(context?: TutorContextLike) {
  if (context) {
    const label = tutorContextLabel(context);
    return [
      `Mulai 5 soal dari ${label}`,
      "Latihan bacaan dan arti kanji ini",
      "Latihan penggunaan dalam kalimat",
    ];
  }
  return [
    "Latihan JLPT campuran",
    "Latihan grammar N5",
    "Latihan kosakata",
    "Latihan kanji",
    "Latihan topik yang sering salah",
  ];
}

function tutorPromptSubtitle(
  context: TutorContextLike | undefined,
  index: number,
) {
  if (!context)
    return (
      [
        "Grammar, kanji, atau kosakata",
        "Lihat penggunaan yang natural",
        "Arti, grammar, dan fungsi tiap kata",
      ][index] ?? promptCardMeta[index]?.subtitle
    );
  const material =
    `${context.materialType ?? ""} ${context.material ?? ""} ${context.itemTitle ?? ""}`.toLowerCase();
  if (material.includes("kanji"))
    return [
      "Arti, penggunaan, dan nuansanya",
      "Contoh sederhana sesuai levelmu",
      "Mnemonic dan asosiasi sederhana",
    ][index];
  if (
    material.includes("grammar") ||
    material.includes("bunpou") ||
    material.includes("pola")
  )
    return [
      "Pahami fungsi dan bentuknya",
      "Contoh sederhana sesuai levelmu",
      "Lihat perbedaan penggunaannya",
    ][index];
  if (
    material.includes("vocab") ||
    material.includes("kosakata") ||
    material.includes("tango")
  )
    return [
      "Arti, nuansa, dan situasinya",
      "Contoh penggunaan yang natural",
      "Bandingkan kata yang mirip",
    ][index];
  return [
    "Ringkasan konsep dan penjelasan mudah",
    "Contoh penggunaan dalam kalimat",
    "Arti, grammar, dan fungsi tiap kata",
  ][index];
}

function errorState(status: number, code?: string): ChatState {
  if (code === "token_limit") return "token_limit";
  if (code === "timeout" || status === 504) return "timeout";
  if (status === 429) return "rate_limit";
  if (code === "provider_unavailable" || code === "global_budget_exceeded")
    return "provider_unavailable";
  if (code === "feature_disabled" || code === "not_entitled")
    return "feature_disabled";
  if (code === "content_not_eligible") return "content_not_eligible";
  if (code === "active_exam") return "active_exam";
  return "error";
}

export function AiChatPanel({
  feature = "tutor",
  context,
  attachmentIds,
  onClose,
  panelMode = "compact",
  isMobile = false,
  onToggleSize,
  initialMessage,
}: {
  feature?: "tutor" | "ask_question";
  context?: {
    module: KnowledgeModule;
    sourceId?: string;
    attemptType?: string;
    attemptId?: string;
    questionId?: string;
    level?: string;
    materialType?: string;
    unit?: string;
    itemTitle?: string;
  } & Partial<Omit<TutorPageContext, "level">> & { level?: string };
  attachmentIds?: string[];
  onClose?: () => void;
  panelMode?: TutorPanelMode;
  isMobile?: boolean;
  onToggleSize?: () => void;
  initialMessage?: string;
}) {
  const capabilities = trpc.ai.getCapabilities.useQuery();
  const cancelActiveExam = trpc.ai.cancelActiveExam.useMutation({
    onSuccess: () => {
      setCancelConfirmOpen(false);
      void capabilities.refetch();
    },
  });
  const feedback = trpc.ai.submitFeedback.useMutation();
  const [feedbackTarget, setFeedbackTarget] = useState<string | null>(null);
  const [feedbackIssue, setFeedbackIssue] = useState("");
  const [feedbackDetails, setFeedbackDetails] = useState("");
  const feedbackIssues = [
    "Jawaban salah",
    "Kurang jelas",
    "Tidak relevan",
    "Bahasa tidak natural",
    "Terlalu panjang",
    "Lainnya",
  ];
  const [message, setMessage] = useState(initialMessage ?? "");
  const [lastQuestion, setLastQuestion] = useState("");
  const [lines, setLines] = useState<ChatLine[]>([]);
  const [conversationId, setConversationId] = useState<string>();
  const [state, setState] = useState<ChatState>("idle");
  const [mode, setMode] = useState<TutorMode>("tutor");
  const [practiceSession, setPracticeSession] = useState<{
    totalQuestions: number;
    currentQuestion: number;
    correct: number;
    wrong: number;
    attempts: number;
    answers: Array<{ question: string; answer: string; correct?: boolean }>;
  }>({
    totalQuestions: 5,
    currentQuestion: 0,
    correct: 0,
    wrong: 0,
    attempts: 0,
    answers: [],
  });
  const [practiceSetup, setPracticeSetup] = useState<{
    topic: string;
    difficulty?: PracticeDifficulty;
  }>();
  const [activePracticeQuestion, setActivePracticeQuestion] =
    useState<PracticePayload>();
  const [conversationSetup, setConversationSetup] = useState<{
    scenario: ConversationScenario;
    correction: ConversationCorrection;
    ratio: ConversationRatio;
  }>({ scenario: "free", correction: "normal", ratio: "seimbang" });
  const [conversationFinished, setConversationFinished] = useState(false);
  const [contextDismissed, setContextDismissed] = useState(false);
  const [cancelConfirmOpen, setCancelConfirmOpen] = useState(false);
  const [agentSuggestions, setAgentSuggestions] = useState<
    Array<{ id: string; label: string; description?: string; href?: string }>
  >([]);
  const [attachments, setAttachments] = useState<LocalAttachment[]>([]);
  const [textSize, setTextSize] = useState<TutorTextSize>("normal");
  const [contextCollapsed, setContextCollapsed] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const conversationEndRef = useRef<HTMLDivElement>(null);
  const enabled = capabilities.data?.features.find(
    (item) => item.feature === feature,
  )?.enabled;
  const visibleContext = contextDismissed ? undefined : context;

  useEffect(() => {
    const saved = window.localStorage.getItem("kaigolearn:tutor-text-size");
    if (saved === "small" || saved === "normal" || saved === "large") setTextSize(saved);
  }, []);

  function adjustTextSize(direction: "increase" | "decrease") {
    const next = changeTutorTextSize(textSize, direction);
    setTextSize(next);
    window.localStorage.setItem("kaigolearn:tutor-text-size", next);
  }

  useEffect(() => {
    const textarea = textareaRef.current;
    if (!textarea) return;
    textarea.style.height = "auto";
    textarea.style.height = `${Math.min(textarea.scrollHeight, 96)}px`;
    textarea.style.overflowY = textarea.scrollHeight > 96 ? "auto" : "hidden";
  }, [message]);

  function submitNegativeFeedback(messageId: string) {
    feedback.mutate(
      {
        messageId,
        rating: 1,
        reason:
          [feedbackIssue, feedbackDetails.trim()].filter(Boolean).join(" · ") ||
          "Dilaporkan dari percakapan",
        consentToShare: true,
      },
      {
        onSuccess: () => {
          setFeedbackTarget(null);
          setFeedbackIssue("");
          setFeedbackDetails("");
        },
      },
    );
  }

  function changeMode(nextMode: TutorMode) {
    if (nextMode === mode) return;
    setMode(nextMode);
    setLines([]);
    setConversationId(undefined);
    setMessage("");
    setState("idle");
    setLastQuestion("");
    setAgentSuggestions([]);
    setPracticeSetup(undefined);
    setActivePracticeQuestion(undefined);
    setConversationFinished(false);
    setPracticeSession({
      totalQuestions: 5,
      currentQuestion: 0,
      correct: 0,
      wrong: 0,
      attempts: 0,
      answers: [],
    });
  }

  function resetConversationSession() {
    setLines([]);
    setConversationId(undefined);
    setMessage("");
    setLastQuestion("");
    setAgentSuggestions([]);
    setConversationFinished(false);
    setState("idle");
  }

  function practiceConversationMistakes() {
    changeMode("practice");
    setPracticeSetup({ topic: "Kesalahan dari percakapan" });
  }

  function practiceTutorFollowup() {
    changeMode("practice");
    setPracticeSetup({ topic: "Latihan dari penjelasan Tutor" });
  }

  useEffect(() => {
    setContextDismissed(false);
  }, [
    context?.sourceId,
    context?.lessonId,
    context?.itemTitle,
    context?.questionId,
  ]);

  async function uploadFile(file: File, replaceId?: string) {
    const allowed = ["image/jpeg", "image/png", "image/webp"].includes(
      file.type,
    );
    const localId = replaceId ?? crypto.randomUUID();
    if (!allowed || file.size > 5 * 1024 * 1024) {
      setAttachments((current) =>
        replaceId
          ? current.map((item) =>
              item.localId === localId
                ? {
                    ...item,
                    file,
                    status: "error",
                    error: allowed
                      ? "Ukuran gambar maksimal 5 MB."
                      : "Gunakan JPEG, PNG, atau WebP.",
                  }
                : item,
            )
          : [
              ...current,
              {
                localId,
                name: file.name,
                file,
                previewUrl: "",
                status: "error",
                error: allowed
                  ? "Ukuran gambar maksimal 5 MB."
                  : "Gunakan JPEG, PNG, atau WebP.",
              },
            ],
      );
      return;
    }
    const previewUrl = URL.createObjectURL(file);
    setAttachments((current) =>
      replaceId
        ? current.map((item) =>
            item.localId === localId
              ? {
                  ...item,
                  file,
                  previewUrl,
                  status: "uploading",
                  error: undefined,
                }
              : item,
          )
        : [
            ...current,
            { localId, name: file.name, file, previewUrl, status: "uploading" },
          ],
    );
    const form = new FormData();
    form.append("file", file);
    try {
      const response = await fetch("/api/ai/attachments", {
        method: "POST",
        body: form,
      });
      const payload = (await response.json()) as {
        attachmentId?: string;
        error?: string;
      };
      if (!response.ok || !payload.attachmentId)
        throw new Error(payload.error ?? "Upload gambar gagal.");
      setAttachments((current) =>
        current.map((item) =>
          item.localId === localId
            ? { ...item, attachmentId: payload.attachmentId, status: "ready" }
            : item,
        ),
      );
    } catch (error) {
      setAttachments((current) =>
        current.map((item) =>
          item.localId === localId
            ? {
                ...item,
                status: "error",
                error:
                  error instanceof Error
                    ? error.message
                    : "Upload gambar gagal.",
              }
            : item,
        ),
      );
    }
  }

  function removeAttachment(localId: string) {
    setAttachments((current) => {
      const item = current.find((candidate) => candidate.localId === localId);
      if (item?.previewUrl) URL.revokeObjectURL(item.previewUrl);
      return current.filter((candidate) => candidate.localId !== localId);
    });
  }

  useEffect(() => {
    conversationEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [lines, state]);

  async function send(
    retryQuestion?: string,
    conversationOverride?: Partial<{
      scenario: ConversationScenario;
      correction: ConversationCorrection;
      ratio: ConversationRatio;
    }>,
  ) {
    const question = retryQuestion ?? message.trim();
    if (
      !question ||
      state === "loading" ||
      attachments.some((item) => item.status !== "ready")
    )
      return;
    setLastQuestion(question);
    const finishingConversation =
      mode === "conversation" &&
      question.startsWith("Akhiri sesi percakapan ini");
    const isPracticeAnswer = question.startsWith("Jawaban saya");
    if (mode === "practice" && !retryQuestion) {
      setPracticeSession((current) => ({
        ...current,
        currentQuestion: isPracticeAnswer
          ? current.currentQuestion
          : Math.min(current.totalQuestions, current.currentQuestion + 1),
        attempts: isPracticeAnswer ? current.attempts + 1 : current.attempts,
        answers: isPracticeAnswer
          ? [
              ...current.answers,
              {
                question: current.currentQuestion
                  ? `Soal ${current.currentQuestion}`
                  : "Soal latihan",
                answer: question,
              },
            ]
          : current.answers,
      }));
    }
    if (!retryQuestion)
      setLines((current) => [...current, { role: "user", text: question }]);
    setMessage("");
    setState("loading");
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 20_000);
    const currentQuestionContext = activePracticeQuestion?.prompt
      ? `\nCURRENT QUESTION: ${JSON.stringify({ prompt: activePracticeQuestion.prompt, options: activePracticeQuestion.options, questionNumber: activePracticeQuestion.questionNumber, totalQuestions: activePracticeQuestion.totalQuestions })}`
      : "";
    const conversationTranscript =
      mode === "conversation" && lines.length && question.length <= 2_400
        ? `\nCONVERSATION TRANSCRIPT (most recent turns):\n${lines
            .slice(-8)
            .map(
              (line) =>
                `${line.role === "assistant" ? "AI" : "USER"}: ${line.text}`,
            )
            .join("\n")
            .slice(-1_400)}`
        : "";
    const tutorTranscript =
      mode === "tutor" && lines.length && question.length <= 2_400
        ? `\nRECENT TUTOR CONTEXT:\n${lines
            .slice(-4)
            .map(
              (line) =>
                `${line.role === "assistant" ? "AI" : "USER"}: ${line.text}`,
            )
            .join("\n")
            .slice(-1_200)}`
        : "";
    const agentQuestion =
      mode === "practice"
        ? `[PRACTICE SESSION: topik ${practiceSetup?.topic ?? "sesuai permintaan user"}; tingkat ${practiceSetup?.difficulty ?? "sesuai level learner"}; soal ${Math.max(1, practiceSession.currentQuestion)} dari ${practiceSession.totalQuestions}; benar ${practiceSession.correct}; salah ${practiceSession.wrong}]${currentQuestionContext}\nUSER MESSAGE: ${question}`
        : mode === "conversation"
          ? `[CONVERSATION SESSION: scenario ${conversationOverride?.scenario ?? conversationSetup.scenario}; correction ${conversationOverride?.correction ?? conversationSetup.correction}; japanese ratio ${conversationOverride?.ratio ?? conversationSetup.ratio}; level ${visibleContext?.level ?? "sesuai level learner"}]${conversationTranscript}\nCURRENT USER MESSAGE: ${question}`
          : mode === "review"
            ? `[REVIEW SESSION: gunakan learner history, recent mistakes, weakness, dan spaced-review state; bedakan dari soal baru Practice Mode]${tutorTranscript}\nCURRENT USER MESSAGE: ${question}`
            : mode === "tutor"
              ? `${tutorTranscript}\nCURRENT USER MESSAGE: ${question}`
              : question;
    const safeContext = visibleContext?.userAnswer
      ? visibleContext
      : { ...visibleContext, correctAnswer: undefined, explanation: undefined };
    try {
      const useAgentRuntime =
        feature === "tutor" && !attachments.length && !attachmentIds?.length;
      const pageType =
        visibleContext?.pageType === "quiz"
          ? "quiz"
          : visibleContext?.pageType === "jlpt_review"
            ? "review"
            : visibleContext?.pageType === "flashcard"
              ? "flashcard"
              : "lesson";
      const response = await fetch(
        useAgentRuntime ? "/api/ai/agent" : "/api/ai/chat",
        {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify(
            useAgentRuntime
              ? {
                  conversationId,
                  message: agentQuestion,
                  mode,
                  context: {
                    ...safeContext,
                    surface: pageType,
                    route: window.location.pathname,
                    program:
                      visibleContext?.module === "kaigo" ? "Kaigo" : "JLPT",
                  },
                }
              : {
                  conversationId,
                  feature,
                  message: question,
                  context: safeContext,
                  attachmentIds: [
                    ...(attachmentIds ?? []),
                    ...attachments.flatMap((item) =>
                      item.attachmentId ? [item.attachmentId] : [],
                    ),
                  ],
                },
          ),
          signal: controller.signal,
        },
      );
      if (!response.ok) {
        const payload = await response.text();
        const parsed = JSON.parse(payload) as { error?: string };
        setState(errorState(response.status, parsed.error));
        return;
      }
      if (response.headers.get("content-type")?.includes("application/json")) {
        const event = (await response.json()) as {
          answer: string;
          messageId?: string;
          citations?: Citation[];
          conversationId?: string;
          suggestions?: Array<{
            id: string;
            label: string;
            description?: string;
            href?: string;
          }>;
          practice?: PracticePayload;
          speechSegments?: SpeechSegment[];
        };
        setConversationId(event.conversationId);
        if (finishingConversation) setConversationFinished(true);
        if (event.suggestions) setAgentSuggestions(event.suggestions);
        if (event.practice) {
          setActivePracticeQuestion(
            event.practice.status === "complete" ? undefined : event.practice,
          );
          setPracticeSession((current) => ({
            ...current,
            totalQuestions:
              event.practice?.totalQuestions ?? current.totalQuestions,
            currentQuestion:
              event.practice?.questionNumber ?? current.currentQuestion,
          }));
        }
        if (
          event.practice?.status === "feedback" &&
          event.practice.isCorrect != null
        ) {
          setPracticeSession((current) => {
            const lastAnswer = current.answers[current.answers.length - 1];
            if (!lastAnswer || lastAnswer.correct !== undefined) return current;
            return {
              ...current,
              correct: current.correct + (event.practice?.isCorrect ? 1 : 0),
              wrong: current.wrong + (event.practice?.isCorrect ? 0 : 1),
              answers: current.answers.map((answer, index) =>
                index === current.answers.length - 1
                  ? { ...answer, correct: event.practice?.isCorrect }
                  : answer,
              ),
            };
          });
        }
        setLines((current) => [
          ...current,
          {
            role: "assistant",
            text: event.answer,
            messageId: event.messageId,
            citations: event.citations,
            practice: event.practice,
            speechSegments: event.speechSegments,
          },
        ]);
      } else {
        if (!response.body) throw new Error("AI_STREAM_BODY_MISSING");
        const lineId = crypto.randomUUID();
        let streamedText = "";
        setLines((current) => [
          ...current,
          { id: lineId, role: "assistant", text: "" },
        ]);
        const event = await consumeValidatedAnswerStream(
          response.body,
          (delta) => {
            streamedText += delta;
            setLines((current) =>
              current.map((line) =>
                line.id === lineId ? { ...line, text: streamedText } : line,
              ),
            );
          },
        );
        setConversationId(event.conversationId);
        if (finishingConversation) setConversationFinished(true);
        setLines((current) =>
          current.map((line) =>
            line.id === lineId
              ? {
                  ...line,
                  messageId: event.messageId,
                  citations: event.citations,
                }
              : line,
          ),
        );
      }
      setState("idle");
    } catch (error) {
      setState(
        error instanceof DOMException && error.name === "AbortError"
          ? "timeout"
          : "error",
      );
    } finally {
      window.clearTimeout(timeout);
    }
  }

  if (capabilities.isLoading)
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-6 text-sm text-slate-500">
        Memuat Tutor AI…
      </div>
    );
  if (capabilities.error)
    return (
      <div className="rounded-2xl border border-rose-200 bg-rose-50 p-6 text-sm text-rose-700">
        Status Tutor AI gagal dimuat.{" "}
        <button
          type="button"
          className="font-black underline"
          onClick={() => capabilities.refetch()}
        >
          Coba lagi
        </button>
      </div>
    );
  if (!enabled && capabilities.data?.activeExam) {
    const exam = capabilities.data.activeExamInfo;
    return (
      <section className="flex min-h-full w-full flex-col overflow-hidden bg-[#fffdf9] text-slate-950">
        <div className="flex-1 p-3 sm:p-4">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-lg font-black text-amber-900" aria-hidden="true">
              !
            </div>
            <div>
            <p className="text-[10px] font-black uppercase tracking-[0.16em] text-amber-700">
              Tutor sedang dijeda
            </p>
            <h2 className="mt-0.5 text-balance text-xl font-black leading-tight tracking-tight text-slate-950 sm:text-2xl">
              Ada ujian yang masih berlangsung
            </h2>
            <p className="mt-1 max-w-xl text-pretty text-xs leading-5 text-slate-600 sm:text-sm">
              Tutor AI dinonaktifkan selama ujian aktif agar tidak membantu menjawab soal.
            </p>
            </div>
          </div>
          <div className="mt-3 rounded-2xl border border-orange-100 bg-[#fffaf4] p-3 sm:p-4">
            <p className="text-[10px] font-black uppercase tracking-[0.16em] text-orange-700">
              {exam?.label ?? "Ujian aktif"}
            </p>
            <h3 className="mt-1 text-base font-black leading-tight text-slate-950 sm:text-lg">
              {exam?.title ?? "Ujian yang sedang dikerjakan"}
            </h3>
            <dl className="mt-3 grid grid-cols-2 gap-x-3 gap-y-2 text-xs sm:grid-cols-3 sm:text-sm">
              <div>
                <dt className="text-xs font-semibold text-slate-500">Progress</dt>
                <dd className="mt-0.5 font-black tabular-nums text-slate-900">{formatExamProgress(exam?.answered, exam?.total_questions)}</dd>
              </div>
              <div>
                <dt className="text-xs font-semibold text-slate-500">Dimulai</dt>
                <dd className="mt-0.5 font-black tabular-nums text-slate-900">{formatExamStart(exam?.started_at)}</dd>
              </div>
              <div>
                <dt className="text-xs font-semibold text-slate-500">Sisa waktu</dt>
                <dd className="mt-0.5 font-black tabular-nums text-slate-900">{formatExamRemaining(exam ?? {})}</dd>
              </div>
            </dl>
            <div className="mt-3 flex items-center gap-2 border-t border-orange-100 pt-2.5 text-[11px] font-bold text-amber-800 sm:text-xs">
              <span className="h-2 w-2 rounded-full bg-amber-500" aria-hidden="true" />
              Status: Sedang berlangsung
            </div>
          </div>
          <div className="mt-3 flex flex-col items-stretch gap-2 sm:flex-row sm:items-center">
              <a
                href={exam?.href ?? "/"}
                className="inline-flex items-center justify-center rounded-xl bg-slate-950 px-4 py-2.5 text-sm font-black text-white transition hover:bg-slate-800 active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2"
              >
                Lanjutkan ujian
              </a>
              <button type="button" onClick={() => setCancelConfirmOpen(true)} className="text-left text-sm font-bold text-rose-700 underline decoration-rose-200 underline-offset-4 transition hover:text-rose-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500 focus-visible:ring-offset-2 sm:px-2">
                Batalkan ujian
              </button>
          </div>
          <p className="mt-3 text-[11px] font-semibold leading-4 text-slate-500 sm:text-xs">
            Tutor AI akan aktif kembali setelah ujian diselesaikan atau dibatalkan.
          </p>
          {cancelConfirmOpen ? (
            <div className="mt-3 rounded-2xl border border-rose-200 bg-rose-50 p-3" role="dialog" aria-label="Konfirmasi pembatalan ujian">
              <h3 className="font-black text-rose-950">Batalkan ujian?</h3>
              <p className="mt-1 text-sm leading-6 text-rose-800">Progress ujian ini akan dibuang dan tidak dihitung sebagai hasil tryout.</p>
              {cancelActiveExam.error ? <p className="mt-2 text-xs font-bold text-rose-700" role="alert">Ujian gagal dibatalkan. Coba lagi.</p> : null}
              <div className="mt-4 flex flex-wrap justify-end gap-2">
                <button type="button" onClick={() => setCancelConfirmOpen(false)} className="rounded-lg border border-rose-200 bg-white px-3 py-2 text-xs font-black text-rose-900 transition hover:bg-rose-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500 focus-visible:ring-offset-2">Kembali</button>
                <button type="button" disabled={cancelActiveExam.isPending} onClick={() => cancelActiveExam.mutate()} className="rounded-lg bg-rose-700 px-3 py-2 text-xs font-black text-white transition hover:bg-rose-800 disabled:cursor-wait disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500 focus-visible:ring-offset-2">{cancelActiveExam.isPending ? "Membatalkan…" : "Ya, batalkan ujian"}</button>
              </div>
            </div>
          ) : null}
          </div>
      </section>
    );
  }
  if (!enabled)
    return (
      <div className="rounded-2xl border border-amber-200 bg-amber-50 p-6">
        <p className="font-bold text-amber-950">Tutor AI belum tersedia</p>
        <p className="mt-1 text-sm text-amber-800">
          Fitur, paket, provider, atau sumber materi masih menunggu aktivasi
          admin.
        </p>
      </div>
    );

  const isPracticeMode = mode === "practice";
  const isConversationMode = mode === "conversation";
  const isReviewMode = mode === "review";
  const suggestions = isPracticeMode
    ? practiceSuggestions(visibleContext)
    : isConversationMode
      ? conversationSuggestions()
      : isReviewMode
        ? reviewSuggestions()
        : tutorSuggestions(visibleContext);
  const composerPlaceholder =
    mode === "practice"
      ? "Mau latihan topik apa?"
      : mode === "conversation"
        ? "Balas dalam bahasa Jepang..."
        : isReviewMode
          ? "Minta saya review topik tertentu..."
          : visibleContext
            ? "Tanyakan tentang materi ini..."
             : "Tanyakan apa saja tentang bahasa Jepang...";
  const conversationTextSize = panelMode === "fullscreen"
    ? ({ small: 16, normal: 17, large: 18 } as const)[textSize]
    : tutorTextSizePx[textSize];
  return (
    <section className="flex h-full min-h-0 flex-col overflow-hidden bg-[#fffdf9] text-slate-950" style={{ "--tutor-text-size": `${conversationTextSize}px` } as CSSProperties}>
      <header className="tutor-chat-header sticky top-0 z-10 shrink-0 border-b border-orange-100/80 bg-[#fffaf4]/95 px-3 py-3 backdrop-blur sm:px-5 sm:py-3">
        <div className="relative flex items-center gap-3">
          <div
            className="relative flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-[1rem] bg-orange-50 shadow-[0_10px_24px_-12px_rgba(234,88,12,0.35)] sm:h-12 sm:w-12 sm:rounded-[1.1rem]"
            aria-hidden="true"
          >
            <Image
              src="/images/mascot/headrobot.png"
              alt=""
              fill
              sizes="48px"
              className="object-contain"
              priority
            />
          </div>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-base font-black tracking-tight text-slate-950 sm:text-lg">
                Tutor AI
              </h2>
              <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-600 sm:gap-1.5 sm:text-xs">
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-500 shadow-[0_0_0_4px_rgba(16,185,129,0.12)]" />{" "}
                Siap membantu
              </span>
              {panelMode === "expanded" ? <span className="hidden rounded-full bg-orange-100 px-2 py-1 text-[9px] font-black text-orange-700 sm:inline-flex">Mode diperluas</span> : null}
            </div>
          </div>
          <div className="ml-auto flex items-center gap-1">
            <button type="button" onClick={() => adjustTextSize("decrease")} disabled={!lines.length || textSize === "small"} title={lines.length ? "Perkecil teks percakapan" : "Aktif setelah ada percakapan"} aria-label="Perkecil teks percakapan" className="tutor-text-size-control rounded-lg px-2 py-1 text-sm font-black text-slate-500 transition hover:bg-orange-100 hover:text-orange-700 disabled:cursor-not-allowed disabled:opacity-30">A−</button>
            <button type="button" onClick={() => adjustTextSize("increase")} disabled={!lines.length || textSize === "large"} title={lines.length ? "Perbesar teks percakapan" : "Aktif setelah ada percakapan"} aria-label="Perbesar teks percakapan" className="tutor-text-size-control rounded-lg px-2 py-1 text-sm font-black text-slate-500 transition hover:bg-orange-100 hover:text-orange-700 disabled:cursor-not-allowed disabled:opacity-30">A+</button>
            {onToggleSize ? (
              <button type="button" onClick={onToggleSize} title={panelMode === "fullscreen" ? "Kembali ke ukuran sebelumnya" : "Perluas Tutor AI"} aria-label={panelMode === "fullscreen" ? "Kembali ke ukuran sebelumnya" : "Perluas Tutor AI"} className="inline-flex rounded-lg p-2 text-slate-400 transition hover:bg-orange-100 hover:text-slate-700">
                {panelMode === "fullscreen" ? <ArrowsPointingInIcon className="h-4 w-4" aria-hidden="true" /> : <ArrowsPointingOutIcon className="h-4 w-4" aria-hidden="true" />}
              </button>
            ) : null}
            <button
              type="button"
              onClick={onClose}
              title="Tutup Tutor AI"
              aria-label="Tutup Tutor AI"
              className="rounded-lg px-2 py-1 text-lg font-bold text-slate-400 transition hover:bg-orange-100 hover:text-slate-700"
            >
              ×
            </button>
          </div>
        </div>
      </header>
      <div className="tutor-toolbar sticky top-[68px] z-[9] border-b border-orange-100 bg-[#fffaf4] px-3 py-2.5 sm:top-[68px] sm:px-5 sm:py-3" data-context-collapsed={contextCollapsed}>
        <div className="flex items-center justify-between gap-3">
        <p className="text-[9px] font-black uppercase tracking-[0.16em] text-orange-600">
          Sedang dibahas
        </p>
        <button type="button" onClick={() => setContextCollapsed((value) => !value)} title={contextCollapsed ? "Tampilkan konteks dan mode" : "Ciutkan konteks dan mode"} aria-label={contextCollapsed ? "Tampilkan konteks dan mode" : "Ciutkan konteks dan mode"} className="rounded-lg p-1 text-orange-600 transition hover:bg-orange-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"><ChevronDownIcon className={`h-4 w-4 transition-transform ${contextCollapsed ? "-rotate-90" : "rotate-180"}`} aria-hidden="true" /></button>
        </div>
        {contextCollapsed ? (
          <div className="tutor-toolbar-collapsed-summary mt-1 flex min-w-0 items-center justify-between gap-3 rounded-xl border border-orange-100 bg-white/80 px-3 py-2">
            <span className="min-w-0 truncate text-sm font-black text-slate-900">{visibleContext ? tutorContextLabel(visibleContext) : "Tidak ada konteks"}</span>
            <span className="shrink-0 text-xs font-bold text-orange-700">{mode === "tutor" ? "Tutor Mode" : mode === "practice" ? "Practice Mode" : mode === "conversation" ? "Conversation Mode" : "Review Mode"}</span>
          </div>
        ) : null}
        <div className="tutor-toolbar-details tutor-toolbar-context">{visibleContext ? (
          <div className="relative mt-1 flex h-14 items-center justify-between gap-2 overflow-hidden rounded-[1.5rem] border border-orange-200 bg-gradient-to-br from-[#fff8ed] to-white px-4 shadow-[0_10px_30px_-24px_rgba(234,88,12,0.55)] sm:h-14 sm:px-4">
            <span
              className="pointer-events-none absolute -right-1 top-1/2 h-12 w-12 -translate-y-1/2 rounded-full bg-orange-100/70"
              aria-hidden="true"
            />
            <span
              className="pointer-events-none absolute -right-5 top-1/2 h-16 w-16 -translate-y-1/2 rounded-full border-[10px] border-orange-100/60"
              aria-hidden="true"
            />
            <p className="relative min-w-0 truncate text-sm font-black tracking-tight text-slate-900 sm:text-base">
              {tutorContextLabel(visibleContext)}
            </p>
            <button
              type="button"
              title="Hapus konteks"
              aria-label="Hapus konteks"
              onClick={() => setContextDismissed(true)}
              className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-2xl font-light leading-none text-orange-600 transition hover:bg-orange-100 hover:text-orange-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
            >
              ×
            </button>
          </div>
        ) : (
          <div className="mt-1 flex min-h-14 items-center justify-between gap-3 rounded-[1.5rem] border border-orange-200 bg-white px-4 py-2.5 shadow-[0_10px_30px_-24px_rgba(234,88,12,0.4)] sm:min-h-14 sm:px-4">
            <div className="min-w-0">
              <p className="text-sm font-black tracking-tight text-slate-900">
                {isPracticeMode
                  ? "Latihan umum"
                  : isReviewMode
                    ? "Review berdasarkan histori"
                    : "Tidak ada konteks"}
              </p>
              <p className="mt-0.5 truncate text-[11px] font-medium text-slate-500 sm:text-sm">
                {isPracticeMode
                  ? "Pilih topik latihan dari quick action di bawah."
                  : isReviewMode
                    ? "AI akan mencari kesalahan dan materi yang perlu diulang."
                    : isConversationMode
                      ? "Pilih situasi percakapan atau mulai ngobrol bebas."
                      : "Tanya apa saja tentang bahasa Jepang."}
              </p>
            </div>
            {context ? (
              <button
                type="button"
                onClick={() => setContextDismissed(false)}
                className="shrink-0 text-xs font-black text-orange-600 transition hover:text-orange-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 sm:text-sm"
              >
                Gunakan halaman ini
              </button>
            ) : null}
          </div>
        )}</div>
      <div className="tutor-toolbar-details tutor-toolbar-mode flex items-center gap-2 border-b border-orange-100 bg-[#fffaf4] px-3 pb-3 pt-1 sm:block sm:px-5 sm:pb-3">
        <label className="mb-0 block shrink-0 text-xs font-black tracking-tight text-slate-700 sm:mb-2 sm:text-xs sm:uppercase sm:tracking-[0.12em] sm:text-slate-500">
          Mode belajar
        </label>
        <div className="relative min-w-0 flex-1 sm:block">
          <span className="pointer-events-none absolute left-4 top-1/2 z-10 -translate-y-1/2 text-orange-600">
            <AcademicCapIcon className="h-6 w-6" aria-hidden="true" />
          </span>
          <select
            value={mode}
            onChange={(event) => changeMode(event.target.value as TutorMode)}
            className="h-12 w-full appearance-none rounded-[1.15rem] border border-orange-200 bg-white pl-11 pr-10 text-sm font-black text-slate-900 shadow-[0_10px_24px_-20px_rgba(15,23,42,0.7)] outline-none transition hover:border-orange-300 focus:border-orange-400 focus:ring-2 focus:ring-orange-200 sm:h-14 sm:rounded-[1.2rem] sm:pl-12 sm:pr-10 sm:text-base"
          >
            <option value="tutor">Tutor Mode</option>
            <option value="practice">Practice Mode</option>
            <option value="conversation">Conversation Mode</option>
            <option value="review">Review Mode</option>
          </select>
          <span
            className="pointer-events-none absolute right-4 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center text-orange-600 sm:right-5"
            aria-hidden="true"
          >
            <ChevronDownIcon className="h-5 w-5" />
          </span>
        </div>
      </div>
      </div>
      <div
        aria-live="polite"
        className="tutor-conversation flex-1 space-y-4 overflow-y-auto bg-[radial-gradient(circle_at_top_right,rgba(251,146,60,0.08),transparent_32%)] px-3 py-4 sm:space-y-4 sm:px-5 sm:py-4"
      >
        {isPracticeMode && lines.length ? (
          <div className="flex items-center justify-between rounded-xl border border-orange-100 bg-orange-50/70 px-3 py-2 text-xs font-bold text-slate-600">
            <span>Latihan aktif</span>
            <span className="text-orange-700">
              Soal {practiceSession.currentQuestion || 1} dari{" "}
              {practiceSession.totalQuestions}
            </span>
          </div>
        ) : null}
        {isReviewMode && lines.length ? (
          <div className="flex items-center justify-between rounded-xl border border-violet-100 bg-violet-50/70 px-3 py-2 text-xs font-bold text-slate-600">
            <span>Review dari histori belajar</span>
            <span className="text-violet-700">Recall aktif</span>
          </div>
        ) : null}
        {isConversationMode && lines.length ? (
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-orange-100 bg-orange-50/70 px-3 py-2 text-xs font-bold text-slate-600">
            <span>
              {conversationScenarios.find(
                (item) => item.id === conversationSetup.scenario,
              )?.label ?? "Percakapan bebas"}{" "}
              · Koreksi {conversationSetup.correction}
            </span>
            {!conversationFinished ? (
              <div className="flex gap-1.5">
                <button
                  type="button"
                  onClick={() =>
                    void send(
                      "Berikan hint singkat untuk balasan saya, tanpa membocorkan jawaban lengkap.",
                    )
                  }
                  className="rounded-full bg-white px-2.5 py-1 text-orange-700 ring-1 ring-orange-100"
                >
                  Hint
                </button>
                <button
                  type="button"
                  onClick={() =>
                    void send(
                      "Terjemahkan pesan terakhir ke bahasa Indonesia secara singkat, lalu lanjutkan percakapan.",
                    )
                  }
                  className="rounded-full bg-white px-2.5 py-1 text-orange-700 ring-1 ring-orange-100"
                >
                  Terjemahkan
                </button>
                <button
                  type="button"
                  onClick={() =>
                    void send(
                      "Akhiri sesi percakapan ini dan berikan recap singkat: yang sudah bagus, maksimal tiga hal yang perlu diperbaiki, contoh kalimat yang dikoreksi, dan saran latihan berikutnya.",
                    )
                  }
                  className="rounded-full bg-slate-900 px-2.5 py-1 text-white"
                >
                  Selesai
                </button>
              </div>
            ) : (
              <span className="rounded-full bg-slate-900 px-2.5 py-1 text-white">
                Sesi selesai
              </span>
            )}
          </div>
        ) : null}
        {!lines.length ? (
          <div className="tutor-empty-state mx-auto max-w-xl py-2 text-left sm:max-w-none sm:rounded-[1.35rem] sm:border sm:border-orange-100 sm:bg-white/70 sm:p-3">
            <div className="tutor-empty-intro sm:flex sm:items-center sm:gap-3">
              <div className="shrink-0 sm:w-[148px]">
                <div className="scale-[0.78] sm:scale-[0.56]">
                  <TutorMascot />
                </div>
                <div className="mx-auto hidden h-44 w-56 items-center justify-center rounded-full bg-orange-100/70 text-2xl shadow-inner sm:h-52 sm:w-64">
                  ✦
                </div>
              </div>
              <div className="min-w-0 flex-1">
                <h3 className="mt-[-1.5rem] text-balance text-xl font-black tracking-tight text-slate-950 sm:mt-0 sm:text-xl">
                  {isPracticeMode
                    ? "Siap latihan?"
                    : isConversationMode
                      ? "Mau ngobrol tentang apa?"
                      : isReviewMode
                        ? "Apa yang perlu kamu ulang?"
                        : visibleContext
                          ? `Ada yang ingin ditanyakan tentang ${visibleContext.itemTitle ?? visibleContext.material ?? "materi ini"}?`
                          : "Mau belajar apa hari ini?"}
                </h3>
                <p className="mx-auto mt-1 max-w-md text-pretty text-xs leading-5 text-slate-500 sm:mt-1 sm:text-sm sm:leading-5">
                  {isPracticeMode
                    ? "Pilih jenis latihan atau tulis topik yang ingin kamu latih."
                    : isConversationMode
                      ? "Pilih situasi untuk mulai latihan. Kamu bisa salah — Tutor AI akan membantu."
                      : isReviewMode
                        ? "Saya memilih materi berdasarkan riwayat belajar dan kesalahanmu."
                        : visibleContext
                          ? "Pilih bantuan cepat atau tanyakan hal lain tentang materi ini."
                          : "Tanya apa saja tentang bahasa Jepang atau pilih bantuan cepat di bawah."}
                </p>
              </div>
            </div>
            {isConversationMode ? (
              <div className="mt-3 rounded-[1.15rem] border border-orange-100 bg-orange-50/50 p-3">
                <div className="flex flex-wrap items-center gap-2 text-[11px] font-black text-slate-600">
                  <span>Koreksi:</span>
                  {(
                    ["ringan", "normal", "detail"] as ConversationCorrection[]
                  ).map((level) => (
                    <button
                      key={level}
                      type="button"
                      onClick={() =>
                        setConversationSetup((current) => ({
                          ...current,
                          correction: level,
                        }))
                      }
                      className={`rounded-full px-2.5 py-1 capitalize transition ${conversationSetup.correction === level ? "bg-orange-500 text-white" : "bg-white text-slate-500 ring-1 ring-orange-100 hover:text-orange-700"}`}
                    >
                      {level}
                    </button>
                  ))}
                </div>
                <div className="mt-2 flex flex-wrap items-center gap-2 text-[11px] font-black text-slate-600">
                  <span>Bahasa Jepang:</span>
                  {(
                    ["sedikit", "seimbang", "penuh"] as ConversationRatio[]
                  ).map((ratio) => (
                    <button
                      key={ratio}
                      type="button"
                      onClick={() =>
                        setConversationSetup((current) => ({
                          ...current,
                          ratio,
                        }))
                      }
                      className={`rounded-full px-2.5 py-1 capitalize transition ${conversationSetup.ratio === ratio ? "bg-slate-900 text-white" : "bg-white text-slate-500 ring-1 ring-orange-100 hover:text-orange-700"}`}
                    >
                      {ratio}
                    </button>
                  ))}
                </div>
              </div>
            ) : null}
            <div className="mt-4 grid gap-2.5 text-left sm:mt-4 sm:gap-2.5">
              {suggestions.map((question, index) => (
                <button
                  key={question}
                  type="button"
                  onClick={() => {
                    if (isPracticeMode && !lines.length) {
                      setPracticeSetup({ topic: question });
                      return;
                    }
                    if (isConversationMode && !lines.length) {
                      const scenario =
                        conversationScenarios[index] ??
                        conversationScenarios[4];
                      setConversationSetup((current) => ({
                        ...current,
                        scenario: scenario.id,
                      }));
                      setConversationFinished(false);
                      void send(
                        `Mulai role-play percakapan ${scenario.label}. Langsung bicara sebagai lawan bicara dalam bahasa Jepang level ${visibleContext?.level ?? "N5"}. Jangan beri penjelasan panjang; ajukan satu balasan yang harus saya jawab.`,
                        { scenario: scenario.id },
                      );
                      return;
                    }
                    void send(question);
                  }}
                  className="group flex items-center gap-3 rounded-[1.25rem] bg-white px-3.5 py-3 text-left shadow-[0_12px_28px_-22px_rgba(15,23,42,0.55)] ring-1 ring-slate-200/80 transition duration-200 hover:-translate-y-0.5 hover:shadow-[0_18px_32px_-20px_rgba(234,88,12,0.4)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 sm:gap-3 sm:px-4 sm:py-3"
                >
                  <span
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${index === 1 ? "bg-emerald-100 text-emerald-600" : index === 2 ? "bg-violet-100 text-violet-600" : index === 3 ? "bg-sky-100 text-sky-600" : "bg-orange-100 text-orange-600"}`}
                    aria-hidden="true"
                  >
                    {isConversationMode ? (
                      <ConversationGlyph index={index} />
                    ) : isReviewMode ? (
                      <ReviewGlyph index={index} />
                    ) : (
                      <PromptGlyph index={index} />
                    )}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-black leading-5 text-slate-900 sm:text-base sm:leading-5">
                      {question}
                    </span>
                    <span className="mt-0.5 block text-[11px] font-medium leading-4 text-slate-400 sm:text-xs">
                      {isPracticeMode
                        ? practicePromptMeta[index]?.subtitle
                        : isConversationMode
                          ? conversationPromptMeta[index]?.subtitle
                          : isReviewMode
                            ? reviewPromptMeta[index]?.subtitle
                            : tutorPromptSubtitle(visibleContext, index)}
                    </span>
                  </span>
                  <span
                    className="text-orange-400 transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  >
                    →
                  </span>
                </button>
              ))}
            </div>
            {isPracticeMode && practiceSetup ? (
              <div className="mt-3 rounded-[1.15rem] border border-orange-200 bg-orange-50/60 p-3 text-left">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <p className="text-xs font-black uppercase tracking-[0.12em] text-orange-700">
                      Mulai latihan
                    </p>
                    <p className="mt-1 text-sm font-bold text-slate-900">
                      {practiceSetup.topic}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setPracticeSetup(undefined)}
                    className="text-xs font-bold text-slate-400 hover:text-orange-700"
                  >
                    Ubah
                  </button>
                </div>
                <p className="mt-3 text-xs font-semibold text-slate-500">
                  Pilih tingkat kesulitan
                </p>
                <div className="mt-2 grid grid-cols-3 gap-2">
                  {(["Mudah", "Sedang", "Sulit"] as PracticeDifficulty[]).map(
                    (difficulty) => (
                      <button
                        key={difficulty}
                        type="button"
                        onClick={() => {
                          setPracticeSetup({
                            topic: practiceSetup.topic,
                            difficulty,
                          });
                          void send(
                            `Buat 5 soal ${practiceSetup.topic} dengan tingkat kesulitan ${difficulty}. Mulai dari soal 1 dan jangan tampilkan jawaban sebelum saya menjawab.`,
                          );
                        }}
                        className="rounded-xl border border-orange-200 bg-white px-2 py-2 text-xs font-black text-orange-700 transition hover:-translate-y-0.5 hover:bg-orange-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
                      >
                        {difficulty}
                      </button>
                    ),
                  )}
                </div>
              </div>
            ) : null}
          </div>
        ) : (
          lines.map((line, index) => (
            <article
              key={line.id ?? index}
              className={`flex max-w-[94%] gap-2.5 sm:max-w-[84%] sm:gap-3 ${line.role === "user" ? "ml-auto flex-row-reverse" : ""}`}
            >
              <div
                className={`mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-xs font-black ${line.role === "user" ? "bg-slate-900 text-white" : "bg-orange-100 text-orange-700"}`}
              >
                {line.role === "user" ? "K" : "あ"}
              </div>
              <div
                  className={`tutor-message-bubble min-w-0 rounded-[1.35rem] px-4 py-4 text-[length:var(--tutor-text-size)] leading-[1.55] shadow-sm sm:px-5 ${line.role === "user" ? "rounded-tr-md bg-[#ffead7] text-slate-900" : "rounded-tl-md bg-white text-slate-700 ring-1 ring-orange-100"}`}
              >
                <div
                  className={`${line.role === "user" ? "whitespace-pre-wrap" : "whitespace-normal"} text-pretty`}
                >
                  {line.role === "assistant" ? (
                    <TutorAnswerText
                      text={line.text}
                      speechSegments={line.speechSegments}
                    />
                  ) : (
                    line.text
                  )}
                </div>
                {line.role === "assistant" && line.practice ? (
                  <div className="mt-4 rounded-2xl border border-orange-100 bg-orange-50/50 p-3 text-left">
                    <div className="flex items-center justify-between gap-2 text-[11px] font-black uppercase tracking-[0.1em] text-orange-700">
                      <span>
                        {line.practice.status === "complete"
                          ? "Latihan selesai"
                          : "Soal latihan"}
                      </span>
                      {line.practice.questionNumber &&
                      line.practice.totalQuestions ? (
                        <span>
                          {line.practice.questionNumber}/
                          {line.practice.totalQuestions}
                        </span>
                      ) : null}
                    </div>
                    {line.practice.prompt ? (
                      <p className="mt-2 text-sm font-bold leading-6 text-slate-900">
                        {line.practice.prompt}
                      </p>
                    ) : null}
                    {line.practice.status === "question" &&
                    line.practice.options.length ? (
                      <div className="mt-3 grid gap-2">
                        {line.practice.options.map((option) => (
                          <button
                            key={option.id}
                            type="button"
                            onClick={() =>
                              void send(
                                `Jawaban saya untuk soal ini: ${option.id}. ${option.text}`,
                              )
                            }
                            className="flex items-center gap-2 rounded-xl border border-orange-200 bg-white px-3 py-2 text-left text-sm font-bold text-slate-700 transition hover:-translate-y-0.5 hover:border-orange-400 hover:text-orange-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
                          >
                            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-orange-100 text-xs font-black text-orange-700">
                              {option.id}
                            </span>
                            <span>{option.text}</span>
                          </button>
                        ))}
                      </div>
                    ) : null}
                    {line.practice.status === "feedback" ? (
                      <div className="mt-3 space-y-2 text-sm leading-6 text-slate-700">
                        <p
                          className={`font-black ${line.practice.isCorrect ? "text-emerald-700" : "text-rose-700"}`}
                        >
                          {line.practice.isCorrect ? "Benar" : "Belum tepat"}
                        </p>
                        {line.practice.hint ? (
                          <p>
                            <strong>Hint:</strong> {line.practice.hint}
                          </p>
                        ) : null}
                        {line.practice.explanation ? (
                          <p>{line.practice.explanation}</p>
                        ) : null}
                        {!line.practice.isCorrect ? (
                          <button
                            type="button"
                            onClick={() =>
                              void send(
                                "Tampilkan jawaban dan jelaskan soal ini.",
                              )
                            }
                            className="rounded-lg border border-orange-200 bg-white px-3 py-1.5 text-xs font-black text-orange-700"
                          >
                            Lihat jawaban
                          </button>
                        ) : null}
                        {line.practice.isCorrect ? (
                          <button
                            type="button"
                            onClick={() =>
                              void send("Lanjut ke soal berikutnya.")
                            }
                            className="rounded-lg bg-orange-500 px-3 py-1.5 text-xs font-black text-white"
                          >
                            Soal berikutnya →
                          </button>
                        ) : null}
                      </div>
                    ) : null}
                    {line.practice.status === "complete" &&
                    line.practice.score != null ? (
                      <p className="mt-2 text-lg font-black text-slate-900">
                        {line.practice.score}/
                        {line.practice.totalQuestions ?? 5} benar
                      </p>
                    ) : null}
                  </div>
                ) : null}
                {line.role === "assistant" && line.text ? (
                  <div className="mt-3 flex flex-wrap gap-1 border-t border-slate-100 pt-2">
                    <button
                      type="button"
                      aria-label="Salin jawaban Tutor"
                      onClick={() =>
                        void navigator.clipboard?.writeText(line.text)
                      }
                      className="rounded-md px-2 py-1 text-[11px] font-bold text-slate-400 hover:bg-orange-50 hover:text-orange-700"
                    >
                      Salin
                    </button>
                    <button
                      type="button"
                      aria-label="Ulangi pertanyaan ke Tutor"
                      onClick={() => void send(lastQuestion)}
                      className="rounded-md px-2 py-1 text-[11px] font-bold text-slate-400 hover:bg-orange-50 hover:text-orange-700"
                    >
                      Ulangi
                    </button>
                    {mode === "tutor" ? (
                      <>
                        <button
                          type="button"
                          onClick={() =>
                            void send("Beri contoh lain dari penjelasan tadi.")
                          }
                          className="rounded-md px-2 py-1 text-[11px] font-bold text-slate-400 hover:bg-orange-50 hover:text-orange-700"
                        >
                          Contoh lain
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            void send(
                              "Bandingkan penjelasan tadi dengan konsep yang mirip.",
                            )
                          }
                          className="rounded-md px-2 py-1 text-[11px] font-bold text-slate-400 hover:bg-orange-50 hover:text-orange-700"
                        >
                          Bandingkan
                        </button>
                        <button
                          type="button"
                          onClick={practiceTutorFollowup}
                          className="rounded-md px-2 py-1 text-[11px] font-bold text-orange-600 hover:bg-orange-50"
                        >
                          Latih 3 kalimat
                        </button>
                      </>
                    ) : null}
                  </div>
                ) : null}
                {line.citations?.length ? (
                  <div className="mt-4 space-y-2 border-t border-orange-100 pt-3 text-xs text-slate-500">
                    <p className="font-black text-slate-700">Sumber jawaban</p>
                    {line.citations.map((citation) => (
                      <div
                        key={`${citation.rank}-${citation.chunkId}`}
                        className="rounded-xl bg-orange-50/70 px-3 py-2"
                      >
                        <span className="mr-2 inline-flex rounded-md bg-orange-100 px-2 py-0.5 font-black text-orange-700">
                          Sumber {citation.rank}
                        </span>
                        <span>{citation.quotedSpan}</span>
                        {citation.sourceHref ? (
                          <a
                            href={citation.sourceHref}
                            className="ml-2 font-black text-orange-700 underline decoration-orange-300 underline-offset-2"
                          >
                            Buka {citation.sourceTitle ?? "sumber"}
                          </a>
                        ) : (
                          <span className="ml-2 font-semibold">
                            {citation.sourceTitle}
                          </span>
                        )}
                        {citation.page ? (
                          <span> · halaman {citation.page}</span>
                        ) : null}
                        {citation.timestampSeconds != null ? (
                          <span> · detik {citation.timestampSeconds}</span>
                        ) : null}
                      </div>
                    ))}
                  </div>
                ) : null}
                {line.role === "assistant" && line.messageId ? (
                  <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-3">
                    <span className="mr-1 text-xs text-slate-400">
                      Jawaban ini membantu?
                    </span>
                    <button
                      type="button"
                      disabled={feedback.isPending}
                      onClick={() =>
                        feedback.mutate({
                          messageId: line.messageId!,
                          rating: 5,
                          consentToShare: false,
                        })
                      }
                      className="rounded-lg bg-emerald-50 px-3 py-1.5 text-xs font-black text-emerald-700 transition hover:bg-emerald-100 active:scale-95 disabled:opacity-50"
                    >
                      Membantu
                    </button>
                    <button
                      type="button"
                      disabled={feedback.isPending}
                      onClick={() => {
                        setFeedbackTarget(
                          feedbackTarget === line.messageId
                            ? null
                            : line.messageId!,
                        );
                        setFeedbackIssue("");
                        setFeedbackDetails("");
                      }}
                      className="rounded-lg px-2 py-1.5 text-xs font-bold text-slate-400 transition hover:bg-rose-50 hover:text-rose-700 disabled:opacity-50"
                    >
                      Ada masalah
                    </button>
                  </div>
                ) : null}
                {line.role === "assistant" &&
                line.messageId &&
                feedbackTarget === line.messageId ? (
                  <div className="mt-2 rounded-xl border border-rose-100 bg-rose-50/60 p-3">
                    <p className="text-xs font-black text-slate-700">
                      Apa masalahnya?
                    </p>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {feedbackIssues.map((issue) => (
                        <button
                          key={issue}
                          type="button"
                          onClick={() => setFeedbackIssue(issue)}
                          className={`rounded-lg px-2.5 py-1.5 text-[11px] font-bold ${feedbackIssue === issue ? "bg-rose-600 text-white" : "bg-white text-slate-600 ring-1 ring-rose-100"}`}
                        >
                          {issue}
                        </button>
                      ))}
                    </div>
                    <textarea
                      value={feedbackDetails}
                      onChange={(event) =>
                        setFeedbackDetails(event.target.value)
                      }
                      placeholder="Ceritakan lebih lanjut… (opsional)"
                      maxLength={500}
                      rows={2}
                      className="mt-2 w-full resize-none rounded-lg border border-rose-100 bg-white p-2 text-xs outline-none focus:border-rose-300"
                    />
                    <button
                      type="button"
                      disabled={feedback.isPending || !feedbackIssue}
                      onClick={() => submitNegativeFeedback(line.messageId!)}
                      className="mt-2 rounded-lg bg-rose-600 px-3 py-1.5 text-xs font-black text-white disabled:opacity-50"
                    >
                      {feedback.isPending ? "Mengirim…" : "Kirim feedback"}
                    </button>
                  </div>
                ) : null}
              </div>
            </article>
          ))
        )}
        {isConversationMode && conversationFinished ? (
          <div className="rounded-2xl border border-orange-200 bg-orange-50/70 p-3">
            <p className="text-sm font-black text-slate-900">
              Lanjut belajar dari percakapan ini?
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={practiceConversationMistakes}
                className="rounded-xl bg-orange-500 px-3 py-2 text-xs font-black text-white"
              >
                Latihan kesalahan
              </button>
              <button
                type="button"
                onClick={resetConversationSession}
                className="rounded-xl bg-white px-3 py-2 text-xs font-black text-orange-700 ring-1 ring-orange-200"
              >
                Coba lagi
              </button>
            </div>
          </div>
        ) : null}
        {agentSuggestions.length ? (
          <div className="space-y-2 rounded-2xl border border-orange-100 bg-orange-50/60 p-3">
            <p className="text-xs font-black uppercase tracking-[0.12em] text-orange-700">
              Saran belajar
            </p>
            {agentSuggestions.map((suggestion) =>
              suggestion.href ? (
                <a
                  key={suggestion.id}
                  href={suggestion.href}
                  className="block rounded-xl bg-white px-3 py-2 text-sm font-bold text-slate-700 ring-1 ring-orange-100 hover:text-orange-700"
                >
                  {suggestion.label}
                </a>
              ) : (
                <button
                  key={suggestion.id}
                  type="button"
                  onClick={() => void send(suggestion.label)}
                  className="block w-full rounded-xl bg-white px-3 py-2 text-left text-sm font-bold text-slate-700 ring-1 ring-orange-100 hover:text-orange-700"
                >
                  {suggestion.label}
                </button>
              ),
            )}
          </div>
        ) : null}
        {state === "loading" ? (
          <div className="flex items-center gap-3 text-sm font-semibold text-slate-500">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-orange-100 text-xs font-black text-orange-700">
              あ
            </div>
            <div className="flex gap-1 rounded-2xl rounded-tl-md bg-white px-4 py-4 ring-1 ring-slate-200/80">
              {[0, 1, 2].map((dot) => (
                <span
                  key={dot}
                  className="h-1.5 w-1.5 animate-bounce rounded-full bg-orange-400"
                  style={{ animationDelay: `${dot * 120}ms` }}
                />
              ))}
            </div>
            <span className="sr-only">Tutor sedang menyiapkan jawaban</span>
          </div>
        ) : null}
        {state === "timeout" ? (
          <p className="text-sm text-rose-700">
            Permintaan melewati batas 20 detik.
          </p>
        ) : null}
        {state === "rate_limit" ? (
          <p className="text-sm text-rose-700">
            Terlalu banyak permintaan bersamaan. Tunggu sebentar lalu coba lagi.
          </p>
        ) : null}
        {state === "token_limit" ? (
          <p className="text-sm text-rose-700">
            Batas token harian tercapai. Coba lagi setelah kuota diperbarui.
          </p>
        ) : null}
        {state === "provider_unavailable" ? (
          <p className="text-sm text-rose-700">
            Provider AI sedang tidak tersedia.
          </p>
        ) : null}
        {state === "feature_disabled" ? (
          <p className="text-sm text-amber-700">
            Fitur AI sedang dinonaktifkan atau tidak termasuk paket Anda.
          </p>
        ) : null}
        {state === "content_not_eligible" ? (
          <p className="text-sm text-amber-700">
            Materi ini belum eligible untuk diproses AI.
          </p>
        ) : null}
        {state === "active_exam" ? (
          <p className="text-sm text-amber-700">
            AI tidak tersedia selama ujian aktif.
          </p>
        ) : null}
        {state === "error" ? (
          <p className="text-sm text-rose-700">
            Jawaban gagal divalidasi. Materi resmi tidak terpengaruh.
          </p>
        ) : null}
        {!["idle", "loading"].includes(state) && lastQuestion ? (
          <button
            type="button"
            onClick={() => void send(lastQuestion)}
            className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-black text-slate-700"
          >
            Coba lagi
          </button>
        ) : null}
        {feedback.isSuccess ? (
          <p className="text-xs font-semibold text-emerald-700">
            Feedback tersimpan.
          </p>
        ) : null}
        <div ref={conversationEndRef} />
      </div>
      <div className="tutor-composer border-t border-orange-100/80 bg-white px-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] pt-2.5 sm:px-4 sm:pb-3">
        <div className="tutor-composer-inner">
        <input
          ref={fileInputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          multiple
          className="hidden"
          onChange={(event) => {
            for (const file of Array.from(event.target.files ?? []))
              void uploadFile(file);
            event.target.value = "";
          }}
        />
        {attachments.length ? (
          <div className="mb-2 flex gap-2 overflow-x-auto px-1">
            {attachments.map((item) => (
              <div key={item.localId} className="relative shrink-0">
                {item.previewUrl ? (
                  <img
                    src={item.previewUrl}
                    alt={item.name}
                    className="h-14 w-14 rounded-lg object-cover ring-1 ring-slate-200"
                  />
                ) : (
                  <div className="flex h-14 w-14 items-center justify-center rounded-lg bg-rose-50 text-[9px] text-rose-700">
                    Gagal
                  </div>
                )}
                <button
                  type="button"
                  aria-label={`Hapus ${item.name}`}
                  onClick={() => removeAttachment(item.localId)}
                  className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-slate-900 text-xs text-white"
                >
                  ×
                </button>
                {item.status === "uploading" ? (
                  <span className="absolute inset-x-1 bottom-1 rounded bg-slate-900/75 px-1 text-center text-[8px] text-white">
                    Mengunggah
                  </span>
                ) : null}
                {item.status === "error" ? (
                  <button
                    type="button"
                    onClick={() => {
                      if (item.file) void uploadFile(item.file, item.localId);
                    }}
                    className="absolute inset-x-0 -bottom-5 truncate text-[9px] font-bold text-rose-700 underline"
                  >
                    Coba lagi
                  </button>
                ) : null}
              </div>
            ))}
          </div>
        ) : null}
        <div className="flex items-end gap-1.5 rounded-[1.6rem] border-2 border-orange-500 bg-white p-1.5 shadow-[0_12px_30px_-22px_rgba(234,88,12,0.8)] transition focus-within:shadow-[0_16px_34px_-18px_rgba(234,88,12,0.55)] [&>button:first-child]:h-10 [&>button:first-child]:w-10 [&>button:first-child]:rounded-xl [&>button:first-child]:bg-slate-50 [&>button:first-child]:text-lg [&>button:first-child]:text-slate-700 [&>button:last-child]:h-10 [&>button:last-child]:min-w-[78px] [&>button:last-child]:justify-center [&>button:last-child]:rounded-xl [&>button:last-child]:px-3">
          <button
            type="button"
            aria-label="Lampirkan gambar"
            onClick={() => fileInputRef.current?.click()}
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-slate-50 text-slate-700 transition hover:bg-orange-50 hover:text-orange-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
          >
            <PaperClipIcon className="h-6 w-6" aria-hidden="true" />
          </button>
          <textarea
            ref={textareaRef}
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter" && !event.shiftKey) {
                event.preventDefault();
                void send();
              }
            }}
            maxLength={4000}
            rows={1}
            aria-label="Pertanyaan untuk Tutor"
            placeholder={composerPlaceholder}
            className="max-h-24 min-h-10 min-w-0 flex-1 resize-none bg-transparent px-1.5 py-2 text-xs text-slate-800 outline-none placeholder:text-slate-400 sm:px-2 sm:py-2 sm:text-sm"
          />
          <button
            type="button"
            onClick={() => void send()}
            disabled={
              !message.trim() ||
              state === "loading" ||
              attachments.some((item) => item.status !== "ready")
            }
            className="flex h-10 min-w-[78px] shrink-0 items-center justify-center gap-1.5 rounded-xl bg-orange-500 px-3 text-xs font-black text-white shadow-[0_10px_22px_-10px_rgba(234,88,12,0.85)] transition hover:bg-orange-600 active:scale-95 disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-400 disabled:shadow-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2 sm:h-10 sm:min-w-[90px] sm:rounded-xl sm:px-4 sm:text-xs"
          >
            <span className="hidden sm:inline">Kirim</span>
            <ArrowRightIcon className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
        <p className="mt-1.5 px-1 text-[10px] text-slate-400 sm:text-[10px]">
          Enter untuk kirim · Shift + Enter untuk baris baru
        </p>
        </div>
      </div>
    </section>
  );
}
