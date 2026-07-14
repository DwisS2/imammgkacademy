"use client";

import { useState } from "react";
import { trpc } from "@/lib/trpc/client";
import { AdminLinkButton, EmptyState, formatDateTime, formatDuration, StatusBadge } from "@/components/admin/KaigoMonitoringShared";

type ActivityFilter = "all" | "has_practiced" | "not_started" | "active_7d" | "inactive_7d" | "low_accuracy";
type SortField = "name" | "lastActivityAt" | "totalAttempts" | "totalAnswered" | "accuracy" | "totalDurationSeconds";
type SortDirection = "asc" | "desc";

export default function KaigoMonitoringStudentsPage() {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [activity, setActivity] = useState<ActivityFilter>("all");
  const [year, setYear] = useState("");
  const [subjectId, setSubjectId] = useState("");
  const [status, setStatus] = useState("");
  const [sortBy, setSortBy] = useState<SortField>("lastActivityAt");
  const [sortDir, setSortDir] = useState<SortDirection>("desc");

  const { data: years = [] } = trpc.questions.years.useQuery();
  const { data: subjects = [] } = trpc.questions.subjects.useQuery();
  const queryInput = {
    page,
    limit: 20,
    search: search || undefined,
    activity,
    year: year ? Number(year) : undefined,
    subjectId: subjectId ? Number(subjectId) : undefined,
    status: status || undefined,
    sortBy,
    sortDir,
  };
  const { data, isLoading } = trpc.adminKaigoMonitoring.listStudents.useQuery(queryInput);
  const exportMutation = trpc.adminKaigoMonitoring.exportStudentsCsv.useMutation({
    onSuccess: (file) => {
      const blob = new Blob([file.content], { type: "text/csv;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = file.filename;
      link.click();
      URL.revokeObjectURL(url);
    },
  });

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#F97316]">Kaigo Fukushi</p>
          <h1 className="mt-1 text-2xl font-black tracking-tight text-slate-950">Monitoring Siswa</h1>
          <p className="mt-1 text-xs font-semibold text-slate-500">Pantau progres latihan, akurasi, status belajar, dan aktivitas terakhir siswa.</p>
        </div>
        <button
          onClick={() => exportMutation.mutate({ ...queryInput, limit: 5000 })}
          className="rounded-xl bg-[#F97316] px-4 py-2.5 text-xs font-black uppercase tracking-wider text-white hover:bg-[#EA580C] disabled:bg-slate-300"
          disabled={exportMutation.isPending}
        >
          Export CSV
        </button>
      </div>

      <div className="grid grid-cols-1 gap-3 rounded-2xl bg-white p-4 shadow-sm md:grid-cols-4 xl:grid-cols-8">
        <input value={search} onChange={(e) => { setSearch(e.target.value); setPage(1); }} placeholder="Cari nama/email" className="rounded-xl bg-slate-50 px-3 py-2 text-xs font-semibold outline-none ring-orange-200 focus:ring-1 md:col-span-2" />
        <select value={activity} onChange={(e) => { setActivity(e.target.value as ActivityFilter); setPage(1); }} className="rounded-xl bg-slate-50 px-3 py-2 text-xs font-bold outline-none">
          <option value="all">Semua aktivitas</option>
          <option value="has_practiced">Sudah latihan</option>
          <option value="not_started">Belum mulai</option>
          <option value="active_7d">Aktif 7 hari</option>
          <option value="inactive_7d">Tidak aktif &gt; 7 hari</option>
          <option value="low_accuracy">Akurasi &lt; 60%</option>
        </select>
        <select value={year} onChange={(e) => { setYear(e.target.value); setPage(1); }} className="rounded-xl bg-slate-50 px-3 py-2 text-xs font-bold outline-none">
          <option value="">Semua tahun</option>
          {years.map((item) => <option key={item.year} value={item.year}>{item.year}</option>)}
        </select>
        <select value={subjectId} onChange={(e) => { setSubjectId(e.target.value); setPage(1); }} className="rounded-xl bg-slate-50 px-3 py-2 text-xs font-bold outline-none">
          <option value="">Semua bidang</option>
          {subjects.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}
        </select>
        <select value={status} onChange={(e) => { setStatus(e.target.value); setPage(1); }} className="rounded-xl bg-slate-50 px-3 py-2 text-xs font-bold outline-none">
          <option value="">Semua status</option>
          {["Belum mulai", "Baru mulai", "Aktif", "Tidak aktif", "Perlu perhatian", "Progres baik", "Siap ujian"].map((item) => <option key={item} value={item}>{item}</option>)}
        </select>
        <select value={sortBy} onChange={(e) => setSortBy(e.target.value as SortField)} className="rounded-xl bg-slate-50 px-3 py-2 text-xs font-bold outline-none">
          <option value="lastActivityAt">Terakhir aktif</option>
          <option value="name">Nama</option>
          <option value="totalAttempts">Jumlah sesi</option>
          <option value="totalAnswered">Jumlah soal</option>
          <option value="accuracy">Akurasi</option>
          <option value="totalDurationSeconds">Durasi</option>
        </select>
        <select value={sortDir} onChange={(e) => setSortDir(e.target.value as SortDirection)} className="rounded-xl bg-slate-50 px-3 py-2 text-xs font-bold outline-none">
          <option value="desc">Desc</option>
          <option value="asc">Asc</option>
        </select>
      </div>

      <div className="overflow-x-auto rounded-2xl bg-white p-3 shadow-sm">
        {isLoading ? (
          <div className="h-48 animate-pulse rounded-xl bg-slate-50" />
        ) : !data?.items.length ? (
          <EmptyState title="Belum ada data sesuai filter" description="Aktivitas siswa akan muncul setelah siswa mulai mengerjakan latihan atau paket ujian." />
        ) : (
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="bg-slate-50 text-[10px] font-black uppercase tracking-widest text-slate-400">
                <th className="rounded-l-xl px-4 py-3">Siswa</th>
                <th className="px-4 py-3">Terakhir aktif</th>
                <th className="px-4 py-3 text-right">Sesi</th>
                <th className="px-4 py-3 text-right">Soal</th>
                <th className="px-4 py-3 text-right">Paket</th>
                <th className="px-4 py-3 text-right">Akurasi</th>
                <th className="px-4 py-3">Durasi</th>
                <th className="px-4 py-3">Status</th>
                <th className="rounded-r-xl px-4 py-3 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {data.items.map((item) => (
                <tr key={item.id} className="hover:bg-orange-50/20">
                  <td className="px-4 py-4">
                    <p className="font-black text-slate-900">{item.name || "Tanpa nama"}</p>
                    <p className="mt-0.5 text-[11px] font-semibold text-slate-500">{item.email}</p>
                  </td>
                  <td className="px-4 py-4 font-semibold text-slate-600">{formatDateTime(item.lastActivityAt)}</td>
                  <td className="px-4 py-4 text-right font-black">{item.totalAttempts}</td>
                  <td className="px-4 py-4 text-right font-black">{item.totalAnswered}</td>
                  <td className="px-4 py-4 text-right font-black">{item.completedPackages}</td>
                  <td className="px-4 py-4 text-right font-black">{item.accuracy}%</td>
                  <td className="px-4 py-4 font-semibold">{formatDuration(item.totalDurationSeconds)}</td>
                  <td className="px-4 py-4"><StatusBadge status={item.status} /></td>
                  <td className="px-4 py-4 text-right"><AdminLinkButton href={`/admin/kaigofukushi/monitoring-siswa/${item.id}`}>Detail</AdminLinkButton></td>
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
