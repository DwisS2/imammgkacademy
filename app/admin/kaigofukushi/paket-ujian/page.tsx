"use client";

import { trpc } from "@/lib/trpc/client";

export default function KaigoExamPackagesAdminPage() {
  const { data: years = [], isLoading } = trpc.questions.years.useQuery();
  return (
    <div className="space-y-5">
      <div>
        <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#F97316]">Kaigo Fukushi</p>
        <h1 className="mt-1 text-2xl font-black tracking-tight text-slate-950">Paket Ujian</h1>
        <p className="mt-1 text-xs font-semibold text-slate-500">Paket tahunan dibentuk dari field tahun pada bank soal.</p>
      </div>
      <div className="overflow-x-auto rounded-2xl bg-white p-4 shadow-sm">
        {isLoading ? <div className="h-40 animate-pulse rounded-xl bg-slate-50" /> : (
          <table className="w-full text-left text-xs">
            <thead><tr className="bg-slate-50 text-[10px] font-black uppercase tracking-widest text-slate-400"><th className="rounded-l-xl px-4 py-3">Tahun</th><th className="px-4 py-3">Paket</th><th className="px-4 py-3 text-right">Soal</th><th className="rounded-r-xl px-4 py-3 text-right">Bidang</th></tr></thead>
            <tbody className="divide-y divide-slate-100">
              {years.map((item) => <tr key={item.year}><td className="px-4 py-4 font-black">{item.year}</td><td className="px-4 py-4 font-bold">{item.examRound}</td><td className="px-4 py-4 text-right font-black">{item.count}</td><td className="px-4 py-4 text-right font-black">{item.subjects}</td></tr>)}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
