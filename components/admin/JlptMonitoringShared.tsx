"use client";

import Link from "next/link";
import type { ReactNode } from "react";

export const EMPTY_VALUE = "—";

export function formatAdminDateTime(value: Date | string | null | undefined) {
  if (!value) return EMPTY_VALUE;
  return new Intl.DateTimeFormat("id-ID", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(value));
}

export function formatAdminDuration(seconds: number | null | undefined) {
  if (seconds === null || seconds === undefined) return EMPTY_VALUE;
  const safeSeconds = Math.max(0, seconds);
  const hours = Math.floor(safeSeconds / 3600);
  const minutes = Math.floor((safeSeconds % 3600) / 60);
  const remainder = safeSeconds % 60;
  if (hours) return `${hours}j ${minutes}m`;
  if (minutes) return `${minutes}m ${remainder}d`;
  return `${remainder}d`;
}

export function formatScore(value: number | null | undefined) {
  return value === null || value === undefined
    ? EMPTY_VALUE
    : new Intl.NumberFormat("id-ID", { maximumFractionDigits: 1 }).format(value);
}

export function JlptMetricCard({
  label,
  value,
  hint,
}: {
  label: string;
  value: ReactNode;
  hint?: string;
}) {
  return (
    <div className="min-w-0 rounded-2xl border border-slate-100 bg-white p-4 shadow-sm">
      <p className="text-[10px] font-black uppercase tracking-[0.16em] text-slate-400">{label}</p>
      <div className="mt-1 truncate text-2xl font-black tabular-nums text-slate-950">{value}</div>
      {hint ? <p className="mt-1 text-[11px] font-semibold leading-4 text-slate-500">{hint}</p> : null}
    </div>
  );
}

export function JlptStatusBadge({ status }: { status: string }) {
  const tone = status === "Selesai" || status === "Aktif"
    ? "bg-emerald-50 text-emerald-700 ring-emerald-100"
    : status === "Sedang dikerjakan"
      ? "bg-blue-50 text-blue-700 ring-blue-100"
      : status === "Kedaluwarsa" || status === "Ditinggalkan" || status === "Akses kedaluwarsa"
        ? "bg-rose-50 text-rose-700 ring-rose-100"
        : "bg-slate-100 text-slate-600 ring-slate-200";
  return (
    <span className={`inline-flex whitespace-nowrap rounded-full px-2.5 py-1 text-[10px] font-black ring-1 ${tone}`}>
      {status}
    </span>
  );
}

export function JlptTableSkeleton({ rows = 6 }: { rows?: number }) {
  return (
    <div aria-label="Memuat data" className="space-y-2 p-2">
      {Array.from({ length: rows }, (_, index) => (
        <div key={index} className="h-14 animate-pulse rounded-xl bg-slate-100" />
      ))}
    </div>
  );
}

export function JlptDataState({
  title,
  description,
  action,
}: {
  title: string;
  description: string;
  action?: ReactNode;
}) {
  return (
    <div className="flex min-h-48 flex-col items-center justify-center rounded-2xl bg-white p-8 text-center">
      <p className="text-sm font-black text-slate-950">{title}</p>
      <p className="mt-2 max-w-md text-xs font-semibold leading-5 text-slate-500">{description}</p>
      {action ? <div className="mt-4">{action}</div> : null}
    </div>
  );
}

export function JlptPagination({
  page,
  totalPages,
  total,
  limit,
  onPageChange,
  onLimitChange,
}: {
  page: number;
  totalPages: number;
  total: number;
  limit: number;
  onPageChange: (page: number) => void;
  onLimitChange: (limit: number) => void;
}) {
  if (!total) return null;
  const start = (page - 1) * limit + 1;
  const end = Math.min(total, page * limit);
  return (
    <div className="flex flex-col gap-3 border-t border-slate-100 px-4 py-3 text-xs font-semibold text-slate-500 sm:flex-row sm:items-center sm:justify-between">
      <span>Menampilkan {start}-{end} dari {total.toLocaleString("id-ID")} data</span>
      <div className="flex flex-wrap items-center gap-2">
        <label htmlFor="rows-per-page" className="sr-only">Baris per halaman</label>
        <select
          id="rows-per-page"
          value={limit}
          onChange={(event) => onLimitChange(Number(event.target.value))}
          className="rounded-lg border border-slate-200 bg-white px-2 py-1.5 font-bold outline-none focus-visible:ring-2 focus-visible:ring-orange-300"
        >
          {[10, 20, 50].map((value) => <option key={value} value={value}>{value} baris</option>)}
        </select>
        <button
          type="button"
          disabled={page <= 1}
          onClick={() => onPageChange(page - 1)}
          className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 font-black text-slate-700 transition active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-40"
        >
          Sebelumnya
        </button>
        <span className="min-w-16 text-center font-black text-slate-700">{page} / {Math.max(1, totalPages)}</span>
        <button
          type="button"
          disabled={page >= totalPages}
          onClick={() => onPageChange(page + 1)}
          className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 font-black text-slate-700 transition active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-40"
        >
          Berikutnya
        </button>
      </div>
    </div>
  );
}

export function JlptDetailLink({ href, children = "Lihat detail" }: { href: string; children?: ReactNode }) {
  return (
    <Link
      href={href}
      className="inline-flex whitespace-nowrap rounded-lg px-2 py-1.5 text-[11px] font-black text-[#C2410C] outline-none transition hover:bg-orange-50 focus-visible:ring-2 focus-visible:ring-orange-300 active:scale-[0.98]"
    >
      {children}
    </Link>
  );
}

