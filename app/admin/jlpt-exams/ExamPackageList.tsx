"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import {
  ArrowPathIcon,
  ArrowRightIcon,
  BookOpenIcon,
  CheckCircleIcon,
  DocumentTextIcon,
  MagnifyingGlassIcon,
  PencilSquareIcon,
  UsersIcon,
} from "@heroicons/react/24/outline";
import { trpc } from "@/lib/trpc/client";
import { clampPage, completenessLabel, extractExamPeriod, formatDuration, totalDuration } from "@/lib/jlpt/admin-exam-view";

const fieldClass = "h-11 rounded-xl border border-slate-200 bg-white px-3 text-sm font-semibold text-slate-700 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100";

export function ExamPackageList() {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const query = {
    search: params.get("q") ?? "",
    level: (params.get("level") || undefined) as "N1" | "N2" | "N3" | "N4" | "N5" | undefined,
    status: (params.get("status") || undefined) as "draft" | "published" | undefined,
    year: params.get("year") || undefined,
    period: (params.get("period") || undefined) as "july" | "december" | undefined,
    sort: (params.get("sort") || "updated_desc") as "updated_desc" | "updated_asc" | "title_asc" | "level_asc" | "attempts_desc",
    page: clampPage(params.get("page")),
    pageSize: 10,
  };
  const [search, setSearch] = useState(query.search);
  const packages = trpc.adminJlptMockExam.listExamPackages.useQuery(query, { placeholderData: (previous) => previous });

  function update(next: Record<string, string | number | undefined>, resetPage = true) {
    const searchParams = new URLSearchParams(params.toString());
    Object.entries(next).forEach(([key, value]) => {
      if (value == null || value === "") searchParams.delete(key);
      else searchParams.set(key, String(value));
    });
    if (resetPage && !("page" in next)) searchParams.delete("page");
    router.replace(`${pathname}?${searchParams.toString()}`, { scroll: false });
  }

  const summary = packages.data?.summary;
  const totalPages = Math.max(1, Math.ceil((packages.data?.total ?? 0) / query.pageSize));
  const years = Array.from({ length: 17 }, (_, index) => String(new Date().getFullYear() - index));

  return (
    <div className="mx-auto max-w-[1500px] space-y-6">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-bold text-blue-600">Konten JLPT</p>
          <h1 className="mt-1 text-3xl font-black tracking-[-0.035em] text-slate-950 sm:text-4xl">Paket Ujian JLPT</h1>
          <p className="mt-2 max-w-2xl text-sm font-medium leading-6 text-slate-500">
            Kelola kesiapan soal, durasi, publikasi, dan aktivitas setiap paket dari satu daftar.
          </p>
        </div>
      </header>

      <section aria-label="Ringkasan paket" className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <Metric icon={BookOpenIcon} label="Total paket" value={summary?.total} tone="blue" />
        <Metric icon={CheckCircleIcon} label="Dipublikasikan" value={summary?.published} tone="emerald" />
        <Metric icon={PencilSquareIcon} label="Draft" value={summary?.draft} tone="amber" />
        <Metric icon={UsersIcon} label="Total attempt" value={summary?.attempts} tone="violet" />
      </section>

      <section className="overflow-hidden rounded-2xl bg-white ring-1 ring-slate-200/80 shadow-[0_14px_35px_-28px_rgba(15,23,42,0.5)]">
        <form
          className="grid gap-3 border-b border-slate-100 p-4 lg:grid-cols-[minmax(220px,1.4fr)_repeat(5,minmax(120px,.7fr))_auto]"
          onSubmit={(event) => { event.preventDefault(); update({ q: search }); }}
        >
          <label className="relative">
            <span className="sr-only">Cari nama paket</span>
            <MagnifyingGlassIcon className="pointer-events-none absolute left-3 top-3.5 h-4 w-4 text-slate-400" />
            <input className={`${fieldClass} w-full pl-9`} value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Cari nama paket..." />
          </label>
          <Filter label="Level" value={query.level ?? ""} onChange={(value) => update({ level: value })}>
            <option value="">Semua level</option>{["N1", "N2", "N3", "N4", "N5"].map((level) => <option key={level}>{level}</option>)}
          </Filter>
          <Filter label="Status" value={query.status ?? ""} onChange={(value) => update({ status: value })}>
            <option value="">Semua status</option><option value="published">Dipublikasikan</option><option value="draft">Draft</option>
          </Filter>
          <Filter label="Tahun" value={query.year ?? ""} onChange={(value) => update({ year: value })}>
            <option value="">Semua tahun</option>{years.map((year) => <option key={year}>{year}</option>)}
          </Filter>
          <Filter label="Periode" value={query.period ?? ""} onChange={(value) => update({ period: value })}>
            <option value="">Semua periode</option><option value="july">Juli</option><option value="december">Desember</option>
          </Filter>
          <Filter label="Urutkan" value={query.sort} onChange={(value) => update({ sort: value })}>
            <option value="updated_desc">Terbaru diperbarui</option><option value="updated_asc">Terlama diperbarui</option>
            <option value="title_asc">Nama A–Z</option><option value="level_asc">Level N1–N5</option><option value="attempts_desc">Attempt terbanyak</option>
          </Filter>
          <button type="button" onClick={() => { setSearch(""); router.replace(pathname); }} className="inline-flex h-11 items-center justify-center gap-2 rounded-xl px-3 text-sm font-bold text-blue-600 transition hover:bg-blue-50 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-100">
            <ArrowPathIcon className="h-4 w-4" /> Reset
          </button>
        </form>

        {packages.isLoading ? <RowsSkeleton /> : packages.isError ? (
          <State title="Daftar paket tidak dapat dimuat" description={packages.error.message} action={<button onClick={() => packages.refetch()} className="font-bold text-blue-600">Coba lagi</button>} />
        ) : !packages.data?.items.length ? (
          <State title="Paket tidak ditemukan" description="Ubah kata kunci atau reset filter untuk melihat paket lain." />
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[1180px] text-left text-sm">
                <thead className="bg-slate-50/80 text-xs font-bold text-slate-500">
                  <tr><th className="px-5 py-3.5">Paket</th><th>Periode</th><th>Status</th><th>Soal</th><th>Durasi</th><th>Kelengkapan</th><th>Attempt</th><th>Diperbarui</th><th className="pr-5 text-right">Tindakan</th></tr>
                </thead>
                <tbody>
                  {packages.data.items.map((item) => {
                    const total = item.actualQuestionCount;
                    const missingAnswers = Math.max(0, total - item.answerCount);
                    const missingExplanations = Math.max(0, total - item.explanationCount);
                    const missingMedia = Math.max(0, item.listeningCount - item.audioCount);
                    const readiness = completenessLabel({ totalQuestions: total, missingAnswers, missingExplanations, missingMedia });
                    const period = extractExamPeriod(item.exam.title);
                    return (
                      <tr key={item.exam.id} className="border-t border-slate-100 align-top transition hover:bg-blue-50/30">
                        <td className="px-5 py-4">
                          <div className="flex items-start gap-3">
                            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-blue-50 font-black text-blue-700">{item.exam.level}</span>
                            <div><p className="max-w-sm font-extrabold text-slate-900">{item.exam.title}</p><p className="mt-1 text-xs font-medium text-slate-400">ID: {item.exam.id}</p></div>
                          </div>
                        </td>
                        <td className="py-4 font-semibold text-slate-600">{period.label}</td>
                        <td className="py-4"><StatusBadge status={item.exam.status} /></td>
                        <td className="py-4"><strong className="tabular-nums text-slate-900">{total}</strong><span className="text-slate-400"> soal</span></td>
                        <td className="py-4 text-slate-600">{formatDuration(totalDuration(item.exam.sectionDurations))}</td>
                        <td className="py-4">
                          <p className={`font-bold ${readiness === "Siap diterbitkan" ? "text-emerald-700" : "text-amber-700"}`}>{readiness}</p>
                          <p className="mt-1 text-xs text-slate-500">{item.explanationCount}/{total} pembahasan · {item.audioCount}/{item.listeningCount} audio</p>
                          {item.openReports ? <p className="mt-1 text-xs font-bold text-rose-600">{item.openReports} laporan terbuka</p> : null}
                        </td>
                        <td className="py-4 tabular-nums"><strong>{item.attemptCount}</strong><p className="mt-1 text-xs text-slate-400">{item.completedAttempts} selesai</p></td>
                        <td className="py-4 text-xs font-medium text-slate-500">{new Intl.DateTimeFormat("id-ID", { dateStyle: "medium" }).format(new Date(item.exam.updatedAt))}</td>
                        <td className="py-4 pr-5 text-right"><Link href={`/admin/jlpt-exams/${encodeURIComponent(item.exam.id)}`} className="inline-flex items-center gap-2 rounded-xl border border-blue-200 bg-white px-3 py-2 text-xs font-bold text-blue-700 transition hover:border-blue-500 hover:bg-blue-50 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-100">Kelola <ArrowRightIcon className="h-3.5 w-3.5" /></Link></td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            <Pagination page={query.page} totalPages={totalPages} total={packages.data.total} onPage={(page) => update({ page }, false)} />
          </>
        )}
      </section>
    </div>
  );
}

function Metric({ icon: Icon, label, value, tone }: { icon: typeof BookOpenIcon; label: string; value?: number; tone: "blue" | "emerald" | "amber" | "violet" }) {
  const colors = { blue: "bg-blue-50 text-blue-600", emerald: "bg-emerald-50 text-emerald-600", amber: "bg-amber-50 text-amber-600", violet: "bg-violet-50 text-violet-600" };
  return <article className="flex items-center gap-4 rounded-2xl bg-white p-5 ring-1 ring-slate-200/80"><span className={`grid h-12 w-12 place-items-center rounded-2xl ${colors[tone]}`}><Icon className="h-6 w-6" /></span><div><p className="text-2xl font-black tabular-nums text-slate-950">{value ?? "—"}</p><p className="text-sm font-semibold text-slate-500">{label}</p></div></article>;
}

function Filter({ label, value, onChange, children }: { label: string; value: string; onChange: (value: string) => void; children: React.ReactNode }) {
  return <label><span className="sr-only">{label}</span><select aria-label={label} className={`${fieldClass} w-full`} value={value} onChange={(event) => onChange(event.target.value)}>{children}</select></label>;
}

function StatusBadge({ status }: { status: string }) {
  return <span className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-bold ${status === "published" ? "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200" : "bg-amber-50 text-amber-700 ring-1 ring-amber-200"}`}><span className="h-1.5 w-1.5 rounded-full bg-current" />{status === "published" ? "Dipublikasikan" : "Draft"}</span>;
}

function State({ title, description, action }: { title: string; description: string; action?: React.ReactNode }) {
  return <div className="grid min-h-72 place-items-center p-8 text-center"><div><DocumentTextIcon className="mx-auto h-10 w-10 text-slate-300" /><h2 className="mt-3 font-extrabold text-slate-900">{title}</h2><p className="mt-1 max-w-md text-sm text-slate-500">{description}</p><div className="mt-3">{action}</div></div></div>;
}

function RowsSkeleton() {
  return <div className="space-y-2 p-4" aria-label="Memuat paket">{[0, 1, 2, 3, 4].map((item) => <div key={item} className="h-16 animate-pulse rounded-xl bg-slate-100" />)}</div>;
}

function Pagination({ page, totalPages, total, onPage }: { page: number; totalPages: number; total: number; onPage: (page: number) => void }) {
  return <footer className="flex flex-col gap-3 border-t border-slate-100 px-5 py-4 text-sm sm:flex-row sm:items-center sm:justify-between"><p className="font-medium text-slate-500">{total} paket ditemukan</p><div className="flex items-center gap-2"><button disabled={page <= 1} onClick={() => onPage(page - 1)} className="rounded-lg border px-3 py-2 font-bold disabled:opacity-40">Sebelumnya</button><span className="px-2 font-bold tabular-nums">{page} / {totalPages}</span><button disabled={page >= totalPages} onClick={() => onPage(page + 1)} className="rounded-lg border px-3 py-2 font-bold disabled:opacity-40">Berikutnya</button></div></footer>;
}
