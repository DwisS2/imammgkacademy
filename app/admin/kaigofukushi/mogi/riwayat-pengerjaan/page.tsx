"use client";

import { useState } from "react";
import Link from "next/link";
import { trpc } from "@/lib/trpc/client";
import { EmptyState, formatDateTime, formatDuration } from "@/components/admin/KaigoMonitoringShared";

export default function MogiAttemptHistoryPage() {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [examId, setExamId] = useState("");
  const [status, setStatus] = useState("");
  const { data: exams = [] } = trpc.adminMogi.listExams.useQuery();
  const { data, isLoading } = trpc.adminMogi.listAttempts.useQuery({ page, limit: 20, search: search || undefined, examId: examId || undefined, status: status || undefined });

  return (
    <div className="space-y-5">
      <div>
        <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#F97316]">Kaigo Fukushi / MOGI Tryout</p>
        <h1 className="mt-1 text-2xl font-black tracking-tight text-slate-950">Riwayat Pengerjaan MOGI</h1>
        <p className="mt-1 text-xs font-semibold text-slate-500">Seluruh attempt 模擬試験 siswa, termasuk sesi aktif, selesai, dan abandoned.</p>
      </div>

      <div className="grid grid-cols-1 gap-3 rounded-2xl bg-white p-4 shadow-sm md:grid-cols-4">
        <input value={search} onChange={(event) => { setSearch(event.target.value); setPage(1); }} placeholder="Cari siswa" className="rounded-xl bg-slate-50 px-3 py-2 text-xs font-semibold outline-none md:col-span-2" />
        <select value={examId} onChange={(event) => { setExamId(event.target.value); setPage(1); }} className="rounded-xl bg-slate-50 px-3 py-2 text-xs font-bold outline-none">
          <option value="">Semua ujian</option>
          {exams.map((exam) => <option key={exam.id} value={exam.id}>{exam.round}</option>)}
        </select>
        <select value={status} onChange={(event) => { setStatus(event.target.value); setPage(1); }} className="rounded-xl bg-slate-50 px-3 py-2 text-xs font-bold outline-none">
          <option value="">Semua status</option>
          <option value="active">Sedang mengerjakan</option>
          <option value="completed">Selesai</option>
          <option value="abandoned">Abandoned</option>
        </select>
      </div>

      <div className="overflow-x-auto rounded-2xl bg-white p-3 shadow-sm">
        {isLoading ? <div className="h-48 animate-pulse rounded-xl bg-slate-50" /> : !data?.items.length ? (
          <EmptyState title="Belum ada riwayat MOGI" description="Attempt siswa akan muncul setelah sesi MOGI dimulai." />
        ) : (
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="bg-slate-50 text-[10px] font-black uppercase tracking-widest text-slate-400">
                <th className="rounded-l-xl px-4 py-3">Siswa</th><th className="px-4 py-3">Ujian</th><th className="px-4 py-3">Mulai</th><th className="px-4 py-3">Selesai</th><th className="px-4 py-3">Status</th><th className="px-4 py-3 text-right">Soal</th><th className="px-4 py-3 text-right">Benar/Salah/Skip</th><th className="px-4 py-3 text-right">Nilai</th><th className="px-4 py-3">Durasi</th><th className="rounded-r-xl px-4 py-3 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {data.items.map((item) => (
                <tr key={item.id}>
                  <td className="px-4 py-4"><p className="font-black">{item.studentName || "Tanpa nama"}</p><p className="text-[11px] font-semibold text-slate-500">{item.studentEmail}</p></td>
                  <td className="px-4 py-4 font-black">{item.round}</td>
                  <td className="px-4 py-4 font-semibold">{formatDateTime(item.startedAt)}</td>
                  <td className="px-4 py-4 font-semibold">{formatDateTime(item.completedAt)}</td>
                  <td className="px-4 py-4 font-semibold">{item.status}</td>
                  <td className="px-4 py-4 text-right font-black">{item.answered}/{item.totalQuestions}</td>
                  <td className="px-4 py-4 text-right font-black">{item.correct}/{Math.max(0, item.answered - item.correct)}/{item.skipped}</td>
                  <td className="px-4 py-4 text-right font-black">{item.scorePercent}%</td>
                  <td className="px-4 py-4 font-semibold">{formatDuration(item.durationSeconds)}</td>
                  <td className="px-4 py-4 text-right"><Link href={`/admin/kaigofukushi/mogi/riwayat-pengerjaan/${item.id}`} className="rounded-xl bg-slate-900 px-3 py-2 text-[10px] font-black uppercase tracking-wider text-white">Detail</Link></td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {data && data.totalPages > 1 && (
        <div className="flex items-center justify-end gap-2">
          <button disabled={page <= 1} onClick={() => setPage((current) => current - 1)} className="rounded-xl bg-white px-4 py-2 text-xs font-black disabled:opacity-40">Prev</button>
          <span className="text-xs font-black text-slate-500">{page} / {data.totalPages}</span>
          <button disabled={page >= data.totalPages} onClick={() => setPage((current) => current + 1)} className="rounded-xl bg-white px-4 py-2 text-xs font-black disabled:opacity-40">Next</button>
        </div>
      )}
    </div>
  );
}
