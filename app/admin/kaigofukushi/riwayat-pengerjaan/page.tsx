"use client";

import { useState } from "react";
import Link from "next/link";
import { trpc } from "@/lib/trpc/client";
import { EmptyState, formatDateTime, formatDuration } from "@/components/admin/KaigoMonitoringShared";

export default function KaigoAttemptHistoryPage() {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [mode, setMode] = useState("");
  const [status, setStatus] = useState("");
  const [year, setYear] = useState("");
  const [subjectId, setSubjectId] = useState("");
  const [minScore, setMinScore] = useState("");
  const [maxScore, setMaxScore] = useState("");
  const { data: years = [] } = trpc.questions.years.useQuery();
  const { data: subjects = [] } = trpc.questions.subjects.useQuery();
  const { data, isLoading } = trpc.adminKaigoMonitoring.listAttempts.useQuery({
    page,
    limit: 20,
    search: search || undefined,
    mode: mode || undefined,
    status: status || undefined,
    year: year ? Number(year) : undefined,
    subjectId: subjectId ? Number(subjectId) : undefined,
    minScore: minScore ? Number(minScore) : undefined,
    maxScore: maxScore ? Number(maxScore) : undefined,
  });

  return (
    <div className="space-y-5">
      <div>
        <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#F97316]">Kaigo Fukushi</p>
        <h1 className="mt-1 text-2xl font-black tracking-tight text-slate-950">Riwayat Pengerjaan</h1>
        <p className="mt-1 text-xs font-semibold text-slate-500">Seluruh attempt latihan dan paket ujian siswa.</p>
      </div>

      <div className="grid grid-cols-1 gap-3 rounded-2xl bg-white p-4 shadow-sm md:grid-cols-4 xl:grid-cols-8">
        <input value={search} onChange={(e) => { setSearch(e.target.value); setPage(1); }} placeholder="Cari siswa" className="rounded-xl bg-slate-50 px-3 py-2 text-xs font-semibold outline-none md:col-span-2" />
        <select value={mode} onChange={(e) => { setMode(e.target.value); setPage(1); }} className="rounded-xl bg-slate-50 px-3 py-2 text-xs font-bold outline-none">
          <option value="">Semua jenis</option>
          <option value="year">Paket tahun</option>
          <option value="subject">Bidang</option>
          <option value="selection">Pilihan/acak</option>
        </select>
        <select value={status} onChange={(e) => { setStatus(e.target.value); setPage(1); }} className="rounded-xl bg-slate-50 px-3 py-2 text-xs font-bold outline-none">
          <option value="">Semua status</option>
          <option value="active">In progress</option>
          <option value="completed">Completed</option>
          <option value="abandoned">Abandoned</option>
        </select>
        <select value={year} onChange={(e) => { setYear(e.target.value); setPage(1); }} className="rounded-xl bg-slate-50 px-3 py-2 text-xs font-bold outline-none">
          <option value="">Semua tahun</option>
          {years.map((item) => <option key={item.year} value={item.year}>{item.year}</option>)}
        </select>
        <select value={subjectId} onChange={(e) => { setSubjectId(e.target.value); setPage(1); }} className="rounded-xl bg-slate-50 px-3 py-2 text-xs font-bold outline-none">
          <option value="">Semua bidang</option>
          {subjects.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}
        </select>
        <input value={minScore} onChange={(e) => setMinScore(e.target.value)} placeholder="Nilai min" type="number" className="rounded-xl bg-slate-50 px-3 py-2 text-xs font-semibold outline-none" />
        <input value={maxScore} onChange={(e) => setMaxScore(e.target.value)} placeholder="Nilai max" type="number" className="rounded-xl bg-slate-50 px-3 py-2 text-xs font-semibold outline-none" />
      </div>

      <div className="overflow-x-auto rounded-2xl bg-white p-3 shadow-sm">
        {isLoading ? <div className="h-48 animate-pulse rounded-xl bg-slate-50" /> : !data?.items.length ? (
          <EmptyState title="Belum ada riwayat" description="Attempt siswa akan muncul setelah sesi latihan dimulai." />
        ) : (
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="bg-slate-50 text-[10px] font-black uppercase tracking-widest text-slate-400">
                <th className="rounded-l-xl px-4 py-3">Siswa</th>
                <th className="px-4 py-3">Jenis</th>
                <th className="px-4 py-3">Paket/Bidang</th>
                <th className="px-4 py-3">Mulai</th>
                <th className="px-4 py-3">Selesai</th>
                <th className="px-4 py-3">Durasi</th>
                <th className="px-4 py-3 text-right">Soal</th>
                <th className="px-4 py-3 text-right">Nilai</th>
                <th className="px-4 py-3">Status</th>
                <th className="rounded-r-xl px-4 py-3 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {data.items.map((item) => (
                <tr key={item.id}>
                  <td className="px-4 py-4"><p className="font-black">{item.studentName || "Tanpa nama"}</p><p className="text-[11px] font-semibold text-slate-500">{item.studentEmail}</p></td>
                  <td className="px-4 py-4 font-bold">{item.modeLabel}</td>
                  <td className="px-4 py-4 font-bold">{item.title}</td>
                  <td className="px-4 py-4 font-semibold">{formatDateTime(item.startedAt)}</td>
                  <td className="px-4 py-4 font-semibold">{formatDateTime(item.completedAt)}</td>
                  <td className="px-4 py-4 font-semibold">{formatDuration(item.timeSpentSeconds)}</td>
                  <td className="px-4 py-4 text-right font-black">{item.answered}/{item.totalQuestions}</td>
                  <td className="px-4 py-4 text-right font-black">{item.scorePercent}%</td>
                  <td className="px-4 py-4 font-semibold">{item.statusLabel}</td>
                  <td className="px-4 py-4 text-right"><Link href={`/admin/kaigofukushi/riwayat-pengerjaan/${item.id}`} className="rounded-xl bg-slate-900 px-3 py-2 text-[10px] font-black uppercase tracking-wider text-white">Detail</Link></td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
