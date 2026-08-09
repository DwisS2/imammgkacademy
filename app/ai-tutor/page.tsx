import { AiChatPanel } from "@/components/ai/AiChatPanel";
import { AiLearningDashboard } from "@/components/ai/AiLearningDashboard";

export default function AiTutorPage() {
  return <main className="mx-auto min-h-screen max-w-6xl space-y-10 px-4 py-10 sm:px-6"><div><p className="text-sm font-black uppercase tracking-[0.2em] text-orange-600">AI Learning Lab</p><h1 className="mt-2 text-4xl font-black tracking-tight text-slate-950">Tutor Jepang yang bisa menunjukkan sumbernya.</h1><p className="mt-3 max-w-2xl text-slate-600">Gunakan untuk memahami materi, melihat weakness faktual, dan menyusun langkah belajar berikutnya. AI akan menolak bila context tidak cukup.</p></div><AiChatPanel /><AiLearningDashboard /></main>;
}
