"use client";

import { useState } from "react";
import { trpc } from "@/lib/trpc/client";
import { AdminLinkButton, BarList, EmptyState, formatDateTime, MetricCard, StatusBadge } from "@/components/admin/KaigoMonitoringShared";

type TabKey = "dashboard" | "students" | "sets" | "cards";
type ActivityFilter = "all" | "not_started" | "active_7d" | "inactive_7d" | "completed" | "below_target" | "high_incorrect";
type SortField = "name" | "lastReviewedAt" | "masteryPercent" | "correctRate" | "totalSessions";
type MonitoringRow = Record<string, string | number | Date | null | undefined>;

function downloadCsv(file: { filename: string; content: string }) {
  const blob = new Blob([file.content], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = file.filename;
  link.click();
  URL.revokeObjectURL(url);
}

function DashboardTab() {
  const { data, isLoading } = trpc.adminFlashcard.monitoringDashboard.useQuery();
  if (isLoading) return <div className="h-64 animate-pulse rounded-2xl bg-white" />;
  if (!data) return <EmptyState title="Dashboard belum tersedia" description="Data flashcard akan muncul setelah siswa mulai review." />;

  const summary = data.summary as Record<string, unknown>;
  return (
    <div className="space-y-5">
      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-5">
        <MetricCard label="Total siswa" value={Number(summary.total_students ?? 0)} />
        <MetricCard label="Pernah belajar" value={Number(summary.started_students ?? 0)} />
        <MetricCard label="Belum mulai" value={Number(summary.not_started_students ?? 0)} />
        <MetricCard label="Aktif 7 hari" value={Number(summary.active_7d_students ?? 0)} />
        <MetricCard label="Tidak aktif" value={Number(summary.inactive_students ?? 0)} />
        <MetricCard label="Total sesi" value={Number(summary.total_sessions ?? 0)} />
        <MetricCard label="Kartu direview" value={Number(summary.total_cards_reviewed ?? 0)} />
        <MetricCard label="Kartu dikuasai" value={Number(summary.total_cards_mastered ?? 0)} />
        <MetricCard label="Rata mastery" value={`${Number(summary.avg_mastery ?? 0)}%`} />
        <MetricCard label="Rata akurasi" value={`${Number(summary.avg_accuracy ?? 0)}%`} />
      </div>

      <div className="grid gap-5 xl:grid-cols-2">
        <section className="rounded-2xl bg-white p-4 shadow-sm">
          <h2 className="text-sm font-black text-slate-900">Aktivitas review 14 hari</h2>
          <div className="mt-4">
            <BarList items={(data.activity as MonitoringRow[]).map((item) => ({ ...item, label: String(item.day).slice(0, 10) }))} labelKey="label" valueKey="reviews" />
          </div>
        </section>
        <section className="rounded-2xl bg-white p-4 shadow-sm">
          <h2 className="text-sm font-black text-slate-900">Mastery per set terendah</h2>
          <div className="mt-4">
            <BarList items={(data.setMastery as MonitoringRow[]).map((item) => ({ ...item, label: String(item.title ?? "-") }))} labelKey="label" valueKey="mastery" />
          </div>
        </section>
      </div>

      <div className="grid gap-5 xl:grid-cols-2">
        <section className="rounded-2xl bg-white p-4 shadow-sm">
          <h2 className="text-sm font-black text-slate-900">Kartu paling sering salah</h2>
          <div className="mt-3 divide-y divide-slate-100">
            {(data.difficultCards as MonitoringRow[]).map((item) => (
              <div key={String(item.id)} className="grid grid-cols-[1fr_80px] gap-3 py-3 text-xs">
                <div>
                  <p className="font-black text-slate-900">{String(item.term ?? "-")}</p>
                  <p className="mt-0.5 font-semibold text-slate-500">{String(item.set_title ?? "-")}</p>
                </div>
                <p className="text-right font-black text-rose-600">{Number(item.incorrect_count ?? 0)} salah</p>
              </div>
            ))}
          </div>
        </section>
        <section className="rounded-2xl bg-white p-4 shadow-sm">
          <h2 className="text-sm font-black text-slate-900">Siswa perlu perhatian</h2>
          <div className="mt-3 divide-y divide-slate-100">
            {(data.attentionStudents as MonitoringRow[]).map((item) => (
              <div key={String(item.id)} className="grid grid-cols-[1fr_90px] gap-3 py-3 text-xs">
                <div>
                  <p className="font-black text-slate-900">{String(item.name || "Tanpa nama")}</p>
                  <p className="mt-0.5 font-semibold text-slate-500">{String(item.email ?? "-")}</p>
                </div>
                <p className="text-right font-black text-slate-900">{Number(item.mastery_percent ?? 0)}%</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

function StudentsTab() {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [activity, setActivity] = useState<ActivityFilter>("all");
  const [setId, setSetId] = useState("");
  const [groupId, setGroupId] = useState("");
  const [sortBy, setSortBy] = useState<SortField>("lastReviewedAt");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("desc");
  const { data: options } = trpc.adminFlashcard.monitoringOptions.useQuery();
  const queryInput = { page, limit: 20, search: search || undefined, activity, setId: setId || undefined, groupId: groupId || undefined, sortBy, sortDir };
  const { data, isLoading } = trpc.adminFlashcard.monitoringStudents.useQuery(queryInput);
  const exportMutation = trpc.adminFlashcard.exportMonitoringStudentsCsv.useMutation({ onSuccess: downloadCsv });

  return (
    <div className="space-y-5">
      <div className="flex justify-end">
        <button onClick={() => exportMutation.mutate({ ...queryInput, limit: 5000 })} disabled={exportMutation.isPending} className="rounded-xl bg-[#F97316] px-4 py-2.5 text-xs font-black uppercase tracking-wider text-white disabled:bg-slate-300">Export CSV</button>
      </div>
      <div className="grid grid-cols-1 gap-3 rounded-2xl bg-white p-4 shadow-sm md:grid-cols-4 xl:grid-cols-7">
        <input value={search} onChange={(e) => { setSearch(e.target.value); setPage(1); }} placeholder="Cari nama/email" className="rounded-xl bg-slate-50 px-3 py-2 text-xs font-semibold outline-none ring-orange-200 focus:ring-1 md:col-span-2" />
        <select value={activity} onChange={(e) => { setActivity(e.target.value as ActivityFilter); setPage(1); }} className="rounded-xl bg-slate-50 px-3 py-2 text-xs font-bold outline-none">
          <option value="all">Semua aktivitas</option>
          <option value="not_started">Belum mulai</option>
          <option value="active_7d">Aktif 7 hari</option>
          <option value="inactive_7d">Tidak aktif &gt; 7 hari</option>
          <option value="completed">Selesai</option>
          <option value="below_target">Mastery &lt; 30%</option>
          <option value="high_incorrect">Incorrect tinggi</option>
        </select>
        <select value={groupId} onChange={(e) => { setGroupId(e.target.value); setPage(1); }} className="rounded-xl bg-slate-50 px-3 py-2 text-xs font-bold outline-none">
          <option value="">Semua grup</option>
          {options?.groups.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}
        </select>
        <select value={setId} onChange={(e) => { setSetId(e.target.value); setPage(1); }} className="rounded-xl bg-slate-50 px-3 py-2 text-xs font-bold outline-none">
          <option value="">Semua set</option>
          {options?.sets.map((item) => <option key={item.id} value={item.id}>{item.title}</option>)}
        </select>
        <select value={sortBy} onChange={(e) => setSortBy(e.target.value as SortField)} className="rounded-xl bg-slate-50 px-3 py-2 text-xs font-bold outline-none">
          <option value="lastReviewedAt">Terakhir review</option>
          <option value="name">Nama</option>
          <option value="masteryPercent">Mastery</option>
          <option value="correctRate">Correct rate</option>
          <option value="totalSessions">Total sesi</option>
        </select>
        <select value={sortDir} onChange={(e) => setSortDir(e.target.value as "asc" | "desc")} className="rounded-xl bg-slate-50 px-3 py-2 text-xs font-bold outline-none">
          <option value="desc">Desc</option>
          <option value="asc">Asc</option>
        </select>
      </div>
      <div className="overflow-x-auto rounded-2xl bg-white p-3 shadow-sm">
        {isLoading ? <div className="h-48 animate-pulse rounded-xl bg-slate-50" /> : !data?.items.length ? (
          <EmptyState title="Belum ada data sesuai filter" description="Aktivitas flashcard akan muncul setelah siswa menilai kartu." />
        ) : (
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="bg-slate-50 text-[10px] font-black uppercase tracking-widest text-slate-400">
                <th className="rounded-l-xl px-4 py-3">Siswa</th>
                <th className="px-4 py-3 text-right">Set</th>
                <th className="px-4 py-3 text-right">Belum</th>
                <th className="px-4 py-3 text-right">Learning</th>
                <th className="px-4 py-3 text-right">Mastered</th>
                <th className="px-4 py-3 text-right">Mastery</th>
                <th className="px-4 py-3 text-right">Correct</th>
                <th className="px-4 py-3 text-right">Sesi</th>
                <th className="px-4 py-3">Terakhir</th>
                <th className="px-4 py-3">Aktivitas</th>
                <th className="px-4 py-3">Progres</th>
                <th className="rounded-r-xl px-4 py-3 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {(data.items as MonitoringRow[]).map((item) => (
                <tr key={String(item.id)} className="hover:bg-orange-50/20">
                  <td className="px-4 py-4"><p className="font-black text-slate-900">{String(item.name || "Tanpa nama")}</p><p className="mt-0.5 text-[11px] font-semibold text-slate-500">{String(item.email ?? "-")}</p></td>
                  <td className="px-4 py-4 text-right font-black">{Number(item.sets_started ?? 0)}</td>
                  <td className="px-4 py-4 text-right font-black">{Number(item.unseen_cards ?? 0)}</td>
                  <td className="px-4 py-4 text-right font-black">{Number(item.learning_cards ?? 0)}</td>
                  <td className="px-4 py-4 text-right font-black">{Number(item.mastered_cards ?? 0)}</td>
                  <td className="px-4 py-4 text-right font-black">{Number(item.mastery_percent ?? 0)}%</td>
                  <td className="px-4 py-4 text-right font-black">{Number(item.correct_rate ?? 0)}%</td>
                  <td className="px-4 py-4 text-right font-black">{Number(item.total_sessions ?? 0)}</td>
                  <td className="px-4 py-4 font-semibold text-slate-600">{formatDateTime(item.last_reviewed_at as Date | string | null | undefined)}</td>
                  <td className="px-4 py-4"><StatusBadge status={String(item.activityStatus ?? "-")} /></td>
                  <td className="px-4 py-4"><StatusBadge status={String(item.progressStatus ?? "-")} /></td>
                  <td className="px-4 py-4 text-right"><AdminLinkButton href={`/admin/flashcards/monitoring/${String(item.id)}`}>Detail</AdminLinkButton></td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
      {data && data.totalPages > 1 ? (
        <div className="flex items-center justify-end gap-2">
          <button disabled={page <= 1} onClick={() => setPage((current) => current - 1)} className="rounded-xl bg-white px-4 py-2 text-xs font-black disabled:opacity-40">Prev</button>
          <span className="text-xs font-black text-slate-500">{page} / {data.totalPages}</span>
          <button disabled={page >= data.totalPages} onClick={() => setPage((current) => current + 1)} className="rounded-xl bg-white px-4 py-2 text-xs font-black disabled:opacity-40">Next</button>
        </div>
      ) : null}
    </div>
  );
}

function SetsTab() {
  const { data, isLoading } = trpc.adminFlashcard.setAnalytics.useQuery();
  if (isLoading) return <div className="h-64 animate-pulse rounded-2xl bg-white" />;
  return (
    <div className="overflow-x-auto rounded-2xl bg-white p-3 shadow-sm">
      <table className="w-full text-left text-xs">
        <thead><tr className="bg-slate-50 text-[10px] font-black uppercase tracking-widest text-slate-400"><th className="rounded-l-xl px-4 py-3">Set</th><th className="px-4 py-3">Grup</th><th className="px-4 py-3 text-right">Siswa</th><th className="px-4 py-3 text-right">Mulai</th><th className="px-4 py-3 text-right">Selesai</th><th className="px-4 py-3 text-right">Kartu</th><th className="px-4 py-3 text-right">Mastery</th><th className="rounded-r-xl px-4 py-3 text-right">Correct</th></tr></thead>
        <tbody className="divide-y divide-slate-100">
          {((data ?? []) as MonitoringRow[]).map((item) => <tr key={String(item.id)}><td className="px-4 py-4 font-black text-slate-900">{String(item.title ?? "-")}</td><td className="px-4 py-4 font-semibold text-slate-500">{String(item.group_name ?? "-")}</td><td className="px-4 py-4 text-right font-black">{Number(item.total_students ?? 0)}</td><td className="px-4 py-4 text-right font-black">{Number(item.started_students ?? 0)}</td><td className="px-4 py-4 text-right font-black">{Number(item.completed_students ?? 0)}</td><td className="px-4 py-4 text-right font-black">{Number(item.total_cards ?? 0)}</td><td className="px-4 py-4 text-right font-black">{Number(item.avg_mastery ?? 0)}%</td><td className="px-4 py-4 text-right font-black">{Number(item.avg_correct_rate ?? 0)}%</td></tr>)}
        </tbody>
      </table>
    </div>
  );
}

function CardsTab() {
  const { data, isLoading } = trpc.adminFlashcard.cardAnalytics.useQuery();
  if (isLoading) return <div className="h-64 animate-pulse rounded-2xl bg-white" />;
  return (
    <div className="overflow-x-auto rounded-2xl bg-white p-3 shadow-sm">
      <table className="w-full text-left text-xs">
        <thead><tr className="bg-slate-50 text-[10px] font-black uppercase tracking-widest text-slate-400"><th className="rounded-l-xl px-4 py-3">Kartu</th><th className="px-4 py-3">Set</th><th className="px-4 py-3 text-right">Siswa lihat</th><th className="px-4 py-3 text-right">Review</th><th className="px-4 py-3 text-right">Benar</th><th className="px-4 py-3 text-right">Salah</th><th className="px-4 py-3 text-right">Correct</th><th className="px-4 py-3 text-right">Mastered</th><th className="px-4 py-3">Terakhir</th><th className="rounded-r-xl px-4 py-3">Status</th></tr></thead>
        <tbody className="divide-y divide-slate-100">
          {((data ?? []) as MonitoringRow[]).map((item) => <tr key={String(item.id)}><td className="px-4 py-4"><p className="font-black text-slate-900">{String(item.term ?? "-")}</p><p className="mt-0.5 font-semibold text-slate-500">{String(item.reading || item.definition || "-")}</p></td><td className="px-4 py-4 font-semibold text-slate-500">{String(item.set_title ?? "-")}</td><td className="px-4 py-4 text-right font-black">{Number(item.students_seen ?? 0)}</td><td className="px-4 py-4 text-right font-black">{Number(item.review_count ?? 0)}</td><td className="px-4 py-4 text-right font-black">{Number(item.correct_count ?? 0)}</td><td className="px-4 py-4 text-right font-black text-rose-600">{Number(item.incorrect_count ?? 0)}</td><td className="px-4 py-4 text-right font-black">{Number(item.correct_rate ?? 0)}%</td><td className="px-4 py-4 text-right font-black">{Number(item.mastered_students ?? 0)}</td><td className="px-4 py-4 font-semibold text-slate-600">{formatDateTime(item.last_reviewed_at as Date | string | null | undefined)}</td><td className="px-4 py-4"><StatusBadge status={String(item.difficulty_status ?? "-")} /></td></tr>)}
        </tbody>
      </table>
    </div>
  );
}

export default function FlashcardMonitoringPage() {
  const [tab, setTab] = useState<TabKey>("dashboard");
  const tabs: Array<[TabKey, string]> = [["dashboard", "Dashboard"], ["students", "Siswa"], ["sets", "Set"], ["cards", "Kartu"]];
  return (
    <div className="space-y-5">
      <div>
        <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#F97316]">Flashcard</p>
        <h1 className="mt-1 text-2xl font-black tracking-tight text-slate-950">Monitoring Flashcard</h1>
        <p className="mt-1 text-xs font-semibold text-slate-500">Pantau mastery, aktivitas review, siswa perlu perhatian, dan kartu tersulit dari data aktual.</p>
      </div>
      <div className="flex flex-wrap gap-2 rounded-2xl bg-white p-2 shadow-sm">
        {tabs.map(([key, label]) => <button key={key} onClick={() => setTab(key)} className={`rounded-xl px-4 py-2 text-xs font-black uppercase tracking-wider ${tab === key ? "bg-[#F97316] text-white" : "text-slate-500 hover:bg-slate-50"}`}>{label}</button>)}
      </div>
      {tab === "dashboard" ? <DashboardTab /> : tab === "students" ? <StudentsTab /> : tab === "sets" ? <SetsTab /> : <CardsTab />}
    </div>
  );
}
