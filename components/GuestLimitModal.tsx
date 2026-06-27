"use client";

import { useEffect } from "react";
import Link from "next/link";

interface GuestLimitModalProps {
  isOpen: boolean;
  onClose?: () => void;
  featureName?: string;
}

export default function GuestLimitModal({ isOpen, onClose, featureName }: GuestLimitModalProps) {
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape" && onClose) onClose();
    };
    if (isOpen) document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm"
        onClick={onClose}
      />
      <div
        role="dialog"
        aria-modal="true"
        className="relative w-full max-w-sm bg-white rounded-3xl p-6 shadow-[0_24px_60px_rgba(0,0,0,0.12)] border border-orange-100/30 flex flex-col gap-5"
      >
        <div className="flex flex-col items-center gap-3 text-center">
          <div className="h-14 w-14 rounded-2xl bg-orange-50 flex items-center justify-center">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              className="h-7 w-7 text-[#F97316]"
            >
              <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
              <path d="M7 11V7a5 5 0 0 1 10 0v4" />
            </svg>
          </div>
          <div className="space-y-1.5">
            <h2 className="text-lg font-black text-slate-900">Akses Terbatas</h2>
            <p className="text-xs font-semibold text-slate-500 leading-relaxed max-w-[260px] mx-auto">
              {featureName
                ? `Anda sudah mencoba ${featureName}. `
                : "Anda sudah mencoba semua konten percobaan. "}
              Daftar untuk akses penuh, lalu hubungi admin untuk aktivasi.
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-2.5">
          <Link
            href="/register"
            className="w-full rounded-xl bg-[#F97316] py-3 text-xs font-black uppercase tracking-wider text-white text-center hover:bg-[#EA580C] active:scale-[0.98] transition-all"
          >
            Daftar Sekarang
          </Link>
          <Link
            href="/login"
            className="w-full rounded-xl border border-orange-100/60 py-3 text-xs font-black uppercase tracking-wider text-slate-700 text-center hover:bg-orange-50/40 active:scale-[0.98] transition-all"
          >
            Sudah punya akun? Masuk
          </Link>
        </div>

        {onClose && (
          <button
            onClick={onClose}
            className="absolute top-4 right-4 h-7 w-7 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center transition-all"
            aria-label="Tutup"
          >
            <svg className="h-3.5 w-3.5 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        )}
      </div>
    </div>
  );
}
