"use client";

import { useEffect, useRef, useState } from "react";
import { trpc } from "@/lib/trpc/client";
import { AiChatPanel } from "./AiChatPanel";
import type { TutorPageContext } from "@/lib/ai/tutor-context";

export function AskAiQuestionButton({
  attemptType,
  attemptId,
  questionId,
  module,
  tutorContext,
  reviewMode = false,
  initialMessage = "Kenapa jawaban saya salah?",
  label,
}: {
  attemptType: "jlpt_practice" | "jlpt_mock_practice" | "jlpt_mock_review";
  attemptId: string;
  questionId: string;
  module: "jlpt_practice" | "jlpt_mock";
  tutorContext?: Partial<Omit<TutorPageContext, "module">>;
  reviewMode?: boolean;
  initialMessage?: string;
  label?: string;
}) {
  const [open, setOpen] = useState(false);
  const [minimized, setMinimized] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  useEffect(() => { if (!open) { triggerRef.current?.focus(); return; } const old = document.body.style.paddingRight; const sync = () => { document.body.style.paddingRight = open && !minimized && window.matchMedia("(min-width: 1024px)").matches ? "480px" : ""; }; const esc = (event: KeyboardEvent) => { if (event.key === "Escape") setOpen(false); }; sync(); window.addEventListener("resize", sync); window.addEventListener("keydown", esc); return () => { document.body.style.paddingRight = old; window.removeEventListener("resize", sync); window.removeEventListener("keydown", esc); }; }, [open, minimized]);
  const capabilities = trpc.ai.getCapabilities.useQuery();
  const available = capabilities.data?.features.some(
    (item) => item.feature === "ask_question" && item.enabled,
  );
  const lock = trpc.ai.prepareQuestionLock.useMutation({
    onSuccess: () => { setOpen(true); setMinimized(false); },
  });

  if (capabilities.isError || (!capabilities.isLoading && !available)) return null;

  return (
    <div className="mt-4 rounded-2xl border border-orange-100 bg-orange-50/70 p-4">
      <p className="text-sm font-black text-slate-900">Masih penasaran kenapa salah?</p>
      <p className="mt-1 text-xs leading-5 text-slate-600">Tanya Tutor AI untuk penjelasan yang lebih jelas.</p>
      <button
        type="button"
        ref={triggerRef}
        onClick={() => minimized ? setMinimized(false) : lock.mutate({ attemptType, attemptId, questionId })}
        disabled={lock.isPending || capabilities.isLoading || !available}
        className="shrink-0 rounded-lg border border-violet-200 bg-violet-50 px-3 py-2 text-xs font-black text-violet-700 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {lock.isPending
          ? "Menyiapkan…"
          : minimized
            ? "Lanjutkan Tutor AI"
            : available
            ? label ?? (reviewMode ? "Tanya Tutor AI tentang soal ini" : "Tanya kenapa jawaban saya salah")
            : "Tutor soal belum tersedia"}
      </button>
      {!capabilities.isLoading && !available ? (
        <span className="text-xs text-slate-500">
          Fitur ini belum diaktifkan untuk akun atau materi ini.
        </span>
      ) : null}
      {lock.error ? (
        <span className="text-xs text-rose-600">
          Tutor soal belum dapat dibuka. Jawabanmu tetap tersimpan; coba lagi
          nanti.
        </span>
      ) : null}
      {open ? (
        <div
          role="dialog"
          aria-modal="false"
          aria-hidden={minimized}
          aria-label="Tanya Tutor tentang soal"
          className={`${minimized ? "hidden" : ""} fixed inset-y-0 right-0 z-[80] w-[480px] border-l border-slate-200/80 bg-[#fffdf9] shadow-[-24px_0_70px_-30px_rgba(15,23,42,0.55)] max-lg:inset-0 max-lg:flex max-lg:items-end max-lg:w-full max-lg:border-0 max-lg:bg-slate-950/45 max-lg:backdrop-blur-sm`}
        >
          <div className="flex h-full w-full min-h-0 flex-col overflow-hidden max-lg:h-[calc(100dvh-8px)] max-lg:max-h-[100dvh] max-lg:rounded-t-[28px]">
            <div className="mx-auto mt-2 hidden h-1 w-10 rounded-full bg-slate-300 max-lg:block" aria-hidden="true" />
            <AiChatPanel onClose={() => { setOpen(false); setMinimized(false); }} onMinimize={() => setMinimized(true)} initialMessage={initialMessage}
              feature="ask_question"
              context={{ module, attemptType, attemptId, questionId, ...tutorContext }}
            />
          </div>
        </div>
      ) : null}
    </div>
  );
}
