"use client";

import { useState } from "react";
import { trpc } from "@/lib/trpc/client";
import { consumeValidatedAnswerStream } from "@/lib/ai/stream-protocol";

type Citation = { chunkId: string; rank: number; quotedSpan?: string; sourceTitle?: string; sourceHref?: string | null; page?: number | null; timestampSeconds?: number | null };
type ChatLine = { id?: string; role: "user" | "assistant"; text: string; messageId?: string; citations?: Citation[] };
type ChatState = "idle" | "loading" | "timeout" | "rate_limit" | "token_limit" | "provider_unavailable" | "feature_disabled" | "content_not_eligible" | "active_exam" | "error";
type KnowledgeModule = "theory" | "jlpt_practice" | "jlpt_mock" | "kaigo" | "mogi" | "flashcard" | "video" | "kokushi";

function errorState(status: number, code?: string): ChatState {
  if (code === "token_limit") return "token_limit";
  if (code === "timeout" || status === 504) return "timeout";
  if (status === 429) return "rate_limit";
  if (code === "provider_unavailable" || code === "global_budget_exceeded") return "provider_unavailable";
  if (code === "feature_disabled" || code === "not_entitled") return "feature_disabled";
  if (code === "content_not_eligible") return "content_not_eligible";
  if (code === "active_exam") return "active_exam";
  return "error";
}

export function AiChatPanel({ feature = "tutor", context }: { feature?: "tutor" | "ask_question"; context?: { module: KnowledgeModule; sourceId?: string; attemptType?: string; attemptId?: string; questionId?: string } }) {
  const capabilities = trpc.ai.getCapabilities.useQuery();
  const feedback = trpc.ai.submitFeedback.useMutation();
  const [message, setMessage] = useState("");
  const [lastQuestion, setLastQuestion] = useState("");
  const [lines, setLines] = useState<ChatLine[]>([]);
  const [conversationId, setConversationId] = useState<string>();
  const [state, setState] = useState<ChatState>("idle");
  const enabled = capabilities.data?.features.find((item) => item.feature === feature)?.enabled;

  async function send(retryQuestion?: string) {
    const question = retryQuestion ?? message.trim();
    if (!question || state === "loading") return;
    setLastQuestion(question);
    if (!retryQuestion) setLines((current) => [...current, { role: "user", text: question }]);
    setMessage("");
    setState("loading");
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 20_000);
    try {
      const response = await fetch("/api/ai/chat", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ conversationId, feature, message: question, context }), signal: controller.signal });
      if (!response.ok) {
        const payload = await response.text();
        const parsed = JSON.parse(payload) as { error?: string };
        setState(errorState(response.status, parsed.error));
        return;
      }
      if (response.headers.get("content-type")?.includes("application/json")) {
        const event = await response.json() as { answer: string; messageId?: string; citations?: Citation[]; conversationId?: string };
        setConversationId(event.conversationId);
        setLines((current) => [...current, { role: "assistant", text: event.answer, messageId: event.messageId, citations: event.citations }]);
      } else {
        if (!response.body) throw new Error("AI_STREAM_BODY_MISSING");
        const lineId = crypto.randomUUID();
        let streamedText = "";
        setLines((current) => [...current, { id: lineId, role: "assistant", text: "" }]);
        const event = await consumeValidatedAnswerStream(response.body, (delta) => {
          streamedText += delta;
          setLines((current) => current.map((line) => line.id === lineId ? { ...line, text: streamedText } : line));
        });
        setConversationId(event.conversationId);
        setLines((current) => current.map((line) => line.id === lineId ? { ...line, messageId: event.messageId, citations: event.citations } : line));
      }
      setState("idle");
    } catch (error) {
      setState(error instanceof DOMException && error.name === "AbortError" ? "timeout" : "error");
    } finally {
      window.clearTimeout(timeout);
    }
  }

  if (capabilities.isLoading) return <div className="rounded-2xl border border-slate-200 bg-white p-6 text-sm text-slate-500">Memuat Tutor AI…</div>;
  if (capabilities.error) return <div className="rounded-2xl border border-rose-200 bg-rose-50 p-6 text-sm text-rose-700">Status Tutor AI gagal dimuat. <button type="button" className="font-black underline" onClick={() => capabilities.refetch()}>Coba lagi</button></div>;
  if (!enabled) return <div className="rounded-2xl border border-amber-200 bg-amber-50 p-6"><p className="font-bold text-amber-950">Tutor AI belum tersedia</p><p className="mt-1 text-sm text-amber-800">{capabilities.data?.activeExam ? "AI dikunci selama ujian aktif untuk melindungi integritas jawaban." : "Fitur, paket, provider, atau sumber materi masih menunggu aktivasi admin."}</p></div>;

  return <section className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
    <header className="border-b border-slate-100 px-6 py-5"><p className="text-xs font-black uppercase tracking-[0.18em] text-orange-600">Tutor berbasis materi</p><h2 className="mt-1 text-xl font-black text-slate-950">Tanya dalam bahasa Indonesia atau Jepang</h2><p className="mt-1 text-sm text-slate-500">Jawaban AI adalah pelengkap. Pembahasan resmi tetap sumber utama.</p></header>
    <div aria-live="polite" className="min-h-72 space-y-4 bg-slate-50/60 p-6">
      {!lines.length ? <p className="text-sm text-slate-500">Belum ada percakapan. Jawaban hanya akan memakai materi yang berizin dan menampilkan sumber.</p> : lines.map((line, index) => <div key={line.id ?? index} className={`max-w-[88%] rounded-2xl px-4 py-3 text-sm leading-6 ${line.role === "user" ? "ml-auto bg-slate-950 text-white" : "bg-white text-slate-800 ring-1 ring-slate-200"}`}>
        <p className="whitespace-pre-wrap">{line.text}</p>
        {line.citations?.length ? <div className="mt-3 space-y-2 border-t border-slate-100 pt-2 text-xs text-slate-500">{line.citations.map((citation) => <div key={`${citation.rank}-${citation.chunkId}`}><span>[{citation.rank}] {citation.quotedSpan}</span>{citation.sourceHref ? <a href={citation.sourceHref} className="ml-2 font-black text-orange-700 underline">Buka {citation.sourceTitle ?? "sumber"}</a> : <span className="ml-2 font-semibold">{citation.sourceTitle}</span>}{citation.page ? <span> · halaman {citation.page}</span> : null}{citation.timestampSeconds != null ? <span> · detik {citation.timestampSeconds}</span> : null}</div>)}</div> : null}
        {line.role === "assistant" && line.messageId ? <div className="mt-3 flex flex-wrap gap-2 border-t border-slate-100 pt-3"><button type="button" disabled={feedback.isPending} onClick={() => feedback.mutate({ messageId: line.messageId!, rating: 5, consentToShare: false })} className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-black text-emerald-700">Membantu</button><button type="button" disabled={feedback.isPending} onClick={() => feedback.mutate({ messageId: line.messageId!, rating: 1, reason: "Dilaporkan dari percakapan", consentToShare: true })} className="rounded-full bg-rose-50 px-3 py-1 text-xs font-black text-rose-700">Laporkan ke admin</button></div> : null}
      </div>)}
      {state === "loading" ? <p className="text-sm font-semibold text-orange-600">Menyusun jawaban dan memeriksa citation…</p> : null}
      {state === "timeout" ? <p className="text-sm text-rose-700">Permintaan melewati batas 20 detik.</p> : null}
      {state === "rate_limit" ? <p className="text-sm text-rose-700">Terlalu banyak permintaan bersamaan. Tunggu sebentar lalu coba lagi.</p> : null}
      {state === "token_limit" ? <p className="text-sm text-rose-700">Batas token harian tercapai. Coba lagi setelah kuota diperbarui.</p> : null}
      {state === "provider_unavailable" ? <p className="text-sm text-rose-700">Provider AI sedang tidak tersedia.</p> : null}
      {state === "feature_disabled" ? <p className="text-sm text-amber-700">Fitur AI sedang dinonaktifkan atau tidak termasuk paket Anda.</p> : null}
      {state === "content_not_eligible" ? <p className="text-sm text-amber-700">Materi ini belum eligible untuk diproses AI.</p> : null}
      {state === "active_exam" ? <p className="text-sm text-amber-700">AI tidak tersedia selama ujian aktif.</p> : null}
      {state === "error" ? <p className="text-sm text-rose-700">Jawaban gagal divalidasi. Materi resmi tidak terpengaruh.</p> : null}
      {!["idle", "loading"].includes(state) && lastQuestion ? <button type="button" onClick={() => void send(lastQuestion)} className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-black text-slate-700">Coba lagi</button> : null}
      {feedback.isSuccess ? <p className="text-xs font-semibold text-emerald-700">Feedback tersimpan.</p> : null}
    </div>
    <div className="flex gap-3 border-t border-slate-100 p-4"><textarea value={message} onChange={(event) => setMessage(event.target.value)} maxLength={4000} rows={2} placeholder="Tulis pertanyaan…" className="min-h-14 flex-1 resize-none rounded-2xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-orange-400"/><button type="button" onClick={() => void send()} disabled={!message.trim() || state === "loading"} className="rounded-2xl bg-orange-600 px-5 text-sm font-black text-white disabled:opacity-40">Kirim</button></div>
  </section>;
}
