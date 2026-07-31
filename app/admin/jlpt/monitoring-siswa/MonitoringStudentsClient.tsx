"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { trpc } from "@/lib/trpc/client";
import {
  EMPTY_VALUE,
  formatAdminDateTime,
  formatScore,
  JlptDataState,
  JlptDetailLink,
  JlptMetricCard,
  JlptPagination,
  JlptStatusBadge,
  JlptTableSkeleton,
} from "@/components/admin/JlptMonitoringShared";

const controlClass = "min-h-10 rounded-xl border border-slate-200 bg-white px-3 text-xs font-bold text-slate-700 outline-none transition focus-visible:border-orange-300 focus-visible:ring-2 focus-visible:ring-orange-100";

export default function MonitoringStudentsClient() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const page = Math.max(1, Number(searchParams.get("page") ?? 1) || 1);
  const limit = [10, 20, 50].includes(Number(searchParams.get("limit"))) ? Number(searchParams.get("limit")) : 20;
  const search = searchParams.get("search") ?? "";
  const level = searchParams.get("level") ?? "";
  const examId = searchParams.get("examId") ?? "";
  const activity = searchParams.get("activity") ?? "all";
  const status = searchParams.get("status") ?? "";
  const dateFrom = searchParams.get("dateFrom") ?? "";
  const dateTo = searchParams.get("dateTo") ?? "";
  const sort = searchParams.get("sort") ?? "lastActivityAt:desc";
  const [sortBy, sortDir] = sort.split(":") as [
    "name" | "lastActivityAt" | "totalAttempts" | "completedAttempts" | "averageScore" | "bestScore",
    "asc" | "desc",
  ];

  function updateParams(changes: Record<string, string | number | null>, resetPage = true) {
    const next = new URLSearchParams(searchParams.toString());
    for (const [key, value] of Object.entries(changes)) {
      if (value === null || value === "" || value === "all") next.delete(key);
      else next.set(key, String(value));
    }
    if (resetPage && !("page" in changes)) next.delete("page");
    router.replace(next.size ? `${pathname}?${next.toString()}` : pathname, { scroll: false });
  }

  const scope = {
    level: level ? level as "N1" | "N2" | "N3" | "N4" | "N5" : undefined,
    examId: examId || undefined,
    status: status ? status as "active" | "completed" | "abandoned" | "expired" : undefined,
    dateFrom: dateFrom || undefined,
    dateTo: dateTo || undefined,
  };
  const filters = trpc.adminJlptMonitoring.filters.useQuery();
  const summary = trpc.adminJlptMonitoring.summary.useQuery(scope);
  const students = trpc.adminJlptMonitoring.listStudents.useQuery({
    ...scope,
    page,
    limit,
    search: search || undefined,
    activity: activity as "all" | "active" | "inactive" | "not_started" | "needs_attention",
    sortBy,
    sortDir,
  });
  const hasFilters = Boolean(search || level || examId || activity !== "all" || status || dateFrom || dateTo || sort !== "lastActivityAt:desc");

  return (
    <div className="space-y-5">
      <header>
        <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#F97316]">JLPT</p>
        <h1 className="mt-1 text-2xl font-black tracking-tight text-slate-950">Monitoring Siswa</h1>
        <p className="mt-1 text-xs font-semibold text-slate-500">Pantau aktivitas, progres, dan performa siswa pada seluruh paket ujian JLPT.</p>
      </header>

      {summary.isError ? (
        <JlptDataState
          title="Ringkasan gagal dimuat"
          description={summary.error.message}
          action={<button type="button" onClick={() => summary.refetch()} className="rounded-xl bg-slate-900 px-4 py-2 text-xs font-black text-white">Coba lagi</button>}
        />
      ) : (
        <section aria-label="Ringkasan monitoring" className="grid grid-cols-2 gap-3 lg:grid-cols-3 2xl:grid-cols-6">
          <JlptMetricCard label="Total siswa" value={summary.data?.totalStudents ?? EMPTY_VALUE} hint="Memiliki akses menu JLPT" />
          <JlptMetricCard label="Siswa aktif" value={summary.data?.activeStudents ?? EMPTY_VALUE} hint="Aktif pada periode filter" />
          <JlptMetricCard label="Sedang mengerjakan" value={summary.data?.studentsInProgress ?? EMPTY_VALUE} hint="Attempt aktif, belum kedaluwarsa" />
          <JlptMetricCard label="Pernah selesai" value={summary.data?.completedStudents ?? EMPTY_VALUE} hint="Siswa dengan attempt selesai" />
          <JlptMetricCard label="Belum selesai" value={summary.data?.unfinishedAttempts ?? EMPTY_VALUE} hint={`${summary.data?.expiredAttempts ?? 0} kedaluwarsa`} />
          <JlptMetricCard label="Rata-rata nilai" value={formatScore(summary.data?.averageScore)} hint="Hanya attempt selesai" />
        </section>
      )}

      <section className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm">
        <div className="border-b border-slate-100 p-4">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-sm font-black text-slate-950">Daftar Siswa</h2>
              <p className="mt-1 text-[11px] font-semibold text-slate-500">Filter tersimpan di URL dan diterapkan oleh server.</p>
            </div>
            {hasFilters ? (
              <button type="button" onClick={() => router.replace(pathname)} className="self-start rounded-xl border border-orange-200 px-3 py-2 text-xs font-black text-[#C2410C] transition hover:bg-orange-50 focus-visible:ring-2 focus-visible:ring-orange-200">
                Reset filter
              </button>
            ) : null}
          </div>
          <div className="mt-4 grid grid-cols-1 gap-2 md:grid-cols-2 xl:grid-cols-4 2xl:grid-cols-8">
            <label className="grid gap-1 text-[10px] font-black text-slate-500 md:col-span-2">
              Cari siswa
              <input aria-label="Cari nama atau email" value={search} onChange={(event) => updateParams({ search: event.target.value })} placeholder="Nama atau email" className={controlClass} />
            </label>
            <label className="grid gap-1 text-[10px] font-black text-slate-500">
              Level
              <select value={level} onChange={(event) => updateParams({ level: event.target.value, examId: null })} className={controlClass}>
                <option value="">Semua level</option>
                {["N5", "N4", "N3", "N2", "N1"].map((item) => <option key={item}>{item}</option>)}
              </select>
            </label>
            <label className="grid gap-1 text-[10px] font-black text-slate-500">
              Paket
              <select value={examId} onChange={(event) => updateParams({ examId: event.target.value })} className={controlClass}>
                <option value="">Semua paket</option>
                {(filters.data ?? []).filter((item) => !level || item.level === level).map((item) => <option key={item.id} value={item.id}>{item.title}</option>)}
              </select>
            </label>
            <label className="grid gap-1 text-[10px] font-black text-slate-500">
              Aktivitas
              <select value={activity} onChange={(event) => updateParams({ activity: event.target.value })} className={controlClass}>
                <option value="all">Semua aktivitas</option>
                <option value="active">Aktif dalam periode</option>
                <option value="inactive">Tidak aktif</option>
                <option value="not_started">Belum mulai</option>
                <option value="needs_attention">Perlu perhatian</option>
              </select>
            </label>
            <label className="grid gap-1 text-[10px] font-black text-slate-500">
              Status attempt
              <select value={status} onChange={(event) => updateParams({ status: event.target.value })} className={controlClass}>
                <option value="">Semua status</option>
                <option value="active">Sedang dikerjakan</option>
                <option value="completed">Selesai</option>
                <option value="abandoned">Ditinggalkan</option>
                <option value="expired">Kedaluwarsa</option>
              </select>
            </label>
            <label className="grid gap-1 text-[10px] font-black text-slate-500">
              Dari tanggal
              <input type="date" value={dateFrom} max={dateTo || undefined} onChange={(event) => updateParams({ dateFrom: event.target.value })} className={controlClass} />
            </label>
            <label className="grid gap-1 text-[10px] font-black text-slate-500">
              Sampai tanggal
              <input type="date" value={dateTo} min={dateFrom || undefined} onChange={(event) => updateParams({ dateTo: event.target.value })} className={controlClass} />
            </label>
            <label className="grid gap-1 text-[10px] font-black text-slate-500 md:col-span-2">
              Urutkan
              <select value={sort} onChange={(event) => updateParams({ sort: event.target.value })} className={controlClass}>
                <option value="lastActivityAt:desc">Aktivitas terbaru</option>
                <option value="lastActivityAt:asc">Aktivitas terlama</option>
                <option value="name:asc">Nama A-Z</option>
                <option value="totalAttempts:desc">Attempt terbanyak</option>
                <option value="averageScore:desc">Rata-rata tertinggi</option>
                <option value="bestScore:desc">Nilai terbaik</option>
              </select>
            </label>
          </div>
        </div>

        <div className="overflow-x-auto">
          {students.isLoading ? <JlptTableSkeleton /> : students.isError ? (
            <JlptDataState title="Data siswa gagal dimuat" description={students.error.message} action={<button type="button" onClick={() => students.refetch()} className="rounded-xl bg-slate-900 px-4 py-2 text-xs font-black text-white">Coba lagi</button>} />
          ) : !students.data?.items.length ? (
            <JlptDataState title="Tidak ada siswa sesuai filter" description="Ubah atau reset filter untuk melihat siswa lain yang memiliki akses JLPT." />
          ) : (
            <table className="min-w-[1180px] w-full text-left text-xs">
              <thead className="bg-slate-50 text-[10px] font-black uppercase tracking-[0.12em] text-slate-500">
                <tr>
                  <th className="px-4 py-3">Siswa</th>
                  <th className="px-4 py-3">Akses JLPT</th>
                  <th className="px-4 py-3">Terakhir aktif</th>
                  <th className="px-4 py-3 text-right">Attempt</th>
                  <th className="px-4 py-3 text-right">Selesai</th>
                  <th className="px-4 py-3 text-right">Belum selesai</th>
                  <th className="px-4 py-3 text-right">Rata-rata</th>
                  <th className="px-4 py-3 text-right">Terbaik</th>
                  <th className="px-4 py-3">Paket terakhir</th>
                  <th className="px-4 py-3 text-right">Tindakan</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {students.data.items.map((item) => (
                  <tr key={item.id} className="transition-colors hover:bg-orange-50/30">
                    <td className="px-4 py-3.5"><p className="font-black text-slate-950">{item.name || "Tanpa nama"}</p><p className="mt-0.5 text-[11px] font-semibold text-slate-500">{item.email}</p></td>
                    <td className="px-4 py-3.5"><JlptStatusBadge status={item.accessStatus} /></td>
                    <td className="px-4 py-3.5 font-semibold text-slate-600">{formatAdminDateTime(item.lastActivityAt)}</td>
                    <td className="px-4 py-3.5 text-right font-black">{item.totalAttempts}</td>
                    <td className="px-4 py-3.5 text-right font-black text-emerald-700">{item.completedAttempts}</td>
                    <td className="px-4 py-3.5 text-right font-black text-amber-700">{item.unfinishedAttempts}</td>
                    <td className="px-4 py-3.5 text-right font-black">{formatScore(item.averageScore)}</td>
                    <td className="px-4 py-3.5 text-right font-black">{formatScore(item.bestScore)}</td>
                    <td className="max-w-52 px-4 py-3.5"><p className="truncate font-bold text-slate-700">{item.latestExam || EMPTY_VALUE}</p>{item.latestLevel ? <p className="mt-0.5 text-[10px] font-black text-slate-400">{item.latestLevel}</p> : null}</td>
                    <td className="px-4 py-3.5 text-right"><JlptDetailLink href={`/admin/jlpt/monitoring-siswa/${item.id}`} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
        {students.data ? (
          <JlptPagination
            page={students.data.page}
            totalPages={students.data.totalPages}
            total={students.data.total}
            limit={students.data.limit}
            onPageChange={(value) => updateParams({ page: value }, false)}
            onLimitChange={(value) => updateParams({ limit: value, page: 1 }, false)}
          />
        ) : null}
      </section>
    </div>
  );
}

