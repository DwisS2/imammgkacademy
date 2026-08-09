"use client";

import { useState } from "react";
import { trpc } from "@/lib/trpc/client";

type ChatLine = { role: "user" | "assistant"; text: string; citations?: Array<{ chunkId: string; rank: number; quotedSpan?: string }> };

export function AiChatPanel({ feature = "tutor", context }: { feature?: "tutor" | "ask_question"; context?: { module: string; sourceId?: string; attemptType?: string; attemptId?: string; questionId?: string } }) {
  const capabilities = trpc.ai.getCapabilities.useQuery();
  const [message, setMessage] = useState("");
  const [lines, setLines] = useState<ChatLine[]>([]);
  const [conversationId, setConversationId] = useState<string>();
  const [state, setState] = useState<"idle" | "loading" | "timeout" | "rate_limit" | "provider_unavailable" | "error">("idle");
  const enabled = capabilities.data?.features.find((item) => item.feature === feature)?.enabled;

  async function send() {
    const question = message.trim(); if (!question || state === "loading") return;
    setLines((current) => [...current, { role: "user", text: question }]); setMessage(""); setState("loading");
    const controller = new AbortController(); const timeout = window.setTimeout(() => controller.abort(), 20_000);
    try {
      const response = await fetch("/api/ai/chat", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ conversationId, feature, message: question, context }), signal: controller.signal });
      const payload = await response.text();
      if (!response.ok) { const error = JSON.parse(payload) as { error?: string }; setState(response.status === 429 ? "rate_limit" : error.error === "provider_unavailable" ? "provider_unavailable" : "error"); return; }
      const event = JSON.parse(payload.trim().split("\n").at(-1)!) as { answer: string; citations?: ChatLine["citations"]; conversationId?: string };
      setConversationId(event.conversationId); setLines((current) => [...current, { role: "assistant", text: event.answer, citations: event.citations }]); setState("idle");
    } catch (error) { setState(error instanceof DOMException && error.name === "AbortError" ? "timeout" : "error"); }
    finally { window.clearTimeout(timeout); }
  }

  if (capabilities.isLoading) return <div className="rounded-2xl border border-slate-200 bg-white p-6 text-sm text-slate-500">Memuat Tutor AI…</div>;
  if (!enabled) return <div className="rounded-2xl border border-amber-200 bg-amber-50 p-6"><p className="font-bold text-amber-950">Tutor AI belum tersedia</p><p className="mt-1 text-sm text-amber-800">Fitur, paket, provider, atau sumber materi masih menunggu aktivasi admin.</p></div>;
  return <section className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
    <header className="border-b border-slate-100 px-6 py-5"><p className="text-xs font-black uppercase tracking-[0.18em] text-orange-600">Tutor berbasis materi</p><h2 className="mt-1 text-xl font-black text-slate-950">Tanya dalam bahasa Indonesia atau Jepang</h2><p className="mt-1 text-sm text-slate-500">Jawaban AI adalah pelengkap. Pembahasan resmi tetap sumber utama.</p></header>
    <div aria-live="polite" className="min-h-72 space-y-4 bg-slate-50/60 p-6">
      {!lines.length ? <p className="text-sm text-slate-500">Belum ada percakapan. Jawaban hanya akan memakai materi yang berizin dan menampilkan sumber.</p> : lines.map((line, index) => <div key={index} className={`max-w-[88%] rounded-2xl px-4 py-3 text-sm leading-6 ${line.role === "user" ? "ml-auto bg-slate-950 text-white" : "bg-white text-slate-800 ring-1 ring-slate-200"}`}><p className="whitespace-pre-wrap">{line.text}</p>{line.citations?.length ? <div className="mt-3 border-t border-slate-100 pt-2 text-xs text-slate-500">Sumber: {line.citations.map((citation) => `[${citation.rank}] ${citation.quotedSpan ?? citation.chunkId}`).join(" · ")}</div> : null}</div>)}
      {state === "loading" ? <p className="text-sm font-semibold text-orange-600">Menyusun jawaban dan memeriksa citation…</p> : null}
      {state === "timeout" ? <p className="text-sm text-rose-700">Permintaan melewati batas 20 detik. Silakan coba lagi.</p> : null}
      {state === "rate_limit" ? <p className="text-sm text-rose-700">Batas penggunaan tercapai. Coba lagi setelah kuota diperbarui.</p> : null}
      {state === "provider_unavailable" ? <p className="text-sm text-rose-700">Provider AI sedang tidak tersedia.</p> : null}
      {state === "error" ? <p className="text-sm text-rose-700">Jawaban gagal divalidasi. Materi resmi tidak terpengaruh; silakan coba lagi.</p> : null}
    </div>
    <div className="flex gap-3 border-t border-slate-100 p-4"><textarea value={message} onChange={(event) => setMessage(event.target.value)} maxLength={4000} rows={2} placeholder="Tulis pertanyaan…" className="min-h-14 flex-1 resize-none rounded-2xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-orange-400"/><button type="button" onClick={send} disabled={!message.trim() || state === "loading"} className="rounded-2xl bg-orange-600 px-5 text-sm font-black text-white disabled:opacity-40">Kirim</button></div>
  </section>;
}
