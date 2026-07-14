"use client";

import { use } from "react";
import Link from "next/link";
import { trpc } from "@/lib/trpc/client";
import { BarList, EmptyState, formatDateTime, formatDuration, MetricCard, StatusBadge } from "@/components/admin/KaigoMonitoringShared";

type PlaylistProgressRow = {
  id: string;
  title: string;
  total_videos: number;
  completed_videos: number;
  progress_percent: number;
};

type VideoProgressRow = {
  id: string;
  title: string;
  playlistTitle: string;
  status: string;
  progressPercent: number;
  watchedSeconds: number;
  lastPositionSeconds: number;
  durationSeconds: number;
  lastActivityAt: Date | string | null;
  completedAt: Date | string | null;
};

type ActivityRow = {
  date: Date | string | null;
  videoTitle: string;
  event: string;
  positionSeconds: number;
};

type StudentSummary = {
  lastActivityAt: Date | string | null;
  startedVideos: number;
  completedVideos: number;
  totalVideos: number;
  watchedSeconds: number;
  avgCompletion: number;
  playlistCompleted: number;
  activityStatus: string;
  progressStatus: string;
};

export default function VideoMonitoringStudentDetailPage({ params }: { params: Promise<{ userId: string }> }) {
  const { userId } = use(params);
  const { data, isLoading } = trpc.adminVideo.monitoringStudentDetail.useQuery({ userId });

  if (isLoading) return <div className="h-64 animate-pulse rounded-2xl bg-white" />;
  if (!data) return <EmptyState title="Siswa tidak ditemukan" description="Data monitoring video siswa tidak tersedia." />;
  const summary = data.summary as StudentSummary;

  return (
    <div className="space-y-5">
      <div>
        <Link href="/admin/video/monitoring-siswa" className="text-[10px] font-black uppercase tracking-[0.2em] text-[#F97316]">Kembali ke Monitoring</Link>
        <h1 className="mt-2 text-2xl font-black tracking-tight text-slate-950">{data.student.name || "Tanpa nama"}</h1>
        <p className="mt-1 text-xs font-semibold text-slate-500">{data.student.email} · Bergabung {formatDateTime(data.student.createdAt)}</p>
        <div className="mt-3 flex flex-wrap gap-2">
          <StatusBadge status={summary.activityStatus} />
          <StatusBadge status={summary.progressStatus} />
        </div>
      </div>

      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
        <MetricCard label="Progres" value={`${summary.totalVideos ? Math.round((summary.completedVideos / summary.totalVideos) * 100) : 0}%`} />
        <MetricCard label="Video dimulai" value={summary.startedVideos} />
        <MetricCard label="Video selesai" value={`${summary.completedVideos}/${summary.totalVideos}`} />
        <MetricCard label="Durasi tonton" value={formatDuration(summary.watchedSeconds)} />
        <MetricCard label="Rata-rata completion" value={`${summary.avgCompletion}%`} />
        <MetricCard label="Playlist selesai" value={summary.playlistCompleted} />
        <MetricCard label="Terakhir aktif" value={formatDateTime(summary.lastActivityAt)} />
      </div>

      <section className="rounded-2xl bg-white p-4 shadow-sm">
        <h2 className="text-sm font-black text-slate-900">Progres per Playlist</h2>
        <div className="mt-4">
          <BarList items={(data.playlists as PlaylistProgressRow[]).map((item) => ({ ...item, label: `${item.title} · ${item.completed_videos}/${item.total_videos}` }))} labelKey="label" valueKey="progress_percent" />
        </div>
      </section>

      <section className="overflow-x-auto rounded-2xl bg-white p-3 shadow-sm">
        <h2 className="px-1 pb-3 text-sm font-black text-slate-900">Progres per Video</h2>
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="bg-slate-50 text-[10px] font-black uppercase tracking-widest text-slate-400">
              <th className="rounded-l-xl px-4 py-3">Video</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3 text-right">Progress</th>
              <th className="px-4 py-3">Watched</th>
              <th className="px-4 py-3">Posisi</th>
              <th className="px-4 py-3">Durasi</th>
              <th className="px-4 py-3">Terakhir</th>
              <th className="rounded-r-xl px-4 py-3">Selesai</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {(data.videos as VideoProgressRow[]).map((item) => (
              <tr key={item.id}>
                <td className="px-4 py-4">
                  <p className="font-black text-slate-900">{item.title}</p>
                  <p className="mt-0.5 text-[11px] font-semibold text-slate-500">{item.playlistTitle}</p>
                </td>
                <td className="px-4 py-4"><StatusBadge status={item.status === "completed" ? "Selesai" : item.status === "not_started" ? "Belum mulai" : "Aktif"} /></td>
                <td className="px-4 py-4 text-right font-black">{item.progressPercent}%</td>
                <td className="px-4 py-4 font-semibold">{formatDuration(item.watchedSeconds)}</td>
                <td className="px-4 py-4 font-semibold">{formatDuration(item.lastPositionSeconds)}</td>
                <td className="px-4 py-4 font-semibold">{formatDuration(item.durationSeconds)}</td>
                <td className="px-4 py-4 font-semibold">{formatDateTime(item.lastActivityAt)}</td>
                <td className="px-4 py-4 font-semibold">{formatDateTime(item.completedAt)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section className="rounded-2xl bg-white p-4 shadow-sm">
        <h2 className="text-sm font-black text-slate-900">Riwayat Aktivitas Terakhir</h2>
        <div className="mt-3 divide-y divide-slate-100">
          {data.activity.length === 0 ? (
            <p className="py-6 text-center text-xs font-semibold text-slate-400">Belum ada aktivitas video.</p>
          ) : (data.activity as ActivityRow[]).map((item, index) => (
            <div key={`${item.videoTitle}-${index}`} className="grid gap-2 py-3 text-xs md:grid-cols-[160px_1fr_120px_120px]">
              <span className="font-semibold text-slate-500">{formatDateTime(item.date)}</span>
              <span className="font-black text-slate-900">{item.videoTitle}</span>
              <span className="font-semibold text-slate-500">{formatDuration(item.positionSeconds)}</span>
              <span className="font-semibold text-slate-500">{item.event}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
