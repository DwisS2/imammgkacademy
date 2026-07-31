"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { trpc } from "@/lib/trpc/client";
import {
  EMPTY_VALUE,
  formatAdminDateTime,
  formatAdminDuration,
  formatScore,
  JlptDataState,
  JlptDetailLink,
  JlptMetricCard,
  JlptPagination,
  JlptStatusBadge,
  JlptTableSkeleton,
} from "@/components/admin/JlptMonitoringShared";

const controlClass = "min-h-10 rounded-xl border border-slate-200 bg-white px-3 text-xs font-bold text-slate-700 outline-none transition focus-visible:border-orange-300 focus-visible:ring-2 focus-visible:ring-orange-100";

export default function AttemptHistoryClient() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const page = Math.max(1, Number(searchParams.get("page") ?? 1) || 1);
  const limit = [10, 20, 50].includes(Number(searchParams.get("limit"))) ? Number(searchParams.get("limit")) : 20;
  const search = searchParams.get("search") ?? "";
  const level = searchParams.get("level") ?? "";
  const examId = searchParams.get("examId") ?? "";
  const status = searchParams.get("status") ?? "";
  const completion = searchParams.get("completion") ?? "all";
  const dateFrom = searchParams.get("dateFrom") ?? "";
  const dateTo = searchParams.get("dateTo") ?? "";
  const sortBy = searchParams.get("sort") ?? "newest";

  function updateParams(changes: Record<string, string | number | null>, resetPage = true) {
    const next = new URLSearchParams(searchParams.toString());
    for (const [key, value] of Object.entries(changes)) {
      if (value === null || value === "" || value === "all" || value === "newest") next.delete(key);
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
  const summary = trpc.adminJlptMonitoring.summary.useQuery({ ...scope, accessScope: "all" });
  const attempts = trpc.adminJlptMonitoring.listAttempts.useQuery({
    ...scope,
    page,
    limit,
    search: search || undefined,
    completion: completion as "all" | "completed" | "unfinished",
    sortBy: sortBy as "newest" | "oldest" | "score_high" | "score_low",
  });
  const hasFilters = Boolean(search || level || examId || status || completion !== "all" || dateFrom || dateTo || sortBy !== "newest");

  return (
    <div className="space-y-5">
      <header>
        <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#F97316]">JLPT</p>
        <h1 className="mt-1 text-2xl font-black tracking-tight text-slate-950">Riwayat Pengerjaan</h1>
        <p className="mt-1 text-xs font-semibold text-slate-500">Seluruh attempt siswa lintas paket JLPT, lengkap dengan hasil dan progresnya.</p>
      </header>

      <section aria-label="Ringkasan riwayat" className="grid grid-cols-2 gap-3 lg:grid-cols-3 2xl:grid-cols-6">
        <JlptMetricCard label="Total attempt" value={summary.data?.totalAttempts ?? EMPTY_VALUE} />
        <JlptMetricCard label="Selesai" value={summary.data?.completedAttempts ?? EMPTY_VALUE} />
        <JlptMetricCard label="Sedang dikerjakan" value={summary.data?.studentsInProgress ?? EMPTY_VALUE} hint="Jumlah siswa" />
        <JlptMetricCard label="Belum selesai" value={summary.data?.unfinishedAttempts ?? EMPTY_VALUE} />
        <JlptMetricCard label="Kedaluwarsa" value={summary.data?.expiredAttempts ?? EMPTY_VALUE} />
        <JlptMetricCard label="Rata-rata nilai" value={formatScore(summary.data?.averageScore)} hint="Attempt selesai" />
      </section>

      <section className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm">
        <div className="border-b border-slate-100 p-4">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-sm font-black text-slate-950">Daftar Riwayat Pengerjaan</h2>
              <p className="mt-1 text-[11px] font-semibold text-slate-500">Nilai akhir hanya ditampilkan untuk attempt berstatus selesai.</p>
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
              <input aria-label="Cari nama atau email siswa" value={search} onChange={(event) => updateParams({ search: event.target.value })} placeholder="Nama atau email" className={controlClass} />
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
              Status
              <select value={status} onChange={(event) => updateParams({ status: event.target.value })} className={controlClass}>
                <option value="">Semua status</option>
                <option value="active">Sedang dikerjakan</option>
                <option value="completed">Selesai</option>
                <option value="abandoned">Ditinggalkan</option>
                <option value="expired">Kedaluwarsa</option>
              </select>
            </label>
            <label className="grid gap-1 text-[10px] font-black text-slate-500">
              Penyelesaian
              <select value={completion} onChange={(event) => updateParams({ completion: event.target.value })} className={controlClass}>
                <option value="all">Selesai dan belum selesai</option>
                <option value="completed">Hanya selesai</option>
                <option value="unfinished">Belum selesai</option>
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
              <select value={sortBy} onChange={(event) => updateParams({ sort: event.target.value })} className={controlClass}>
                <option value="newest">Terbaru</option>
                <option value="oldest">Terlama</option>
                <option value="score_high">Nilai tertinggi</option>
                <option value="score_low">Nilai terendah</option>
              </select>
            </label>
          </div>
        </div>

        <div className="overflow-x-auto">
          {attempts.isLoading ? <JlptTableSkeleton /> : attempts.isError ? (
            <JlptDataState title="Riwayat gagal dimuat" description={attempts.error.message} action={<button type="button" onClick={() => attempts.refetch()} className="rounded-xl bg-slate-900 px-4 py-2 text-xs font-black text-white">Coba lagi</button>} />
          ) : !attempts.data?.items.length ? (
            <JlptDataState title="Tidak ada riwayat sesuai filter" description="Ubah atau reset filter untuk melihat attempt lain." />
          ) : (
            <table className="min-w-[1320px] w-full text-left text-xs">
              <thead className="bg-slate-50 text-[10px] font-black uppercase tracking-[0.12em] text-slate-500">
                <tr>
                  <th className="px-4 py-3">Siswa</th><th className="px-4 py-3">Paket ujian</th><th className="px-4 py-3">Level</th><th className="px-4 py-3">Mode</th><th className="px-4 py-3">Mulai</th><th className="px-4 py-3">Selesai</th><th className="px-4 py-3">Durasi</th><th className="px-4 py-3">Status</th><th className="px-4 py-3 text-right">Terjawab</th><th className="px-4 py-3 text-right">Benar</th><th className="px-4 py-3 text-right">Salah</th><th className="px-4 py-3 text-right">Kosong</th><th className="px-4 py-3 text-right">Nilai</th><th className="px-4 py-3 text-right">Tindakan</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {attempts.data.items.map((item) => (
                  <tr key={item.id} className="transition-colors hover:bg-orange-50/30">
                    <td className="px-4 py-3.5"><p className="font-black text-slate-950">{item.student.name || "Tanpa nama"}</p><p className="mt-0.5 text-[11px] font-semibold text-slate-500">{item.student.email}</p></td>
                    <td className="max-w-56 px-4 py-3.5 font-bold text-slate-800"><span className="line-clamp-2">{item.exam.title}</span></td>
                    <td className="px-4 py-3.5 font-black">{item.exam.level}</td>
                    <td className="px-4 py-3.5 font-semibold">{item.modeLabel}</td>
                    <td className="px-4 py-3.5 font-semibold text-slate-600">{formatAdminDateTime(item.startedAt)}</td>
                    <td className="px-4 py-3.5 font-semibold text-slate-600">{formatAdminDateTime(item.completedAt)}</td>
                    <td className="px-4 py-3.5 font-semibold">{formatAdminDuration(item.durationSeconds)}</td>
                    <td className="px-4 py-3.5"><JlptStatusBadge status={item.statusLabel} /></td>
                    <td className="px-4 py-3.5 text-right font-black">{item.answered}/{item.totalQuestions}</td>
                    <td className="px-4 py-3.5 text-right font-black text-emerald-700">{item.correct}</td>
                    <td className="px-4 py-3.5 text-right font-black text-rose-700">{item.wrong}</td>
                    <td className="px-4 py-3.5 text-right font-black text-slate-500">{item.blank}</td>
                    <td className="px-4 py-3.5 text-right font-black">{formatScore(item.score)}</td>
                    <td className="px-4 py-3.5 text-right"><JlptDetailLink href={`/admin/jlpt/riwayat-pengerjaan/${item.id}`} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
        {attempts.data ? (
          <JlptPagination
            page={attempts.data.page}
            totalPages={attempts.data.totalPages}
            total={attempts.data.total}
            limit={attempts.data.limit}
            onPageChange={(value) => updateParams({ page: value }, false)}
            onLimitChange={(value) => updateParams({ limit: value, page: 1 }, false)}
          />
        ) : null}
      </section>
    </div>
  );
}
