import Link from "next/link";
import { AiLearningDashboard } from "@/components/ai/AiLearningDashboard";
import { AgentSessionNotice } from "@/components/ai/AgentSessionNotice";
import { auth } from "@/auth";
import { db } from "@/db";
import { resolveAiTutorAccess } from "@/lib/ai/entitlements";

export default async function AiTutorPage() {
  const session = await auth();
  const hasAccess = session?.user?.id ? await resolveAiTutorAccess(db, session.user.id) : false;
  if (!hasAccess) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#fffaf3] px-6">
        <section className="max-w-lg rounded-3xl bg-white p-8 text-center shadow-sm ring-1 ring-orange-100">
          <p className="text-sm font-black uppercase tracking-widest text-orange-600">Tutor AI</p>
          <h1 className="mt-3 text-2xl font-black text-slate-950">Akses Tutor AI belum diberikan</h1>
          <p className="mt-3 text-sm leading-6 text-slate-600">Hubungi administrator untuk meminta akses bantuan belajar AI.</p>
          <Link href="/theory" className="mt-6 inline-flex rounded-xl bg-orange-500 px-4 py-3 text-sm font-black text-white">Kembali belajar</Link>
        </section>
      </main>
    );
  }
  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top_right,rgba(251,146,60,0.12),transparent_34%),#fffaf3] px-4 py-8 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <Link href="/theory" className="text-sm font-black text-orange-700 hover:underline">← Kembali belajar</Link>
            <h1 className="mt-3 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">Kaigo AI Tutor</h1>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">Tutor bahasa Jepang yang memahami materi, progress, dan pola kesalahan belajarmu.</p>
          </div>
          <div className="rounded-2xl bg-white px-4 py-3 text-right shadow-sm ring-1 ring-orange-100">
            <p className="text-[10px] font-black uppercase tracking-[0.14em] text-orange-600">Hybrid Tutor</p>
            <p className="mt-1 text-xs font-semibold text-slate-500">JLPT · Kaigo · Japanese umum</p>
          </div>
        </div>
        <AgentSessionNotice />
        <AiLearningDashboard />
      </div>
    </main>
  );
}
