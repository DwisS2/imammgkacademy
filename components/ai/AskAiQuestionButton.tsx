"use client";

import { useState } from "react";
import { trpc } from "@/lib/trpc/client";
import { AiChatPanel } from "./AiChatPanel";

export function AskAiQuestionButton({ attemptType, attemptId, questionId, module }: { attemptType: "jlpt_practice" | "jlpt_mock_practice"; attemptId: string; questionId: string; module: "jlpt_practice" | "jlpt_mock" }) {
  const [open, setOpen] = useState(false);
  const lock = trpc.ai.prepareQuestionLock.useMutation({ onSuccess: () => setOpen(true) });
  return <>
    <button type="button" onClick={() => lock.mutate({ attemptType, attemptId, questionId })} disabled={lock.isPending} className="shrink-0 rounded-lg border border-violet-200 bg-violet-50 px-3 py-2 text-xs font-black text-violet-700 disabled:opacity-50">{lock.isPending ? "Mengunci…" : "Kunci & Tanya AI"}</button>
    {lock.error ? <span className="text-xs text-rose-600">{lock.error.message}</span> : null}
    {open ? <div role="dialog" aria-modal="true" aria-label="Tanya AI" className="fixed inset-0 z-[80] overflow-y-auto bg-slate-950/60 p-4"><div className="mx-auto max-w-3xl"><button type="button" onClick={() => setOpen(false)} className="mb-3 rounded-xl bg-white px-4 py-2 text-sm font-black text-slate-800">Tutup</button><AiChatPanel feature="ask_question" context={{ module, attemptType, attemptId, questionId }}/></div></div> : null}
  </>;
}
