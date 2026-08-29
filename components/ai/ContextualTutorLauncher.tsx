"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { SparklesIcon } from "@heroicons/react/24/outline";
import { AiChatPanel } from "./AiChatPanel";
import { trpc } from "@/lib/trpc/client";
import { isMogiExamSurface } from "@/lib/ai/mogi-access";
import {
  nextTutorPanelMode,
  toggleTutorPanelMode,
  type TutorPanelMode,
} from "@/lib/ai/tutor-panel";

type KnowledgeModule = "theory" | "jlpt_practice" | "jlpt_mock" | "kaigo" | "mogi" | "flashcard" | "video" | "kokushi";
type TutorPageContext = {
  module: KnowledgeModule;
  pageType?: "quiz" | "jlpt_review" | "lesson" | "flashcard";
  material?: string;
  lessonId?: string;
  attemptType?: string;
  attemptId?: string;
  examId?: string;
  section?: string;
  level?: string;
  materialType?: string;
  unit?: string;
  itemTitle?: string;
  questionId?: string;
  questionNumber?: number | string;
  question?: string;
  userAnswer?: string;
  correctAnswer?: string;
  explanation?: string;
  answerStatus?: "unanswered" | "correct" | "incorrect";
  selectedText?: string;
};

function moduleForPath(pathname: string): KnowledgeModule | null {
  if (pathname.startsWith("/theory/")) return "theory";
  if (pathname.startsWith("/flashcards")) return "flashcard";
  if (pathname.startsWith("/video")) return "video";
  if (pathname.startsWith("/kokushi-navi")) return "kokushi";
  if (pathname.startsWith("/practice-test")) return "jlpt_practice";
  if (pathname === "/jlpt-exam" || pathname.startsWith("/jlpt-exam/attempt/")) return "jlpt_mock";
  if (pathname === "/kaigofukushi-tryout") return "kaigo";
  if (pathname.startsWith("/kaigofukushi-tryout/mogi")) return "mogi";
  return null;
}

function contextForPath(pathname: string): TutorPageContext | null {
  const knowledgeModule = moduleForPath(pathname);
  if (!knowledgeModule) return null;
  const theory = /^\/theory\/(n[1-5])\/(kanji|javi|grammar)(?:\/|$)/i.exec(pathname);
  return { module: knowledgeModule, ...(theory ? { level: theory[1].toUpperCase(), materialType: theory[2] } : {}) };
}

export function ContextualTutorLauncher({ pathname, context, feature = "tutor" }: { pathname: string; context?: Omit<TutorPageContext, "module">; feature?: "tutor" | "ask_question" }) {
  const [open, setOpen] = useState(false);
  const [minimized, setMinimized] = useState(false);
  const [panelMode, setPanelMode] = useState<TutorPanelMode>("compact");
  const [lastDesktopMode, setLastDesktopMode] = useState<"compact" | "expanded">(() => {
    if (typeof window === "undefined") return "compact";
    const saved = window.localStorage.getItem("kaigolearn:tutor-panel-size");
    return saved === "expanded" ? "expanded" : "compact";
  });
  const [isMobile, setIsMobile] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const globalStatus = trpc.ai.getGlobalStatus.useQuery(undefined, { retry: false, staleTime: 60_000 });
  const pageContext = contextForPath(pathname);
  const prepareReviewLock = trpc.ai.prepareQuestionLock.useMutation({ onSuccess: () => { setOpen(true); setMinimized(false); setPanelMode(isMobile ? "bottom-sheet" : lastDesktopMode); } });

  useEffect(() => {
    const media = window.matchMedia("(max-width: 767px)");
    const syncMobile = () => setIsMobile(media.matches);
    syncMobile();
    media.addEventListener("change", syncMobile);
    return () => media.removeEventListener("change", syncMobile);
  }, []);

  useEffect(() => {
    if (panelMode === "compact" || panelMode === "expanded") {
      window.localStorage.setItem("kaigolearn:tutor-panel-size", panelMode);
    }
  }, [panelMode]);

  useEffect(() => {
    if (minimized) return;
    if (!open) { triggerRef.current?.focus(); return; }
    const previousPadding = document.body.style.paddingRight;
    const previousOverflow = document.body.style.overflow;
    const overlay = !minimized && (panelMode !== "compact" || isMobile);
    document.body.style.overflow = overlay ? "hidden" : previousOverflow;
    document.body.style.paddingRight = overlay && !isMobile ? "var(--tutor-panel-scrollbar, 0px)" : "";
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        const next = nextTutorPanelMode(panelMode, isMobile);
        if (next === "closed") { setOpen(false); setMinimized(false); }
        else setPanelMode(next);
      }
      if (event.key === "Tab" && panelRef.current) {
        const focusable = panelRef.current.querySelectorAll<HTMLElement>("button:not([disabled]), textarea, select, input, a[href]");
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
      }
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => { document.body.style.overflow = previousOverflow; document.body.style.paddingRight = previousPadding; window.removeEventListener("keydown", closeOnEscape); };
  }, [open, minimized, panelMode, isMobile]);

  useEffect(() => {
    if (open && !minimized) panelRef.current?.querySelector<HTMLElement>("button, textarea, select, input")?.focus();
  }, [open, minimized, panelMode]);

  // Keep the launcher fail-closed while the server-side feature flag is off or unavailable.
  if (!globalStatus.data?.enabled || isMogiExamSurface({ route: pathname })) return null;

  const tutorContext = pageContext ? { ...pageContext, pageType: (pageContext.module === "jlpt_practice" || pageContext.module === "jlpt_mock" ? "quiz" : pageContext.module === "flashcard" ? "flashcard" : "lesson") as "quiz" | "flashcard" | "lesson", material: pageContext.material ?? pageContext.materialType ?? pageContext.module, lessonId: pathname, ...context } : undefined;

  return (
    <>
      <button ref={triggerRef} type="button" disabled={prepareReviewLock.isPending} onClick={() => { if (minimized) { setMinimized(false); return; } if (feature === "ask_question" && tutorContext?.attemptType === "jlpt_mock_review" && tutorContext.attemptId && tutorContext.questionId) prepareReviewLock.mutate({ attemptType: "jlpt_mock_review", attemptId: tutorContext.attemptId, questionId: tutorContext.questionId }); else { setOpen(true); setMinimized(false); setPanelMode(isMobile ? "bottom-sheet" : lastDesktopMode); } }} aria-label={minimized ? "Lanjutkan Tutor AI" : "Buka Tutor AI"} className="group fixed bottom-5 right-5 z-40 flex items-center gap-2 rounded-full border border-orange-100 bg-white py-2 pl-2 pr-3 text-xs font-black text-slate-900 shadow-[0_12px_32px_-14px_rgba(234,88,12,0.45)] transition hover:-translate-y-0.5 hover:border-orange-200 hover:bg-[#fffaf4] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2 disabled:opacity-60">
        <span className="relative flex h-8 w-8 items-center justify-center overflow-hidden rounded-[0.7rem] bg-orange-500" aria-hidden="true"><Image src="/images/mascot/headrobot.png" alt="" fill sizes="32px" className="object-contain" /></span>
        Tutor AI
        <SparklesIcon className="h-4 w-4 text-orange-500" aria-hidden="true" />
      </button>
      {open ? (
        <>
          {panelMode !== "compact" && !minimized ? <div className="tutor-panel-backdrop fixed inset-0 z-[90]" aria-hidden="true" /> : null}
          <div
            ref={panelRef}
            role="dialog"
            aria-modal={panelMode !== "compact" || isMobile}
            aria-hidden={minimized}
            aria-label="Tutor AI kontekstual"
            className={`${minimized ? "hidden" : ""} tutor-panel-shell fixed right-0 top-0 z-[100] flex flex-col border-l border-orange-100/80 bg-[#fffdf9] shadow-[-24px_0_70px_-30px_rgba(15,23,42,0.55)] ${panelMode === "expanded" ? "tutor-panel-expanded" : ""} ${panelMode === "fullscreen" ? "tutor-panel-fullscreen" : ""} ${isMobile ? "tutor-panel-mobile" : ""}`}
          >
            <div className={`${isMobile && panelMode !== "fullscreen" ? "tutor-panel-bottom-sheet" : ""} flex h-full w-full min-h-0 flex-col overflow-hidden`}>
              {isMobile && panelMode !== "fullscreen" ? <div className="mx-auto mt-2 h-1 w-10 shrink-0 rounded-full bg-slate-300" aria-hidden="true" /> : null}
              <AiChatPanel
                feature={feature}
                context={tutorContext}
                panelMode={panelMode}
                isMobile={isMobile}
                onClose={() => { setOpen(false); setMinimized(false); }}
                onToggleSize={() => {
                  const next = toggleTutorPanelMode(panelMode, isMobile);
                  setPanelMode(next);
                  if (next === "compact" || next === "expanded") setLastDesktopMode(next);
                }}
              />
            </div>
          </div>
        </>
      ) : null}
    </>
  );
}

export { contextForPath, moduleForPath };
