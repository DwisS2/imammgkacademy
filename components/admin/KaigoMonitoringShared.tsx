"use client";

import Link from "next/link";

export function formatDateTime(value: Date | string | null | undefined) {
  if (!value) return "-";
  return new Intl.DateTimeFormat("id-ID", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(value));
}

export function formatDuration(seconds: number | null | undefined) {
  const total = seconds ?? 0;
  const hours = Math.floor(total / 3600);
  const minutes = Math.floor((total % 3600) / 60);
  return `${hours}j ${minutes}m`;
}

export function StatusBadge({ status }: { status: string }) {
  const tone =
    status === "Belum mulai"
      ? "bg-slate-100 text-slate-600"
      : status === "Perlu perhatian" || status === "Tidak aktif"
        ? "bg-rose-50 text-rose-700"
        : status === "Siap ujian" || status === "Progres baik"
          ? "bg-emerald-50 text-emerald-700"
          : "bg-orange-50 text-[#F97316]";

  return (
    <span className={`inline-flex whitespace-nowrap rounded-full px-2.5 py-1 text-[10px] font-black uppercase tracking-wider ${tone}`}>
      {status}
    </span>
  );
}

export function MetricCard({ label, value, hint }: { label: string; value: string | number; hint?: string }) {
  return (
    <div className="rounded-2xl bg-white p-4 shadow-sm">
      <p className="text-[10px] font-black uppercase tracking-[0.18em] text-slate-400">{label}</p>
      <p className="mt-1 text-2xl font-black text-slate-950">{typeof value === "number" ? value.toLocaleString("id-ID") : value}</p>
      {hint && <p className="mt-1 text-[11px] font-bold text-slate-500">{hint}</p>}
    </div>
  );
}

export function EmptyState({ title, description }: { title: string; description: string }) {
  return (
    <div className="rounded-2xl bg-white p-8 text-center shadow-sm">
      <p className="text-sm font-black text-slate-900">{title}</p>
      <p className="mt-2 text-xs font-semibold leading-5 text-slate-500">{description}</p>
    </div>
  );
}

export function BarList({ items, valueKey, labelKey }: { items: any[]; valueKey: string; labelKey: string }) {
  const max = Math.max(...items.map((item) => Number(item[valueKey] ?? 0)), 1);
  return (
    <div className="space-y-2">
      {items.map((item, index) => {
        const value = Number(item[valueKey] ?? 0);
        return (
          <div key={`${item[labelKey]}-${index}`} className="grid grid-cols-[110px_1fr_44px] items-center gap-3 text-xs">
            <span className="truncate font-bold text-slate-500">{item[labelKey]}</span>
            <span className="h-2 overflow-hidden rounded-full bg-orange-50">
              <span className="block h-full rounded-full bg-[#F97316]" style={{ width: `${Math.max(4, (value / max) * 100)}%` }} />
            </span>
            <span className="text-right font-black tabular-nums text-slate-800">{value}</span>
          </div>
        );
      })}
    </div>
  );
}

export function AdminLinkButton({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="inline-flex items-center justify-center rounded-xl bg-slate-900 px-3.5 py-2 text-[10px] font-black uppercase tracking-wider text-white transition-all hover:bg-slate-800"
    >
      {children}
    </Link>
  );
}
