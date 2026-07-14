"use client";

import { useState } from "react";
import { trpc } from "@/lib/trpc/client";
import { AdminLinkButton, BarList, EmptyState, formatDateTime, MetricCard, StatusBadge } from "@/components/admin/KaigoMonitoringShared";

type TabKey = "dashboard" | "students" | "lessons" | "difficult";
type ActivityFilter = "all" | "not_started" | "active_7d" | "inactive_7d" | "below_target" | "needs_attention";
type Row = Record<string, string | number | Date | null | undefined>;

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
  const { data, isLoading } = trpc.adminTheory.monitoringDashboard.useQuery();
  if (isLoading) return <div className="h-64 animate-pulse rounded-2xl bg-white" />;
  if (!data) return <EmptyState title="Dashboard belum tersedia" description="Data akan muncul setelah siswa membuka materi Teori JLPT." />;
  const summary = data.summary as Row;

  return (
    <div className="space-y-5">
      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-5">
        <MetricCard label="Total siswa" value={Number(summary.total_students ?? 0)} />
        <MetricCard label="Pernah mulai" value={Number(summary.started_students ?? 0)} />
        <MetricCard label="Belum mulai" value={Number(summary.not_started_students ?? 0)} />
        <MetricCard label="Aktif 7 hari" value={Number(summary.active_7d_students ?? 0)} />
        <MetricCard label="Tidak aktif" value={Number(summary.inactive_students ?? 0)} />
        <MetricCard label="Lesson selesai" value={Number(summary.total_lessons_completed ?? 0)} />
        <MetricCard label="Rata progres" value={`${Number(summary.avg_progress ?? 0)}%`} />
        <MetricCard label="Rata Tes Bab" value={`${Number(summary.avg_quiz_score ?? 0)}%`} />
        <MetricCard label="Mastery rate" value={`${Number(summary.mastery_rate ?? 0)}%`} />
        <MetricCard label="Total lesson" value={Number(summary.total_lessons ?? 0)} />
      </div>

      <div className="grid gap-5 xl:grid-cols-2">
        <section className="rounded-2xl bg-white p-4 shadow-sm">
          <h2 className="text-sm font-black text-slate-900">Aktivitas 30 hari</h2>
          <div className="mt-4">
            <BarList items={(data.activity as Row[]).map((item) => ({ ...item, label: String(item.day ?? "-") }))} labelKey="label" valueKey="students" />
          </div>
        </section>
        <section className="rounded-2xl bg-white p-4 shadow-sm">
          <h2 className="text-sm font-black text-slate-900">Progres per tipe</h2>
          <div className="mt-4">
            <BarList items={data.progressByType as Row[]} labelKey="label" valueKey="progress" />
          </div>
        </section>
      </div>

      <div className="grid gap-5 xl:grid-cols-2">
        <section className="rounded-2xl bg-white p-4 shadow-sm">
          <h2 className="text-sm font-black text-slate-900">Lesson progres rendah</h2>
          <div className="mt-3 divide-y divide-slate-100">
            {(data.lowProgressLessons as Row[]).map((item) => (
              <div key={String(item.lesson_id)} className="grid grid-cols-[1fr_70px] gap-3 py-3 text-xs">
                <div>
                  <p className="font-black text-slate-900">{String(item.level).toUpperCase()} {String(item.typeLabel)} Pelajaran {Number(item.unit)}</p>
                  <p className="mt-0.5 font-semibold text-slate-500">{Number(item.started_students ?? 0)} siswa mulai, {Number(item.completed_students ?? 0)} selesai</p>
                </div>
                <p className="text-right font-black text-slate-900">{Number(item.avg_progress ?? 0)}%</p>
              </div>
            ))}
          </div>
        </section>
        <section className="rounded-2xl bg-white p-4 shadow-sm">
          <h2 className="text-sm font-black text-slate-900">Materi paling sering salah</h2>
          <div className="mt-3 divide-y divide-slate-100">
            {(data.difficultItems as Row[]).map((item) => (
              <div key={String(item.id)} className="grid grid-cols-[1fr_70px] gap-3 py-3 text-xs">
                <div>
                  <p className="font-black text-slate-900">{String(item.title ?? "-")}</p>
                  <p className="mt-0.5 font-semibold text-slate-500">{String(item.level).toUpperCase()} {String(item.type)} Pelajaran {Number(item.unit)}</p>
                </div>
                <p className="text-right font-black text-rose-600">{Number(item.wrong_count ?? 0)} salah</p>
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
  const [level, setLevel] = useState("");
  const [type, setType] = useState("");
  const [activity, setActivity] = useState<ActivityFilter>("all");
  const queryInput = {
    page,
    limit: 20,
    search: search || undefined,
    level: level ? (level as "n1" | "n2" | "n3" | "n4" | "n5") : undefined,
    type: type ? (type as "kanji" | "javi" | "grammar") : undefined,
    activity,
    sortBy: "lastActivityAt" as const,
    sortDir: "desc" as const,
  };
  const { data, isLoading } = trpc.adminTheory.monitoringStudents.useQuery(queryInput);
  const exportMutation = trpc.adminTheory.exportMonitoringStudentsCsv.useMutation({ onSuccess: downloadCsv });

  return (
    <div className="space-y-5">
      <div className="flex justify-end">
        <button onClick={() => exportMutation.mutate({ ...queryInput, limit: 5000 })} disabled={exportMutation.isPending} className="rounded-xl bg-[#F97316] px-4 py-2.5 text-xs font-black uppercase tracking-wider text-white disabled:bg-slate-300">Export CSV</button>
      </div>
      <div className="grid gap-3 rounded-2xl bg-white p-4 shadow-sm md:grid-cols-5">
        <input value={search} onChange={(e) => { setSearch(e.target.value); setPage(1); }} placeholder="Cari nama/email" className="rounded-xl bg-slate-50 px-3 py-2 text-xs font-semibold outline-none ring-orange-200 focus:ring-1 md:col-span-2" />
        <select value={level} onChange={(e) => { setLevel(e.target.value); setPage(1); }} className="rounded-xl bg-slate-50 px-3 py-2 text-xs font-bold outline-none">
          <option value="">Semua level</option>
          {["n5", "n4", "n3", "n2", "n1"].map((item) => <option key={item} value={item}>{item.toUpperCase()}</option>)}
        </select>
        <select value={type} onChange={(e) => { setType(e.target.value); setPage(1); }} className="rounded-xl bg-slate-50 px-3 py-2 text-xs font-bold outline-none">
          <option value="">Semua tipe</option>
          <option value="kanji">Kanji</option>
          <option value="javi">Kosakata</option>
          <option value="grammar">Tata Bahasa</option>
        </select>
        <select value={activity} onChange={(e) => { setActivity(e.target.value as ActivityFilter); setPage(1); }} className="rounded-xl bg-slate-50 px-3 py-2 text-xs font-bold outline-none">
          <option value="all">Semua status</option>
          <option value="not_started">Belum mulai</option>
          <option value="active_7d">Aktif 7 hari</option>
          <option value="inactive_7d">Tidak aktif</option>
          <option value="below_target">Di bawah target</option>
          <option value="needs_attention">Perlu perhatian</option>
        </select>
      </div>
      <div className="overflow-x-auto rounded-2xl bg-white p-3 shadow-sm">
        {isLoading ? <div className="h-48 animate-pulse rounded-xl bg-slate-50" /> : !data?.items.length ? (
          <EmptyState title="Belum ada data sesuai filter" description="Aktivitas siswa akan muncul setelah mereka membuka materi." />
        ) : (
          <table className="w-full text-left text-xs">
            <thead><tr className="bg-slate-50 text-[10px] font-black uppercase tracking-widest text-slate-400"><th className="rounded-l-xl px-4 py-3">Siswa</th><th className="px-4 py-3">Level</th><th className="px-4 py-3 text-right">Lesson</th><th className="px-4 py-3 text-right">Item</th><th className="px-4 py-3 text-right">Progress</th><th className="px-4 py-3 text-right">Kanji</th><th className="px-4 py-3 text-right">Kosakata</th><th className="px-4 py-3 text-right">Grammar</th><th className="px-4 py-3 text-right">Tes</th><th className="px-4 py-3">Terakhir</th><th className="px-4 py-3">Aktivitas</th><th className="px-4 py-3">Progres</th><th className="rounded-r-xl px-4 py-3 text-right">Aksi</th></tr></thead>
            <tbody className="divide-y divide-slate-100">
              {(data.items as Row[]).map((item) => (
                <tr key={String(item.id)} className="hover:bg-orange-50/20">
                  <td className="px-4 py-4"><p className="font-black text-slate-900">{String(item.name || "Tanpa nama")}</p><p className="mt-0.5 text-[11px] font-semibold text-slate-500">{String(item.email ?? "-")}</p></td>
                  <td className="px-4 py-4 font-black uppercase">{String(item.active_level || "-")}</td>
                  <td className="px-4 py-4 text-right font-black">{Number(item.lessons_completed ?? 0)}/{Number(item.lessons_started ?? 0)}</td>
                  <td className="px-4 py-4 text-right font-black">{Number(item.items_viewed ?? 0)}</td>
                  <td className="px-4 py-4 text-right font-black">{Number(item.overall_progress ?? 0)}%</td>
                  <td className="px-4 py-4 text-right font-black">{Number(item.kanji_progress ?? 0)}%</td>
                  <td className="px-4 py-4 text-right font-black">{Number(item.javi_progress ?? 0)}%</td>
                  <td className="px-4 py-4 text-right font-black">{Number(item.grammar_progress ?? 0)}%</td>
                  <td className="px-4 py-4 text-right font-black">{Number(item.avg_quiz_score ?? 0)}%</td>
                  <td className="px-4 py-4 font-semibold text-slate-600">{formatDateTime(item.last_activity_at as Date | string | null | undefined)}</td>
                  <td className="px-4 py-4"><StatusBadge status={String(item.activityStatus ?? "-")} /></td>
                  <td className="px-4 py-4"><StatusBadge status={String(item.progressStatus ?? "-")} /></td>
                  <td className="px-4 py-4 text-right"><AdminLinkButton href={`/admin/theory/monitoring/${String(item.id)}`}>Detail</AdminLinkButton></td>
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

function LessonsTab() {
  const { data, isLoading } = trpc.adminTheory.lessonAnalytics.useQuery();
  if (isLoading) return <div className="h-64 animate-pulse rounded-2xl bg-white" />;
  return (
    <div className="overflow-x-auto rounded-2xl bg-white p-3 shadow-sm">
      <table className="w-full text-left text-xs">
        <thead><tr className="bg-slate-50 text-[10px] font-black uppercase tracking-widest text-slate-400"><th className="rounded-l-xl px-4 py-3">Lesson</th><th className="px-4 py-3 text-right">Siswa</th><th className="px-4 py-3 text-right">Mulai</th><th className="px-4 py-3 text-right">Selesai</th><th className="px-4 py-3 text-right">Dikuasai</th><th className="px-4 py-3 text-right">Progress</th><th className="px-4 py-3 text-right">Rata Tes</th><th className="rounded-r-xl px-4 py-3 text-right">Passing</th></tr></thead>
        <tbody className="divide-y divide-slate-100">
          {((data ?? []) as Row[]).map((item) => <tr key={String(item.lesson_id)}><td className="px-4 py-4 font-black text-slate-900">{String(item.level).toUpperCase()} {String(item.typeLabel)} Pelajaran {Number(item.unit)}</td><td className="px-4 py-4 text-right font-black">{Number(item.total_students ?? 0)}</td><td className="px-4 py-4 text-right font-black">{Number(item.started_students ?? 0)}</td><td className="px-4 py-4 text-right font-black">{Number(item.completed_students ?? 0)}</td><td className="px-4 py-4 text-right font-black">{Number(item.mastered_students ?? 0)}</td><td className="px-4 py-4 text-right font-black">{Number(item.avg_progress ?? 0)}%</td><td className="px-4 py-4 text-right font-black">{Number(item.avg_score ?? 0)}%</td><td className="px-4 py-4 text-right font-black">{Number(item.passing_rate ?? 0)}%</td></tr>)}
        </tbody>
      </table>
    </div>
  );
}

function DifficultTab() {
  const { data, isLoading } = trpc.adminTheory.difficultMaterialAnalytics.useQuery();
  if (isLoading) return <div className="h-64 animate-pulse rounded-2xl bg-white" />;
  return (
    <div className="overflow-x-auto rounded-2xl bg-white p-3 shadow-sm">
      <table className="w-full text-left text-xs">
        <thead><tr className="bg-slate-50 text-[10px] font-black uppercase tracking-widest text-slate-400"><th className="rounded-l-xl px-4 py-3">Materi</th><th className="px-4 py-3">Level</th><th className="px-4 py-3">Tipe</th><th className="px-4 py-3 text-right">Dibuka siswa</th><th className="px-4 py-3 text-right">Max buka</th><th className="px-4 py-3 text-right">Jawaban</th><th className="px-4 py-3 text-right">Salah</th><th className="rounded-r-xl px-4 py-3 text-right">Correct</th></tr></thead>
        <tbody className="divide-y divide-slate-100">
          {((data ?? []) as Row[]).map((item) => <tr key={String(item.id)}><td className="px-4 py-4 font-black text-slate-900">{String(item.title ?? "-")}</td><td className="px-4 py-4 font-black uppercase">{String(item.level)}</td><td className="px-4 py-4 font-semibold text-slate-500">{String(item.typeLabel)}</td><td className="px-4 py-4 text-right font-black">{Number(item.students_viewed ?? 0)}</td><td className="px-4 py-4 text-right font-black">{Number(item.max_viewed_count ?? 0)}</td><td className="px-4 py-4 text-right font-black">{Number(item.quiz_answers ?? 0)}</td><td className="px-4 py-4 text-right font-black text-rose-600">{Number(item.wrong_count ?? 0)}</td><td className="px-4 py-4 text-right font-black">{Number(item.correct_rate ?? 0)}%</td></tr>)}
        </tbody>
      </table>
    </div>
  );
}

export default function TheoryMonitoringPage() {
  const [tab, setTab] = useState<TabKey>("dashboard");
  const tabs: Array<[TabKey, string]> = [["dashboard", "Dashboard"], ["students", "Siswa"], ["lessons", "Pelajaran"], ["difficult", "Materi Sulit"]];
  return (
    <div className="space-y-5 p-6 lg:p-8">
      <div>
        <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#F97316]">Materi Teori</p>
        <h1 className="mt-1 text-2xl font-black tracking-tight text-slate-950">Monitoring Teori JLPT</h1>
        <p className="mt-1 text-xs font-semibold text-slate-500">Pantau progress item, lesson, Tes Bab, siswa perlu perhatian, dan materi sulit dari data aktual.</p>
      </div>
      <div className="flex flex-wrap gap-2 rounded-2xl bg-white p-2 shadow-sm">
        {tabs.map(([key, label]) => <button key={key} onClick={() => setTab(key)} className={`rounded-xl px-4 py-2 text-xs font-black uppercase tracking-wider ${tab === key ? "bg-[#F97316] text-white" : "text-slate-500 hover:bg-slate-50"}`}>{label}</button>)}
      </div>
      {tab === "dashboard" ? <DashboardTab /> : tab === "students" ? <StudentsTab /> : tab === "lessons" ? <LessonsTab /> : <DifficultTab />}
    </div>
  );
}
