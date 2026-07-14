"use client";

import { useState } from "react";
import { trpc } from "@/lib/trpc/client";
import { AdminLinkButton, EmptyState, formatDateTime, formatDuration, StatusBadge } from "@/components/admin/KaigoMonitoringShared";

type ActivityFilter = "all" | "not_started" | "in_progress" | "completed" | "active_7d" | "inactive_7d" | "below_target";
type SortField = "name" | "lastActivityAt" | "progressPercent" | "completedVideos" | "watchedSeconds";

export default function VideoMonitoringStudentsPage() {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [activity, setActivity] = useState<ActivityFilter>("all");
  const [playlistId, setPlaylistId] = useState("");
  const [videoId, setVideoId] = useState("");
  const [sortBy, setSortBy] = useState<SortField>("lastActivityAt");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("desc");

  const { data: options } = trpc.adminVideo.monitoringOptions.useQuery();
  const queryInput = {
    page,
    limit: 20,
    search: search || undefined,
    activity,
    playlistId: playlistId || undefined,
    videoId: videoId || undefined,
    sortBy,
    sortDir,
  };
  const { data, isLoading } = trpc.adminVideo.monitoringStudents.useQuery(queryInput);
  const exportMutation = trpc.adminVideo.exportMonitoringStudentsCsv.useMutation({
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
          <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#F97316]">Video Belajar</p>
          <h1 className="mt-1 text-2xl font-black tracking-tight text-slate-950">Monitoring Siswa</h1>
          <p className="mt-1 text-xs font-semibold text-slate-500">Pantau progres keseluruhan, durasi tonton, dan aktivitas terakhir siswa.</p>
        </div>
        <button
          onClick={() => exportMutation.mutate({ ...queryInput, limit: 5000 })}
          className="rounded-xl bg-[#F97316] px-4 py-2.5 text-xs font-black uppercase tracking-wider text-white disabled:bg-slate-300"
          disabled={exportMutation.isPending}
        >
          Export CSV
        </button>
      </div>

      <div className="grid grid-cols-1 gap-3 rounded-2xl bg-white p-4 shadow-sm md:grid-cols-4 xl:grid-cols-7">
        <input value={search} onChange={(e) => { setSearch(e.target.value); setPage(1); }} placeholder="Cari nama/email" className="rounded-xl bg-slate-50 px-3 py-2 text-xs font-semibold outline-none ring-orange-200 focus:ring-1 md:col-span-2" />
        <select value={activity} onChange={(e) => { setActivity(e.target.value as ActivityFilter); setPage(1); }} className="rounded-xl bg-slate-50 px-3 py-2 text-xs font-bold outline-none">
          <option value="all">Semua aktivitas</option>
          <option value="not_started">Belum mulai</option>
          <option value="in_progress">Sedang belajar</option>
          <option value="completed">Selesai seluruh materi</option>
          <option value="active_7d">Aktif 7 hari</option>
          <option value="inactive_7d">Tidak aktif &gt; 7 hari</option>
          <option value="below_target">Progres &lt; 30%</option>
        </select>
        <select value={playlistId} onChange={(e) => { setPlaylistId(e.target.value); setPage(1); }} className="rounded-xl bg-slate-50 px-3 py-2 text-xs font-bold outline-none">
          <option value="">Semua playlist</option>
          {options?.playlists.map((item) => <option key={item.id} value={item.id}>{item.title}</option>)}
        </select>
        <select value={videoId} onChange={(e) => { setVideoId(e.target.value); setPage(1); }} className="rounded-xl bg-slate-50 px-3 py-2 text-xs font-bold outline-none">
          <option value="">Semua video</option>
          {options?.videos.map((item) => <option key={item.id} value={item.id}>{item.title}</option>)}
        </select>
        <select value={sortBy} onChange={(e) => setSortBy(e.target.value as SortField)} className="rounded-xl bg-slate-50 px-3 py-2 text-xs font-bold outline-none">
          <option value="lastActivityAt">Terakhir aktif</option>
          <option value="name">Nama</option>
          <option value="progressPercent">Progres</option>
          <option value="completedVideos">Video selesai</option>
          <option value="watchedSeconds">Durasi</option>
        </select>
        <select value={sortDir} onChange={(e) => setSortDir(e.target.value as "asc" | "desc")} className="rounded-xl bg-slate-50 px-3 py-2 text-xs font-bold outline-none">
          <option value="desc">Desc</option>
          <option value="asc">Asc</option>
        </select>
      </div>

      <div className="overflow-x-auto rounded-2xl bg-white p-3 shadow-sm">
        {isLoading ? (
          <div className="h-48 animate-pulse rounded-xl bg-slate-50" />
        ) : !data?.items.length ? (
          <EmptyState title="Belum ada data sesuai filter" description="Aktivitas video akan muncul setelah siswa membuka dan memutar video." />
        ) : (
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="bg-slate-50 text-[10px] font-black uppercase tracking-widest text-slate-400">
                <th className="rounded-l-xl px-4 py-3">Siswa</th>
                <th className="px-4 py-3">Progres</th>
                <th className="px-4 py-3 text-right">Video</th>
                <th className="px-4 py-3">Durasi</th>
                <th className="px-4 py-3">Terakhir aktif</th>
                <th className="px-4 py-3">Aktivitas</th>
                <th className="px-4 py-3">Status progres</th>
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
                  <td className="px-4 py-4 font-black text-slate-900">{item.progressPercent}%</td>
                  <td className="px-4 py-4 text-right font-black">{item.completedVideos}/{item.totalVideos}</td>
                  <td className="px-4 py-4 font-semibold">{formatDuration(item.watchedSeconds)}</td>
                  <td className="px-4 py-4 font-semibold text-slate-600">{formatDateTime(item.lastActivityAt)}</td>
                  <td className="px-4 py-4"><StatusBadge status={item.activityStatus} /></td>
                  <td className="px-4 py-4"><StatusBadge status={item.progressStatus} /></td>
                  <td className="px-4 py-4 text-right"><AdminLinkButton href={`/admin/video/monitoring-siswa/${item.id}`}>Detail</AdminLinkButton></td>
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
