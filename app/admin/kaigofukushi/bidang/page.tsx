"use client";

import { trpc } from "@/lib/trpc/client";

export default function KaigoSubjectsAdminPage() {
  const { data: subjects = [], isLoading } = trpc.questions.subjects.useQuery();
  return (
    <div className="space-y-5">
      <div>
        <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#F97316]">Kaigo Fukushi</p>
        <h1 className="mt-1 text-2xl font-black tracking-tight text-slate-950">Bidang</h1>
        <p className="mt-1 text-xs font-semibold text-slate-500">Daftar bidang aktual berdasarkan bank soal.</p>
      </div>
      <div className="rounded-2xl bg-white p-4 shadow-sm">
        {isLoading ? <div className="h-40 animate-pulse rounded-xl bg-slate-50" /> : (
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3">
            {subjects.map((item) => (
              <div key={item.id} className="rounded-xl bg-orange-50/40 p-4">
                <p className="text-[10px] font-black uppercase tracking-widest text-[#F97316]">Bidang {item.id}</p>
                <p className="mt-1 text-sm font-black text-slate-900">{item.name}</p>
                <p className="mt-1 text-xs font-semibold text-slate-500">{item.count} soal · {item.years} tahun</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
