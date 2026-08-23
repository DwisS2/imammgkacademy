"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

type Session = { sessionType: string; topics: string[]; scenario: string | null; questionCount: number; status: string };

export function AgentSessionNotice() {
  const searchParams = useSearchParams();
  const sessionId = searchParams.get("sessionId");
  const [session, setSession] = useState<Session | null>(null);
  useEffect(() => {
    if (!sessionId) return;
    let cancelled = false;
    void fetch(`/api/ai/agent/sessions/${encodeURIComponent(sessionId)}`).then(async (res) => {
      if (!res.ok) return null;
      return (await res.json()) as Session;
    }).then((value) => { if (!cancelled) setSession(value); }).catch(() => undefined);
    return () => { cancelled = true; };
  }, [sessionId]);
  if (!session) return null;
  const title = session.sessionType === "conversation" ? "Conversation Practice" : session.sessionType === "flashcard_review" ? "Flashcard Review" : "Practice Session";
  return <section className="mb-6 rounded-3xl bg-slate-950 p-5 text-white shadow-[0_18px_50px_-25px_rgba(15,23,42,0.8)]"><div className="flex flex-wrap items-center justify-between gap-3"><div><p className="text-[10px] font-black uppercase tracking-[0.16em] text-orange-300">AI session aktif</p><h2 className="mt-1 text-xl font-black">{title}</h2></div><span className="rounded-full bg-emerald-400/15 px-3 py-1 text-xs font-black text-emerald-300">{session.status}</span></div><p className="mt-3 text-sm text-slate-300">{session.scenario ?? (session.topics.length ? `Topik: ${session.topics.join(", ")}` : `${session.questionCount} aktivitas belajar`)}</p></section>;
}
