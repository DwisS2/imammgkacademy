"use client";

import { useState } from "react";
import { AiChatPanel } from "./AiChatPanel";

type KnowledgeModule = "theory" | "jlpt_practice" | "jlpt_mock" | "kaigo" | "mogi" | "flashcard" | "video" | "kokushi";

function moduleForPath(pathname: string): KnowledgeModule | null {
  if (pathname.startsWith("/theory/")) return "theory";
  if (pathname.startsWith("/flashcards")) return "flashcard";
  if (pathname.startsWith("/video")) return "video";
  if (pathname.startsWith("/kokushi-navi")) return "kokushi";
  if (pathname === "/practice-test") return "jlpt_practice";
  if (pathname === "/jlpt-exam") return "jlpt_mock";
  if (pathname === "/kaigofukushi-tryout") return "kaigo";
  if (pathname === "/kaigofukushi-tryout/mogi") return "mogi";
  return null;
}

export function ContextualTutorLauncher({ pathname }: { pathname: string }) {
  const [open, setOpen] = useState(false);
  const knowledgeModule = moduleForPath(pathname);
  if (!knowledgeModule) return null;
  return <>
    <button type="button" onClick={() => setOpen(true)} className="fixed bottom-5 right-5 z-40 rounded-full bg-violet-700 px-5 py-3 text-sm font-black text-white shadow-[0_16px_40px_rgba(91,33,182,0.3)] transition hover:bg-violet-800 focus:outline-none focus:ring-4 focus:ring-violet-200">Tanya Tutor AI</button>
    {open ? <div role="dialog" aria-modal="true" aria-label="Tutor AI kontekstual" className="fixed inset-0 z-[80] overflow-y-auto bg-slate-950/60 p-4"><div className="mx-auto max-w-3xl"><button type="button" onClick={() => setOpen(false)} className="mb-3 rounded-xl bg-white px-4 py-2 text-sm font-black text-slate-800">Tutup</button><AiChatPanel context={{ module: knowledgeModule }} /></div></div> : null}
  </>;
}

export { moduleForPath };
