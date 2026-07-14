export default function KaigoAssignmentsPlaceholderPage() {
  return (
    <div className="space-y-5">
      <div>
        <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#F97316]">Kaigo Fukushi</p>
        <h1 className="mt-1 text-2xl font-black tracking-tight text-slate-950">Penugasan</h1>
        <p className="mt-1 text-xs font-semibold text-slate-500">Struktur menu sudah disiapkan. Fitur assignment, deadline, kelas/grup, dan notifikasi masuk prioritas tahap berikutnya.</p>
      </div>
      <div className="rounded-2xl bg-white p-6 shadow-sm">
        <p className="text-sm font-black text-slate-900">Belum ada penugasan aktif.</p>
        <p className="mt-2 max-w-2xl text-xs font-semibold leading-5 text-slate-500">Fondasi monitoring sudah mencatat attempt dan jawaban per soal, sehingga fitur penugasan nanti dapat mengunci target paket, bidang, deadline, dan laporan kepatuhan.</p>
      </div>
    </div>
  );
}
