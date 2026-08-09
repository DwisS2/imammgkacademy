import { AiChatPanel } from "@/components/ai/AiChatPanel";

export default function AiTutorPage() {
  return <main className="mx-auto min-h-screen max-w-5xl px-4 py-10 sm:px-6"><div className="mb-8"><p className="text-sm font-black uppercase tracking-[0.2em] text-orange-600">AI Learning Lab</p><h1 className="mt-2 text-4xl font-black tracking-tight text-slate-950">Tutor Jepang yang bisa menunjukkan sumbernya.</h1><p className="mt-3 max-w-2xl text-slate-600">Gunakan untuk memahami materi yang sudah tersedia di platform. Tutor akan menolak bila context tidak cukup.</p></div><AiChatPanel /></main>;
}
