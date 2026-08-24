"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { SparklesIcon } from "@heroicons/react/24/outline";
import { AiChatPanel } from "./AiChatPanel";
import { trpc } from "@/lib/trpc/client";
import { isMogiExamSurface } from "@/lib/ai/mogi-access";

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
  const triggerRef = useRef<HTMLButtonElement>(null);
  const globalStatus = trpc.ai.getGlobalStatus.useQuery(undefined, { retry: false, staleTime: 60_000 });
  const pageContext = contextForPath(pathname);
  const prepareReviewLock = trpc.ai.prepareQuestionLock.useMutation({ onSuccess: () => { setOpen(true); setMinimized(false); } });

  useEffect(() => {
    if (!open) { triggerRef.current?.focus(); return; }
    const previousPadding = document.body.style.paddingRight;
    const syncLayout = () => { document.body.style.paddingRight = open && !minimized && window.matchMedia("(min-width: 1024px)").matches ? "480px" : ""; };
    const closeOnEscape = (event: KeyboardEvent) => { if (event.key === "Escape") setOpen(false); };
    syncLayout();
    window.addEventListener("resize", syncLayout);
    window.addEventListener("keydown", closeOnEscape);
    return () => { document.body.style.paddingRight = previousPadding; window.removeEventListener("resize", syncLayout); window.removeEventListener("keydown", closeOnEscape); };
  }, [open, minimized]);

  // Keep the launcher fail-closed while the server-side feature flag is off or unavailable.
  if (!globalStatus.data?.enabled || isMogiExamSurface({ route: pathname })) return null;

  const tutorContext = pageContext ? { ...pageContext, pageType: (pageContext.module === "jlpt_practice" || pageContext.module === "jlpt_mock" ? "quiz" : pageContext.module === "flashcard" ? "flashcard" : "lesson") as "quiz" | "flashcard" | "lesson", material: pageContext.material ?? pageContext.materialType ?? pageContext.module, lessonId: pathname, ...context } : undefined;

  return (
    <>
      <button ref={triggerRef} type="button" disabled={prepareReviewLock.isPending} onClick={() => { if (minimized) { setMinimized(false); return; } if (feature === "ask_question" && tutorContext?.attemptType === "jlpt_mock_review" && tutorContext.attemptId && tutorContext.questionId) prepareReviewLock.mutate({ attemptType: "jlpt_mock_review", attemptId: tutorContext.attemptId, questionId: tutorContext.questionId }); else { setOpen(true); setMinimized(false); } }} aria-label={minimized ? "Lanjutkan Tutor AI" : "Buka Tutor AI"} className="group fixed bottom-5 right-5 z-40 flex items-center gap-2 rounded-full border border-orange-100 bg-white py-2 pl-2 pr-3 text-xs font-black text-slate-900 shadow-[0_12px_32px_-14px_rgba(234,88,12,0.45)] transition hover:-translate-y-0.5 hover:border-orange-200 hover:bg-[#fffaf4] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2 disabled:opacity-60">
        <span className="relative flex h-8 w-8 items-center justify-center overflow-hidden rounded-[0.7rem] bg-orange-500" aria-hidden="true"><Image src="/images/mascot/headrobot.png" alt="" fill sizes="32px" className="object-contain" /></span>
        Tutor AI
        <SparklesIcon className="h-4 w-4 text-orange-500" aria-hidden="true" />
      </button>
      {open ? (
        <div role="dialog" aria-modal="false" aria-hidden={minimized} aria-label="Tutor AI kontekstual" className={`${minimized ? "hidden" : ""} fixed inset-y-0 right-0 z-[80] w-[480px] border-l border-slate-200/80 bg-[#fffdf9] shadow-[-24px_0_70px_-30px_rgba(15,23,42,0.55)] max-lg:inset-0 max-lg:flex max-lg:items-end max-lg:w-full max-lg:border-0 max-lg:bg-slate-950/45 max-lg:backdrop-blur-sm`}>
          <div className="flex h-full w-full min-h-0 flex-col overflow-hidden max-lg:h-[calc(100dvh-8px)] max-lg:max-h-[100dvh] max-lg:rounded-t-[28px]">
            <div className="mx-auto mt-2 hidden h-1 w-10 rounded-full bg-slate-300 max-lg:block" aria-hidden="true" />
            <AiChatPanel feature={feature} context={tutorContext} onClose={() => { setOpen(false); setMinimized(false); }} onMinimize={() => setMinimized(true)} />
          </div>
        </div>
      ) : null}
    </>
  );
}

export { contextForPath, moduleForPath };
