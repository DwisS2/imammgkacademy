"use client";

import { useState } from "react";
import { trpc } from "@/lib/trpc/client";
import { AdminLinkButton, BarList, EmptyState, formatDateTime, formatDuration, MetricCard } from "@/components/admin/KaigoMonitoringShared";

export default function VideoAnalyticsPage() {
  const [videoId, setVideoId] = useState<string | undefined>();
  const { data, isLoading } = trpc.adminVideo.videoAnalytics.useQuery({ videoId });

  if (isLoading) return <div className="h-64 animate-pulse rounded-2xl bg-white" />;
  if (!data?.selected) return <EmptyState title="Belum ada video" description="Tambahkan video terlebih dahulu untuk melihat analitik." />;

  return (
    <div className="space-y-5">
      <div>
        <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#F97316]">Video Belajar</p>
        <h1 className="mt-1 text-2xl font-black tracking-tight text-slate-950">Analitik Video</h1>
        <p className="mt-1 text-xs font-semibold text-slate-500">Lihat start, completion, replay, dan distribusi progress per video.</p>
      </div>

      <select value={videoId ?? data.selected.id} onChange={(e) => setVideoId(e.target.value)} className="w-full rounded-xl bg-white px-3 py-2.5 text-xs font-bold outline-none shadow-sm md:w-96">
        {data.videos.map((item) => <option key={item.id} value={item.id}>{item.title}</option>)}
      </select>

      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
        <MetricCard label="Mulai" value={data.selected.started} />
        <MetricCard label="Selesai" value={data.selected.completed} />
        <MetricCard label="Completion rate" value={`${data.selected.completionRate}%`} />
        <MetricCard label="Rata-rata progress" value={`${data.selected.avgProgress}%`} />
        <MetricCard label="Rata-rata watched" value={formatDuration(data.selected.avgWatchedSeconds)} />
        <MetricCard label="Rata-rata posisi" value={formatDuration(data.selected.avgPositionSeconds)} />
        <MetricCard label="Replay" value={data.selected.replayCount} />
      </div>

      <div className="grid gap-4 xl:grid-cols-2">
        <section className="rounded-2xl bg-white p-4 shadow-sm">
          <h2 className="text-sm font-black text-slate-900">Distribusi Progress</h2>
          <div className="mt-4"><BarList items={data.distribution} labelKey="label" valueKey="count" /></div>
        </section>
        <section className="overflow-x-auto rounded-2xl bg-white p-3 shadow-sm">
          <h2 className="px-1 pb-3 text-sm font-black text-slate-900">Siswa Belum Selesai</h2>
          {data.incompleteStudents.length === 0 ? (
            <p className="py-8 text-center text-xs font-semibold text-slate-400">Tidak ada siswa tertahan pada video ini.</p>
          ) : (
            <table className="w-full text-left text-xs">
              <tbody className="divide-y divide-slate-100">
                {data.incompleteStudents.map((item) => (
                  <tr key={item.id}>
                    <td className="px-3 py-3">
                      <p className="font-black text-slate-900">{item.name || "Tanpa nama"}</p>
                      <p className="text-[11px] font-semibold text-slate-500">{item.email}</p>
                    </td>
                    <td className="px-3 py-3 text-right font-black">{item.progressPercent}%</td>
                    <td className="px-3 py-3 font-semibold">{formatDateTime(item.lastActivityAt)}</td>
                    <td className="px-3 py-3 text-right"><AdminLinkButton href={`/admin/video/monitoring-siswa/${item.id}`}>Detail</AdminLinkButton></td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </section>
      </div>
    </div>
  );
}
