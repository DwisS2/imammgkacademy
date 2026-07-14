"use client";

import Link from "next/link";
import { trpc } from "@/lib/trpc/client";
import { BarList, EmptyState, formatDuration, MetricCard } from "@/components/admin/KaigoMonitoringShared";

type DashboardRow = {
  id?: string;
  title?: string;
  date?: string;
  count?: number;
  events?: number;
  started?: number;
  completion_rate?: number;
  avg_progress?: number;
};

function formatCommentAge(value: unknown) {
  if (!value) return "-";
  const diff = Math.max(0, Date.now() - new Date(value as string | Date).getTime());
  const hour = 60 * 60 * 1000;
  const day = 24 * hour;
  if (diff < hour) return `${Math.max(1, Math.floor(diff / 60_000))} menit belum dibalas`;
  if (diff < day) return `${Math.floor(diff / hour)} jam belum dibalas`;
  return `${Math.floor(diff / day)} hari belum dibalas`;
}

export default function AdminVideoDashboardPage() {
  const { data, isLoading } = trpc.adminVideo.monitoringDashboard.useQuery();

  if (isLoading) return <div className="h-64 animate-pulse rounded-2xl bg-white" />;
  if (!data) return <EmptyState title="Data tidak tersedia" description="Dashboard video belum menerima data monitoring." />;

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#F97316]">Video Belajar</p>
          <h1 className="mt-1 text-2xl font-black tracking-tight text-slate-950">Dashboard Video</h1>
          <p className="mt-1 text-xs font-semibold text-slate-500">Ringkasan progres belajar video berdasarkan aktivitas siswa aktual.</p>
        </div>
        <Link href="/admin/video/monitoring-siswa" className="rounded-xl bg-[#F97316] px-4 py-2.5 text-xs font-black uppercase tracking-wider text-white">
          Monitoring Siswa
        </Link>
      </div>

      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
        <MetricCard label="Total siswa" value={data.summary.totalStudents} />
        <MetricCard label="Pernah mulai" value={data.summary.startedStudents} hint={`${data.summary.notStartedStudents} belum mulai`} />
        <MetricCard label="Aktif 7 hari" value={data.summary.active7d} hint={`${data.summary.inactive7d} tidak aktif > 7 hari`} />
        <MetricCard label="Rata-rata progres" value={`${data.summary.avgProgress}%`} hint={`${data.summary.completionRate}% completion rate`} />
        <MetricCard label="Video selesai" value={data.summary.totalCompletedVideos} />
        <MetricCard label="Total durasi" value={formatDuration(data.summary.totalWatchedSeconds)} />
        <MetricCard label="Rata-rata/siswa" value={formatDuration(data.summary.avgWatchedSeconds)} />
        <MetricCard label="Total video" value={data.summary.totalVideos} />
      </div>

      <section className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-orange-100">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <h2 className="text-sm font-black text-slate-900">Komentar Perlu Dibalas</h2>
            <p className="mt-1 text-xs font-semibold text-slate-500">
              {data.commentSummary.unread} belum dibaca, {data.commentSummary.unanswered} belum dibalas dari {data.commentSummary.total} komentar.
            </p>
          </div>
          <Link
            href="/admin/video/komentar?replyStatus=unanswered"
            className="rounded-xl bg-orange-600 px-4 py-2 text-xs font-black text-white transition hover:bg-orange-700"
          >
            Buka Inbox
          </Link>
        </div>
        <div className="mt-4 divide-y divide-slate-100">
          {data.recentUnansweredComments.length === 0 ? (
            <p className="py-4 text-sm font-semibold text-slate-500">Tidak ada komentar yang menunggu balasan.</p>
          ) : (
            data.recentUnansweredComments.map((comment) => (
              <div key={comment.id as string} className="py-3">
                <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-sm font-black text-slate-900">{String(comment.userName || comment.userEmail || "Siswa")}</p>
                  <p className="text-xs font-bold text-orange-600">{formatCommentAge(comment.createdAt)}</p>
                </div>
                <p className="mt-1 text-xs font-bold text-slate-500">{comment.videoTitle as string} / {comment.playlistTitle as string}</p>
                <p className="mt-2 line-clamp-2 text-sm font-medium leading-6 text-slate-700">{comment.content as string}</p>
                <Link
                  href={`/admin/video/komentar?replyStatus=unanswered&search=${encodeURIComponent(String(comment.content ?? ""))}`}
                  className="mt-2 inline-flex rounded-lg px-3 py-1.5 text-xs font-black text-orange-700 ring-1 ring-orange-200 hover:bg-orange-50"
                >
                  Buka/Balas
                </Link>
              </div>
            ))
          )}
        </div>
      </section>

      <div className="grid gap-4 xl:grid-cols-2">
        <section className="rounded-2xl bg-white p-4 shadow-sm">
          <h2 className="text-sm font-black text-slate-900">Distribusi Status</h2>
          <div className="mt-4"><BarList items={data.statusDistribution} labelKey="status" valueKey="count" /></div>
        </section>
        <section className="rounded-2xl bg-white p-4 shadow-sm">
          <h2 className="text-sm font-black text-slate-900">Aktivitas 30 Hari</h2>
          <div className="mt-4"><BarList items={(data.dailyActivity as DashboardRow[]).map((item) => ({ ...item, label: item.date }))} labelKey="label" valueKey="events" /></div>
        </section>
        <section className="rounded-2xl bg-white p-4 shadow-sm">
          <h2 className="text-sm font-black text-slate-900">Video Paling Banyak Dimulai</h2>
          <div className="mt-4"><BarList items={data.topStartedVideos} labelKey="title" valueKey="count" /></div>
        </section>
        <section className="rounded-2xl bg-white p-4 shadow-sm">
          <h2 className="text-sm font-black text-slate-900">Video Completion Terendah</h2>
          <div className="mt-4"><BarList items={(data.lowestCompletionVideos as DashboardRow[]).map((item) => ({ ...item, label: `${item.title} (${item.completion_rate}%)` }))} labelKey="label" valueKey="started" /></div>
        </section>
        <section className="rounded-2xl bg-white p-4 shadow-sm xl:col-span-2">
          <h2 className="text-sm font-black text-slate-900">Playlist Dengan Progres Terendah</h2>
          <div className="mt-4"><BarList items={(data.lowestProgressPlaylists as DashboardRow[]).map((item) => ({ ...item, label: `${item.title} (${item.avg_progress}%)` }))} labelKey="label" valueKey="avg_progress" /></div>
        </section>
      </div>
    </div>
  );
}
