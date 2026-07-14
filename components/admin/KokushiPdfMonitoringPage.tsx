"use client";

import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { trpc } from "@/lib/trpc/client";

type Row = Record<string, unknown>;
type StudentActivityFilter = "all" | "not_started" | "in_progress" | "completed" | "active_7d" | "inactive_7d" | "below_target";
type StudentSortBy = "name" | "lastActivityAt" | "progressPercent" | "completedDocuments" | "activeReadingSeconds";
type SortDir = "asc" | "desc";

const activityFilters: StudentActivityFilter[] = ["all", "not_started", "in_progress", "completed", "active_7d", "inactive_7d", "below_target"];
const sortFields: StudentSortBy[] = ["name", "lastActivityAt", "progressPercent", "completedDocuments", "activeReadingSeconds"];
const sortDirs: SortDir[] = ["asc", "desc"];

function text(value: unknown) {
  return value === null || value === undefined ? "" : String(value);
}

function pickParam<T extends string>(value: string | null, allowed: readonly T[], fallback: T) {
  return value && allowed.includes(value as T) ? (value as T) : fallback;
}

function formatDate(value: unknown) {
  if (!value) return "-";
  return new Date(value as string).toLocaleString("id-ID", { dateStyle: "medium", timeStyle: "short" });
}

function formatSeconds(value: unknown) {
  const seconds = Number(value ?? 0);
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  if (hours <= 0) return `${minutes}m`;
  return `${hours}j ${minutes}m`;
}

function Stat({ label, value, hint }: { label: string; value: React.ReactNode; hint?: string }) {
  return (
    <div className="rounded-2xl border border-slate-100 bg-white p-4">
      <p className="text-[10px] font-black uppercase tracking-[0.18em] text-slate-400">{label}</p>
      <div className="mt-2 text-2xl font-black text-slate-950">{value}</div>
      {hint ? <p className="mt-1 text-[11px] font-semibold text-slate-400">{hint}</p> : null}
    </div>
  );
}

function ProgressBar({ value }: { value: number }) {
  return (
    <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
      <div className="h-full rounded-full bg-[#F97316]" style={{ width: `${Math.max(0, Math.min(100, value))}%` }} />
    </div>
  );
}

function StatusBadge({ value }: { value: string }) {
  const tone = value.includes("Selesai")
    ? "bg-emerald-50 text-emerald-700"
    : value.includes("Tidak") || value.includes("Tertinggal")
      ? "bg-red-50 text-red-700"
      : value.includes("Belum")
        ? "bg-slate-100 text-slate-600"
        : "bg-orange-50 text-orange-700";
  return <span className={`rounded-full px-2.5 py-1 text-[10px] font-black ${tone}`}>{value}</span>;
}

function StudentStatusCell({
  activityStatus,
  progressStatus,
}: {
  activityStatus: string;
  progressStatus: string;
}) {
  if (!progressStatus || activityStatus === progressStatus) {
    return <StatusBadge value={activityStatus} />;
  }

  return (
    <div className="space-y-1">
      <StatusBadge value={activityStatus} />
      <StatusBadge value={progressStatus} />
    </div>
  );
}

function TabLink({ tab, label }: { tab: string; label: string }) {
  const params = useSearchParams();
  const pathname = usePathname();
  const active = (params.get("tab") ?? "dashboard") === tab;
  const next = new URLSearchParams(params);
  next.set("tab", tab);
  return (
    <Link
      href={`${pathname}?${next.toString()}`}
      className={`rounded-xl px-3 py-2 text-xs font-black ${active ? "bg-[#F97316] text-white" : "bg-white text-slate-500 ring-1 ring-slate-100"}`}
    >
      {label}
    </Link>
  );
}

function DashboardTab() {
  const { data, isLoading } = trpc.adminKokushiMonitoring.dashboard.useQuery();
  if (isLoading) return <div className="rounded-2xl bg-white p-8 text-center text-xs font-bold text-slate-400">Memuat dashboard...</div>;
  if (!data) return null;
  return (
    <div className="space-y-5">
      <div className="grid gap-3 md:grid-cols-4">
        <Stat label="Total siswa" value={data.stats.totalStudents} />
        <Stat label="Pernah membuka" value={data.stats.startedStudents} />
        <Stat label="Belum mulai" value={data.stats.notStartedStudents} />
        <Stat label="Aktif 7 hari" value={data.stats.active7dStudents} />
        <Stat label="Tidak aktif >7 hari" value={data.stats.inactive7dStudents} />
        <Stat label="Total dokumen" value={data.stats.totalDocuments} />
        <Stat label="Completion rate" value={`${data.stats.completionRate}%`} />
        <Stat label="Rata-rata durasi" value={formatSeconds(data.stats.avgActiveSeconds)} />
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <section className="rounded-2xl border border-slate-100 bg-white p-5">
          <h2 className="text-sm font-black text-slate-900">Bidang dengan progres rendah</h2>
          <div className="mt-4 space-y-3">
            {data.subjects.map((item: Row) => (
              <div key={text(item.id)} className="space-y-1.5">
                <div className="flex justify-between gap-3 text-xs font-bold">
                  <span className="truncate text-slate-700">{text(item.name)}</span>
                  <span className="text-slate-400">{text(item.avg_progress)}%</span>
                </div>
                <ProgressBar value={Number(item.avg_progress ?? 0)} />
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-2xl border border-slate-100 bg-white p-5">
          <h2 className="text-sm font-black text-slate-900">Dokumen completion rendah</h2>
          <div className="mt-4 divide-y divide-slate-100">
            {data.lowCompletionDocuments.map((item: Row) => (
              <div key={text(item.id)} className="flex items-center justify-between gap-4 py-3">
                <div className="min-w-0">
                  <p className="truncate text-xs font-black text-slate-800">{text(item.title)}</p>
                  <p className="text-[10px] font-semibold text-slate-400">{text(item.subject_name)}</p>
                </div>
                <span className="text-xs font-black text-orange-600">{text(item.completion_rate)}%</span>
              </div>
            ))}
          </div>
        </section>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <section className="rounded-2xl border border-slate-100 bg-white p-5">
          <h2 className="text-sm font-black text-slate-900">Dokumen paling sering dibuka</h2>
          <div className="mt-4 divide-y divide-slate-100">
            {data.mostOpenedDocuments.map((item: Row) => (
              <div key={text(item.id)} className="flex items-center justify-between py-3 text-xs">
                <span className="truncate font-bold text-slate-700">{text(item.title)}</span>
                <span className="font-black text-slate-400">{text(item.open_count)} buka</span>
              </div>
            ))}
          </div>
        </section>
        <section className="rounded-2xl border border-slate-100 bg-white p-5">
          <h2 className="text-sm font-black text-slate-900">Distribusi status</h2>
          <div className="mt-4 space-y-3">
            {data.statusDistribution.map((item) => (
              <div key={item.label} className="flex items-center justify-between rounded-xl bg-slate-50 px-3 py-2 text-xs font-bold">
                <span>{item.label}</span>
                <span className="text-slate-500">{item.count}</span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

function StudentsTab() {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const input = {
    page: Number(params.get("page") ?? 1),
    limit: 20,
    search: params.get("search") || undefined,
    activity: pickParam(params.get("activity"), activityFilters, "all"),
    sortBy: pickParam(params.get("sortBy"), sortFields, "lastActivityAt"),
    sortDir: pickParam(params.get("sortDir"), sortDirs, "desc"),
  };
  const { data, isLoading } = trpc.adminKokushiMonitoring.monitoringStudents.useQuery(input);
  const exportMutation = trpc.adminKokushiMonitoring.exportMonitoringStudentsCsv.useMutation({
    onSuccess: (file) => {
      const blob = new Blob([file.content], { type: "text/csv;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = file.filename;
      a.click();
      URL.revokeObjectURL(url);
    },
  });

  function setParam(key: string, value: string) {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    next.set("tab", "students");
    next.delete("page");
    router.push(`${pathname}?${next.toString()}`);
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 rounded-2xl border border-slate-100 bg-white p-4 md:flex-row md:items-center">
        <input
          defaultValue={params.get("search") ?? ""}
          onKeyDown={(event) => {
            if (event.key === "Enter") setParam("search", event.currentTarget.value);
          }}
          placeholder="Cari nama atau email"
          className="h-10 flex-1 rounded-xl border border-slate-200 px-3 text-xs font-bold outline-none focus:border-[#F97316]"
        />
        <select value={input.activity} onChange={(event) => setParam("activity", event.target.value)} className="h-10 rounded-xl border border-slate-200 px-3 text-xs font-bold">
          <option value="all">Semua status</option>
          <option value="not_started">Belum mulai</option>
          <option value="in_progress">Sedang membaca</option>
          <option value="completed">Selesai seluruh materi</option>
          <option value="active_7d">Aktif 7 hari</option>
          <option value="inactive_7d">Tidak aktif</option>
          <option value="below_target">Progres di bawah target</option>
        </select>
        <button
          type="button"
          onClick={() => exportMutation.mutate(input)}
          className="h-10 rounded-xl bg-slate-900 px-4 text-xs font-black text-white"
        >
          Export CSV
        </button>
      </div>

      <div className="overflow-hidden rounded-2xl border border-slate-100 bg-white">
        <table className="w-full min-w-[900px] text-left text-xs">
          <thead className="bg-slate-50 text-[10px] font-black uppercase tracking-[0.16em] text-slate-400">
            <tr>
              <th className="px-4 py-3">Siswa</th>
              <th className="px-4 py-3">Dokumen</th>
              <th className="px-4 py-3">Progres</th>
              <th className="px-4 py-3">Durasi</th>
              <th className="px-4 py-3">Terakhir aktif</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {isLoading ? (
              <tr><td colSpan={7} className="px-4 py-10 text-center font-bold text-slate-400">Memuat siswa...</td></tr>
            ) : data?.items.length ? data.items.map((item: Row) => (
              <tr key={text(item.id)}>
                <td className="px-4 py-3">
                  <p className="font-black text-slate-900">{text(item.name) || "Tanpa nama"}</p>
                  <p className="text-[11px] font-semibold text-slate-400">{text(item.email)}</p>
                </td>
                <td className="px-4 py-3 font-bold text-slate-600">{text(item.started_documents)}/{text(item.totalDocuments)} mulai, {text(item.completed_documents)} selesai</td>
                <td className="px-4 py-3">
                  <div className="w-32 space-y-1">
                    <ProgressBar value={Number(item.progress_percent)} />
                    <span className="text-[10px] font-black text-slate-400">{text(item.progress_percent)}%</span>
                  </div>
                </td>
                <td className="px-4 py-3 font-bold text-slate-500">{formatSeconds(item.active_reading_seconds)}</td>
                <td className="px-4 py-3 font-bold text-slate-500">{formatDate(item.last_activity_at)}</td>
                <td className="px-4 py-3">
                  <StudentStatusCell
                    activityStatus={text(item.activityStatus)}
                    progressStatus={text(item.progressStatus)}
                  />
                </td>
                <td className="px-4 py-3 text-right">
                  <Link href={`/admin/kokushi-navi/monitoring/${text(item.id)}`} className="font-black text-[#F97316]">Detail</Link>
                </td>
              </tr>
            )) : (
              <tr><td colSpan={7} className="px-4 py-10 text-center font-bold text-slate-400">Tidak ada siswa sesuai filter.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function DocumentsTab() {
  const params = useSearchParams();
  const { data, isLoading } = trpc.adminKokushiMonitoring.documentAnalytics.useQuery({ documentId: params.get("documentId") || undefined });
  if (isLoading) return <div className="rounded-2xl bg-white p-8 text-center text-xs font-bold text-slate-400">Memuat analitik dokumen...</div>;
  if (!data?.selected) return <div className="rounded-2xl bg-white p-8 text-center text-xs font-bold text-slate-400">Belum ada dokumen published.</div>;
  return (
    <div className="space-y-4">
      <div className="grid gap-3 md:grid-cols-4">
        <Stat label="Dibuka" value={data.selected.started} />
        <Stat label="Selesai" value={data.selected.completed} />
        <Stat label="Completion" value={`${data.selected.completionRate}%`} />
        <Stat label="Rata-rata durasi" value={formatSeconds(data.selected.avgActiveSeconds)} />
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <section className="rounded-2xl border border-slate-100 bg-white p-5">
          <h2 className="text-sm font-black text-slate-900">{data.selected.title}</h2>
          <p className="mt-1 text-xs font-bold text-slate-400">{data.selected.subjectName}</p>
          <div className="mt-4 grid grid-cols-2 gap-3 text-xs font-bold text-slate-600">
            <div>Rata-rata progress: {data.selected.avgProgress}%</div>
            <div>Rata-rata last page: {data.selected.avgLastPage}</div>
            <div>Rata-rata halaman unik: {data.selected.avgViewedPages}</div>
            <div>Total open count: {data.selected.openCount}</div>
          </div>
        </section>
        <section className="rounded-2xl border border-slate-100 bg-white p-5">
          <h2 className="text-sm font-black text-slate-900">Distribusi progres</h2>
          <div className="mt-4 space-y-2">
            {data.distribution.map((item) => (
              <div key={item.label} className="flex justify-between rounded-xl bg-slate-50 px-3 py-2 text-xs font-bold">
                <span>{item.label}</span><span>{item.count}</span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

function SubjectsTab() {
  const { data, isLoading } = trpc.adminKokushiMonitoring.subjectAnalytics.useQuery({});
  if (isLoading) return <div className="rounded-2xl bg-white p-8 text-center text-xs font-bold text-slate-400">Memuat analitik bidang...</div>;
  if (!data?.selected) return null;
  return (
    <div className="space-y-4">
      <div className="grid gap-3 md:grid-cols-4">
        <Stat label="Dokumen" value={data.selected.totalDocuments} />
        <Stat label="Siswa mulai" value={data.selected.startedStudents} />
        <Stat label="Siswa selesai" value={data.selected.completedStudents} />
        <Stat label="Rata-rata progres" value={`${data.selected.avgProgress}%`} />
      </div>
      <section className="rounded-2xl border border-slate-100 bg-white p-5">
        <h2 className="text-sm font-black text-slate-900">Dokumen dalam bidang {data.selected.name}</h2>
        <div className="mt-4 divide-y divide-slate-100">
          {data.documents.map((item: Row) => (
            <div key={text(item.id)} className="flex items-center justify-between gap-4 py-3 text-xs">
              <span className="font-bold text-slate-700">{text(item.title)}</span>
              <span className="font-black text-orange-600">{text(item.completion_rate)}% selesai</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default function KokushiPdfMonitoringPage() {
  const params = useSearchParams();
  const tab = params.get("tab") ?? "dashboard";
  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#F97316]">Materi PDF</p>
          <h1 className="mt-1 text-xl font-black text-slate-950">Monitoring PDF</h1>
          <p className="mt-1 text-xs font-semibold text-slate-500">Pantau progres baca aktual siswa dari viewer PDF KaigoLearn.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <TabLink tab="dashboard" label="Dashboard" />
          <TabLink tab="students" label="Siswa" />
          <TabLink tab="documents" label="Dokumen" />
          <TabLink tab="subjects" label="Bidang" />
        </div>
      </div>

      {tab === "students" ? <StudentsTab /> : null}
      {tab === "documents" ? <DocumentsTab /> : null}
      {tab === "subjects" ? <SubjectsTab /> : null}
      {tab === "dashboard" ? <DashboardTab /> : null}
    </div>
  );
}

