"use client";

import Link from "next/link";
import { trpc } from "@/lib/trpc/client";

type Row = Record<string, unknown>;

function text(value: unknown) {
  return value === null || value === undefined ? "" : String(value);
}

function formatDate(value: unknown) {
  if (!value) return "-";
  return new Date(value as string).toLocaleString("id-ID", { dateStyle: "medium", timeStyle: "short" });
}

function formatSeconds(value: unknown) {
  const seconds = Number(value ?? 0);
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  return hours > 0 ? `${hours}j ${minutes}m` : `${minutes}m`;
}

function Stat({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="rounded-2xl border border-slate-100 bg-white p-4">
      <p className="text-[10px] font-black uppercase tracking-[0.18em] text-slate-400">{label}</p>
      <div className="mt-2 text-xl font-black text-slate-950">{value}</div>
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

export default function KokushiPdfStudentDetailPage({ userId }: { userId: string }) {
  const { data, isLoading } = trpc.adminKokushiMonitoring.studentDetail.useQuery({ userId });

  if (isLoading) {
    return <div className="rounded-2xl bg-white p-10 text-center text-xs font-bold text-slate-400">Memuat detail siswa...</div>;
  }
  if (!data) {
    return <div className="rounded-2xl bg-white p-10 text-center text-xs font-bold text-slate-400">Siswa tidak ditemukan.</div>;
  }

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div className="flex items-center gap-3">
        <Link href="/admin/kokushi-navi/monitoring?tab=students" className="rounded-xl bg-white p-2 text-slate-500 ring-1 ring-slate-100">←</Link>
        <div>
          <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#F97316]">Detail Monitoring PDF</p>
          <h1 className="mt-1 text-xl font-black text-slate-950">{data.student.name ?? "Tanpa nama"}</h1>
          <p className="text-xs font-semibold text-slate-500">{data.student.email}</p>
        </div>
      </div>

      <section className="rounded-2xl border border-slate-100 bg-white p-5">
        <div className="grid gap-3 md:grid-cols-4">
          <Stat label="Bergabung" value={formatDate(data.student.createdAt)} />
          <Stat label="Terakhir aktif" value={formatDate(data.summary.lastActivityAt)} />
          <Stat label="Status aktivitas" value={data.summary.activityStatus} />
          <Stat label="Status progres" value={data.summary.progressStatus} />
        </div>
      </section>

      <div className="grid gap-3 md:grid-cols-5">
        <Stat label="Total dokumen" value={data.summary.totalDocuments} />
        <Stat label="Dimulai" value={data.summary.startedDocuments} />
        <Stat label="Selesai" value={data.summary.completedDocuments} />
        <Stat label="Halaman terbaca" value={data.summary.viewedPages} />
        <Stat label="Waktu aktif" value={formatSeconds(data.summary.activeSeconds)} />
      </div>

      <section className="rounded-2xl border border-slate-100 bg-white p-5">
        <h2 className="text-sm font-black text-slate-900">Progres per bidang</h2>
        <div className="mt-4 space-y-4">
          {data.subjects.map((subject: Row) => (
            <div key={text(subject.id)} className="space-y-2">
              <div className="flex justify-between gap-3 text-xs font-bold">
                <span className="text-slate-800">{text(subject.name)}</span>
                <span className="text-slate-400">{text(subject.completed_documents)}/{text(subject.total_documents)} selesai</span>
              </div>
              <ProgressBar value={Number(subject.progress_percent ?? 0)} />
            </div>
          ))}
        </div>
      </section>

      <section className="overflow-hidden rounded-2xl border border-slate-100 bg-white">
        <div className="border-b border-slate-100 p-5">
          <h2 className="text-sm font-black text-slate-900">Progres per dokumen</h2>
        </div>
        <table className="w-full min-w-[980px] text-left text-xs">
          <thead className="bg-slate-50 text-[10px] font-black uppercase tracking-[0.16em] text-slate-400">
            <tr>
              <th className="px-4 py-3">Dokumen</th>
              <th className="px-4 py-3">Bidang</th>
              <th className="px-4 py-3">Halaman</th>
              <th className="px-4 py-3">Progress</th>
              <th className="px-4 py-3">Durasi</th>
              <th className="px-4 py-3">Pertama buka</th>
              <th className="px-4 py-3">Terakhir</th>
              <th className="px-4 py-3">Selesai</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {data.documents.map((doc: Row) => (
              <tr key={text(doc.id)}>
                <td className="px-4 py-3">
                  <p className="font-black text-slate-900">{text(doc.title)}</p>
                  <p className="text-[11px] font-semibold text-slate-400">{text(doc.titleId)}</p>
                </td>
                <td className="px-4 py-3 font-bold text-slate-500">{text(doc.subjectName)}</td>
                <td className="px-4 py-3 font-bold text-slate-600">{text(doc.lastPage)}/{text(doc.totalPages)} ({text(doc.viewedPagesCount)} unik)</td>
                <td className="px-4 py-3">
                  <div className="w-28 space-y-1"><ProgressBar value={Number(doc.progressPercent)} /><span className="text-[10px] font-black text-slate-400">{text(doc.progressPercent)}%</span></div>
                </td>
                <td className="px-4 py-3 font-bold text-slate-500">{formatSeconds(doc.activeReadingSeconds)}</td>
                <td className="px-4 py-3 font-bold text-slate-500">{formatDate(doc.firstOpenedAt)}</td>
                <td className="px-4 py-3 font-bold text-slate-500">{formatDate(doc.lastActivityAt)}</td>
                <td className="px-4 py-3 font-bold text-slate-500">{formatDate(doc.completedAt)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section className="rounded-2xl border border-slate-100 bg-white p-5">
        <h2 className="text-sm font-black text-slate-900">Riwayat aktivitas ringkas</h2>
        <div className="mt-4 divide-y divide-slate-100">
          {data.activity.length ? data.activity.map((item: Row, index: number) => (
            <div key={`${text(item.documentTitle)}-${index}`} className="flex items-center justify-between gap-4 py-3 text-xs">
              <div>
                <p className="font-black text-slate-800">{text(item.event)}</p>
                <p className="font-semibold text-slate-400">{text(item.documentTitle)} · halaman {text(item.page)}</p>
              </div>
              <span className="font-bold text-slate-400">{formatDate(item.date)}</span>
            </div>
          )) : <p className="py-6 text-center text-xs font-bold text-slate-400">Belum ada aktivitas PDF.</p>}
        </div>
      </section>
    </div>
  );
}
