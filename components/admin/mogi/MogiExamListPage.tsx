"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import { trpc } from "@/lib/trpc/client";
import { EmptyState, MetricCard, StatusBadge, formatDateTime } from "@/components/admin/KaigoMonitoringShared";

type ExamStatus = "all" | "active" | "inactive" | "archived";
type ExamSort = "createdAt" | "updatedAt" | "round" | "questionCount" | "sessionCount" | "avgScore";
type SortDir = "asc" | "desc";

type ExamForm = {
  id: string;
  round: string;
  title: string;
  source: string;
  totalQuestions: number;
  passingScore: number;
  isActive: boolean;
};

type ExamItem = {
  id: string;
  round: string;
  title: string;
  source: string;
  totalQuestions: number;
  passingScore: number;
  isActive: boolean;
  isArchived: boolean;
  questionCount: number;
  sessionCount: number;
  participantCount: number;
  avgScore: number;
  updatedAt: string | Date | null;
  createdAt: string | Date;
};

const inputClass = "w-full rounded-xl bg-slate-50 px-3 py-2.5 text-xs font-bold text-slate-800 outline-none ring-1 ring-transparent transition focus:bg-white focus:ring-[#F97316]";

function getParam(params: URLSearchParams, key: string, fallback: string) {
  return params.get(key) || fallback;
}

function useQueryState() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const params = useMemo(() => new URLSearchParams(searchParams.toString()), [searchParams]);
  const setQuery = (patch: Record<string, string | number | undefined>) => {
    const next = new URLSearchParams(searchParams.toString());
    Object.entries(patch).forEach(([key, value]) => {
      if (value === undefined || value === "") next.delete(key);
      else next.set(key, String(value));
    });
    router.replace(`?${next.toString()}`, { scroll: false });
  };
  return { params, setQuery };
}

function ExamModal({ exam, onClose, onSaved }: { exam?: ExamItem; onClose: () => void; onSaved: () => void }) {
  const [form, setForm] = useState<ExamForm>({
    id: exam?.id ?? "",
    round: exam?.round ?? "",
    title: exam?.title ?? "",
    source: exam?.source ?? "中央法規",
    totalQuestions: exam?.totalQuestions ?? 125,
    passingScore: exam?.passingScore ?? 75,
    isActive: exam?.isActive ?? false,
  });
  const createExam = trpc.adminMogi.createExam.useMutation({ onSuccess: onSaved });
  const updateExam = trpc.adminMogi.updateExam.useMutation({ onSuccess: onSaved });
  const pending = createExam.isPending || updateExam.isPending;
  const error = createExam.error?.message || updateExam.error?.message;

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    if (exam) updateExam.mutate({ id: exam.id, round: form.round, title: form.title, source: form.source, totalQuestions: form.totalQuestions, passingScore: form.passingScore, isActive: form.isActive });
    else createExam.mutate(form);
  };

  return (
    <div className="fixed inset-0 z-[80] flex items-end justify-center p-0 sm:items-center sm:p-4">
      <button className="absolute inset-0 bg-slate-950/50 backdrop-blur-sm" onClick={onClose} />
      <form onSubmit={submit} className="relative w-full max-w-xl rounded-t-3xl bg-white p-5 shadow-2xl sm:rounded-3xl">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2 className="text-base font-black text-slate-950">{exam ? "Edit Ujian MOGI" : "Ujian Baru"}</h2>
            <p className="mt-1 text-xs font-semibold text-slate-500">Kelola metadata, passing score, dan status publikasi.</p>
          </div>
          <button type="button" onClick={onClose} className="rounded-xl bg-slate-100 px-3 py-2 text-xs font-black text-slate-500">Tutup</button>
        </div>
        <div className="mt-5 grid gap-3 md:grid-cols-2">
          <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">ID/slug<input disabled={!!exam} value={form.id} onChange={(event) => setForm({ ...form, id: event.target.value })} className={`${inputClass} mt-1.5 disabled:text-slate-400`} required /></label>
          <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Nomor ujian<input value={form.round} onChange={(event) => setForm({ ...form, round: event.target.value })} className={`${inputClass} mt-1.5`} required /></label>
          <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 md:col-span-2">Judul<input value={form.title} onChange={(event) => setForm({ ...form, title: event.target.value })} className={`${inputClass} mt-1.5`} required /></label>
          <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Sumber<input value={form.source} onChange={(event) => setForm({ ...form, source: event.target.value })} className={`${inputClass} mt-1.5`} required /></label>
          <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Total soal<input type="number" min={1} value={form.totalQuestions} onChange={(event) => setForm({ ...form, totalQuestions: Number(event.target.value) })} className={`${inputClass} mt-1.5`} required /></label>
          <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Passing score<input type="number" min={1} max={100} value={form.passingScore} onChange={(event) => setForm({ ...form, passingScore: Number(event.target.value) })} className={`${inputClass} mt-1.5`} required /></label>
          <label className="flex items-center gap-3 rounded-xl bg-slate-50 px-3 py-3 text-xs font-black text-slate-700"><input type="checkbox" checked={form.isActive} onChange={(event) => setForm({ ...form, isActive: event.target.checked })} /> Aktif untuk siswa</label>
        </div>
        {error ? <p className="mt-3 rounded-xl bg-rose-50 px-3 py-2 text-xs font-bold text-rose-700">{error}</p> : null}
        <div className="mt-5 flex justify-end gap-2">
          <button type="button" onClick={onClose} className="rounded-xl bg-slate-100 px-4 py-2.5 text-xs font-black text-slate-600">Batal</button>
          <button disabled={pending} className="rounded-xl bg-[#F97316] px-4 py-2.5 text-xs font-black uppercase tracking-wider text-white disabled:bg-slate-300">{pending ? "Menyimpan..." : "Simpan"}</button>
        </div>
      </form>
    </div>
  );
}

export function MogiExamListPage() {
  const utils = trpc.useUtils();
  const { params, setQuery } = useQueryState();
  const [modalExam, setModalExam] = useState<ExamItem | "create" | null>(null);
  const page = Number(getParam(params, "page", "1"));
  const search = getParam(params, "search", "");
  const status = getParam(params, "status", "all") as ExamStatus;
  const year = getParam(params, "year", "");
  const sortBy = getParam(params, "sortBy", "createdAt") as ExamSort;
  const sortDir = getParam(params, "sortDir", "desc") as SortDir;
  const { data, isLoading, error } = trpc.adminMogi.listExamManagement.useQuery({ page, limit: 20, search: search || undefined, status, year: year || undefined, sortBy, sortDir });
  const updateExam = trpc.adminMogi.updateExam.useMutation({ onSuccess: () => utils.adminMogi.listExamManagement.invalidate() });
  const archiveExam = trpc.adminMogi.archiveExam.useMutation({ onSuccess: () => utils.adminMogi.listExamManagement.invalidate() });
  const duplicateExam = trpc.adminMogi.duplicateExam.useMutation({ onSuccess: () => utils.adminMogi.listExamManagement.invalidate() });

  const onSaved = () => {
    setModalExam(null);
    utils.adminMogi.listExamManagement.invalidate();
    utils.adminMogi.listExams.invalidate();
  };

  const duplicate = (exam: ExamItem) => {
    const id = window.prompt("ID ujian baru", `${exam.id}-copy`);
    if (!id) return;
    duplicateExam.mutate({ sourceExamId: exam.id, id, round: `${exam.round} Copy`, title: exam.title, source: exam.source, passingScore: exam.passingScore, isActive: false });
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#F97316]">Kaigo Fukushi / MOGI Tryout</p>
          <h1 className="mt-1 text-2xl font-black tracking-tight text-slate-950">Daftar Ujian MOGI</h1>
          <p className="mt-1 text-xs font-semibold text-slate-500">Kelola ujian simulasi, status publikasi, jumlah soal, dan aktivitas peserta.</p>
        </div>
        <button onClick={() => setModalExam("create")} className="rounded-xl bg-[#F97316] px-4 py-2.5 text-xs font-black uppercase tracking-wider text-white hover:bg-[#EA580C]">Ujian Baru</button>
      </div>

      <div className="grid gap-3 md:grid-cols-5">
        <MetricCard label="Total ujian" value={data?.summary.total ?? 0} />
        <MetricCard label="Ujian aktif" value={data?.summary.active ?? 0} />
        <MetricCard label="Draft/nonaktif" value={data?.summary.inactive ?? 0} />
        <MetricCard label="Diarsipkan" value={data?.summary.archived ?? 0} />
        <MetricCard label="Total sesi" value={data?.summary.sessions ?? 0} />
      </div>

      <div className="grid gap-3 rounded-2xl bg-white p-4 shadow-sm md:grid-cols-6">
        <input value={search} onChange={(event) => setQuery({ search: event.target.value, page: 1 })} placeholder="Cari ujian, slug, judul" className={`${inputClass} md:col-span-2`} />
        <select value={status} onChange={(event) => setQuery({ status: event.target.value, page: 1 })} className={inputClass}>
          <option value="all">Semua status</option>
          <option value="active">Aktif</option>
          <option value="inactive">Draft/nonaktif</option>
          <option value="archived">Diarsipkan</option>
        </select>
        <select value={year} onChange={(event) => setQuery({ year: event.target.value, page: 1 })} className={inputClass}>
          <option value="">Semua tahun</option>
          {(data?.years ?? []).map((item) => <option key={item} value={item}>{item}</option>)}
        </select>
        <select value={sortBy} onChange={(event) => setQuery({ sortBy: event.target.value })} className={inputClass}>
          <option value="createdAt">Terbaru dibuat</option>
          <option value="updatedAt">Terakhir diperbarui</option>
          <option value="round">Nomor ujian</option>
          <option value="questionCount">Jumlah soal</option>
          <option value="sessionCount">Jumlah sesi</option>
          <option value="avgScore">Rata-rata nilai</option>
        </select>
        <select value={sortDir} onChange={(event) => setQuery({ sortDir: event.target.value })} className={inputClass}>
          <option value="desc">Desc</option>
          <option value="asc">Asc</option>
        </select>
      </div>

      <section className="overflow-x-auto rounded-2xl bg-white p-3 shadow-sm">
        {isLoading ? <div className="h-60 animate-pulse rounded-xl bg-slate-50" /> : error ? (
          <EmptyState title="Daftar ujian gagal dimuat" description={error.message} />
        ) : !data?.items.length ? (
          <EmptyState title="Belum ada ujian sesuai filter" description="Buat ujian baru atau ubah filter pencarian." />
        ) : (
          <table className="w-full text-left text-xs">
            <thead><tr className="bg-slate-50 text-[10px] font-black uppercase tracking-widest text-slate-400"><th className="rounded-l-xl px-4 py-3">Ujian</th><th className="px-4 py-3">Status</th><th className="px-4 py-3 text-right">Soal</th><th className="px-4 py-3 text-right">Peserta</th><th className="px-4 py-3 text-right">Sesi</th><th className="px-4 py-3 text-right">Rata-rata</th><th className="px-4 py-3">Update</th><th className="rounded-r-xl px-4 py-3 text-right">Aksi</th></tr></thead>
            <tbody className="divide-y divide-slate-100">
              {(data.items as ExamItem[]).map((exam) => (
                <tr key={exam.id} className="hover:bg-orange-50/20">
                  <td className="px-4 py-4"><p className="font-black text-slate-950">{exam.round}</p><p className="mt-0.5 font-mono text-[11px] font-bold text-slate-500">{exam.id}</p><p className="mt-0.5 max-w-md truncate text-[11px] font-semibold text-slate-500">{exam.title}</p></td>
                  <td className="px-4 py-4"><StatusBadge status={exam.isArchived ? "Diarsipkan" : exam.isActive ? "Aktif" : "Tidak aktif"} /></td>
                  <td className="px-4 py-4 text-right font-black">{exam.questionCount}/{exam.totalQuestions}</td>
                  <td className="px-4 py-4 text-right font-black">{exam.participantCount}</td>
                  <td className="px-4 py-4 text-right font-black">{exam.sessionCount}</td>
                  <td className="px-4 py-4 text-right font-black">{exam.avgScore}%</td>
                  <td className="px-4 py-4 font-semibold text-slate-600">{formatDateTime(exam.updatedAt ?? exam.createdAt)}</td>
                  <td className="px-4 py-4">
                    <div className="flex justify-end gap-1.5">
                      <Link href={`/admin/kaigofukushi/mogi/ujian/${exam.id}`} className="rounded-xl bg-slate-900 px-3 py-2 text-[10px] font-black uppercase tracking-wider text-white">Detail</Link>
                      <Link href={`/admin/kaigofukushi/mogi/bank-soal?examId=${exam.id}`} className="rounded-xl bg-orange-50 px-3 py-2 text-[10px] font-black uppercase tracking-wider text-[#F97316]">Kelola Soal</Link>
                      <button onClick={() => setModalExam(exam)} className="rounded-xl bg-slate-100 px-3 py-2 text-[10px] font-black uppercase tracking-wider text-slate-600">Edit</button>
                      <button onClick={() => duplicate(exam)} className="rounded-xl bg-slate-100 px-3 py-2 text-[10px] font-black uppercase tracking-wider text-slate-600">Duplikasi</button>
                      <button onClick={() => updateExam.mutate({ id: exam.id, isActive: !exam.isActive })} disabled={exam.isArchived || updateExam.isPending} className="rounded-xl bg-slate-100 px-3 py-2 text-[10px] font-black uppercase tracking-wider text-slate-600 disabled:opacity-40">{exam.isActive ? "Nonaktif" : "Aktif"}</button>
                      <button onClick={() => window.confirm(exam.sessionCount > 0 ? "Ujian sudah memiliki sesi. Ujian akan diarsipkan agar riwayat tetap aman. Lanjutkan?" : "Ujian belum punya sesi. Hapus permanen?") && archiveExam.mutate({ id: exam.id })} disabled={exam.isArchived || archiveExam.isPending} className="rounded-xl bg-rose-50 px-3 py-2 text-[10px] font-black uppercase tracking-wider text-rose-700 disabled:opacity-40">Arsip</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>

      {data && data.totalPages > 1 ? (
        <div className="flex items-center justify-end gap-2">
          <button disabled={page <= 1} onClick={() => setQuery({ page: page - 1 })} className="rounded-xl bg-white px-4 py-2 text-xs font-black disabled:opacity-40">Prev</button>
          <span className="text-xs font-black text-slate-500">{page} / {data.totalPages}</span>
          <button disabled={page >= data.totalPages} onClick={() => setQuery({ page: page + 1 })} className="rounded-xl bg-white px-4 py-2 text-xs font-black disabled:opacity-40">Next</button>
        </div>
      ) : null}

      {modalExam ? <ExamModal exam={modalExam === "create" ? undefined : modalExam} onClose={() => setModalExam(null)} onSaved={onSaved} /> : null}
    </div>
  );
}
