"use client";

import { useState } from "react";
import { trpc } from "@/lib/trpc/client";
import { AdminLinkButton, EmptyState, formatDateTime, formatDuration, MetricCard } from "@/components/admin/KaigoMonitoringShared";

type PlaylistVideoRow = {
  id: string;
  title: string;
  started: number;
  completed: number;
  completion_rate: number;
  avg_progress: number;
};

type LaggingStudentRow = {
  id: string;
  name: string | null;
  email: string;
  progress_percent: number;
  last_activity_at: Date | string | null;
};

export default function PlaylistAnalyticsPage() {
  const [playlistId, setPlaylistId] = useState<string | undefined>();
  const { data, isLoading } = trpc.adminVideo.playlistAnalytics.useQuery({ playlistId });

  if (isLoading) return <div className="h-64 animate-pulse rounded-2xl bg-white" />;
  if (!data?.selected) return <EmptyState title="Belum ada playlist" description="Tambahkan playlist terlebih dahulu untuk melihat analitik." />;

  return (
    <div className="space-y-5">
      <div>
        <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#F97316]">Video Belajar</p>
        <h1 className="mt-1 text-2xl font-black tracking-tight text-slate-950">Analitik Playlist</h1>
        <p className="mt-1 text-xs font-semibold text-slate-500">Pantau progres playlist, video yang sulit diselesaikan, dan peserta tertinggal.</p>
      </div>

      <select value={playlistId ?? data.selected.id} onChange={(e) => setPlaylistId(e.target.value)} className="w-full rounded-xl bg-white px-3 py-2.5 text-xs font-bold outline-none shadow-sm md:w-96">
        {data.playlists.map((item) => <option key={item.id} value={item.id}>{item.title}</option>)}
      </select>

      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
        <MetricCard label="Total siswa" value={data.selected.totalStudents} />
        <MetricCard label="Sudah mulai" value={data.selected.startedStudents} />
        <MetricCard label="Selesai" value={data.selected.completedStudents} />
        <MetricCard label="Rata-rata progres" value={`${data.selected.avgProgress}%`} />
        <MetricCard label="Rata-rata durasi" value={formatDuration(data.selected.avgWatchedSeconds)} />
        <MetricCard label="Total video" value={data.selected.totalVideos} />
      </div>

      <section className="overflow-x-auto rounded-2xl bg-white p-3 shadow-sm">
        <h2 className="px-1 pb-3 text-sm font-black text-slate-900">Urutan Video Dengan Drop-off Tertinggi</h2>
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="bg-slate-50 text-[10px] font-black uppercase tracking-widest text-slate-400">
              <th className="rounded-l-xl px-4 py-3">Video</th>
              <th className="px-4 py-3 text-right">Mulai</th>
              <th className="px-4 py-3 text-right">Selesai</th>
              <th className="px-4 py-3 text-right">Completion</th>
              <th className="rounded-r-xl px-4 py-3 text-right">Avg progress</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {(data.videos as PlaylistVideoRow[]).map((item) => (
              <tr key={item.id}>
                <td className="px-4 py-4 font-black text-slate-900">{item.title}</td>
                <td className="px-4 py-4 text-right font-black">{item.started}</td>
                <td className="px-4 py-4 text-right font-black">{item.completed}</td>
                <td className="px-4 py-4 text-right font-black">{item.completion_rate}%</td>
                <td className="px-4 py-4 text-right font-black">{item.avg_progress}%</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section className="overflow-x-auto rounded-2xl bg-white p-3 shadow-sm">
        <h2 className="px-1 pb-3 text-sm font-black text-slate-900">Peserta Tertinggal</h2>
        {data.laggingStudents.length === 0 ? (
          <p className="py-8 text-center text-xs font-semibold text-slate-400">Tidak ada peserta tertinggal pada playlist ini.</p>
        ) : (
          <table className="w-full text-left text-xs">
            <tbody className="divide-y divide-slate-100">
              {(data.laggingStudents as LaggingStudentRow[]).map((item) => (
                <tr key={item.id}>
                  <td className="px-3 py-3">
                    <p className="font-black text-slate-900">{item.name || "Tanpa nama"}</p>
                    <p className="text-[11px] font-semibold text-slate-500">{item.email}</p>
                  </td>
                  <td className="px-3 py-3 text-right font-black">{item.progress_percent}%</td>
                  <td className="px-3 py-3 font-semibold">{formatDateTime(item.last_activity_at)}</td>
                  <td className="px-3 py-3 text-right"><AdminLinkButton href={`/admin/video/monitoring-siswa/${item.id}`}>Detail</AdminLinkButton></td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>
    </div>
  );
}
