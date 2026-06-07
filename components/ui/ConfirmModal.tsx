"use client";

import React, { useEffect, useState } from "react";

export type ConfirmModalVariant = "neutral" | "info" | "success" | "warning" | "danger";

export interface ConfirmModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: React.ReactNode;
  description: React.ReactNode;
  confirmText?: string;
  cancelText?: string;
  variant?: ConfirmModalVariant;
  isLoading?: boolean;
}

export default function ConfirmModal({
  isOpen,
  onClose,
  onConfirm,
  title,
  description,
  confirmText = "Konfirmasi",
  cancelText = "Batal",
  variant = "neutral",
  isLoading = false,
}: ConfirmModalProps) {
  const [shouldRender, setShouldRender] = useState(isOpen);

  useEffect(() => {
    if (isOpen) {
      setShouldRender(true);
      // Prevent body scrolling when modal is open
      document.body.style.overflow = "hidden";
    } else {
      // Allow scroll again
      document.body.style.overflow = "";
      
      // Delay unmounting to let close transition play (if implemented)
      const timer = setTimeout(() => {
        setShouldRender(false);
      }, 200);
      return () => clearTimeout(timer);
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  if (!shouldRender) return null;

  // Icons based on severity variant
  const icons: Record<ConfirmModalVariant, React.ReactNode> = {
    neutral: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 15.75l7.5-7.5M8.25 8.25h7.5v7.5" />
      </svg>
    ),
    info: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <circle cx="12" cy="12" r="10" />
        <path d="M12 16v-4M12 8h.01" strokeLinecap="round" strokeWidth={2} />
      </svg>
    ),
    success: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <circle cx="12" cy="12" r="10" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4" />
      </svg>
    ),
    warning: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
      </svg>
    ),
    danger: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
      </svg>
    ),
  };

  const colors: Record<ConfirmModalVariant, {
    iconBg: string;
    iconCol: string;
    confirmBtn: string;
    confirmHover: string;
    focusRing: string;
  }> = {
    neutral: {
      iconBg: "bg-orange-50",
      iconCol: "text-orange-600",
      confirmBtn: "bg-[#F97316]",
      confirmHover: "hover:bg-[#EA580C] hover:-translate-y-0.5",
      focusRing: "focus-visible:ring-orange-500",
    },
    info: {
      iconBg: "bg-sky-50",
      iconCol: "text-sky-600",
      confirmBtn: "bg-sky-600",
      confirmHover: "hover:bg-sky-700 hover:-translate-y-0.5",
      focusRing: "focus-visible:ring-sky-500",
    },
    success: {
      iconBg: "bg-emerald-50",
      iconCol: "text-emerald-600",
      confirmBtn: "bg-emerald-600",
      confirmHover: "hover:bg-emerald-700 hover:-translate-y-0.5",
      focusRing: "focus-visible:ring-emerald-500",
    },
    warning: {
      iconBg: "bg-amber-50",
      iconCol: "text-amber-600",
      confirmBtn: "bg-amber-600",
      confirmHover: "hover:bg-amber-700 hover:-translate-y-0.5",
      focusRing: "focus-visible:ring-amber-500",
    },
    danger: {
      iconBg: "bg-rose-50",
      iconCol: "text-rose-600",
      confirmBtn: "bg-rose-600",
      confirmHover: "hover:bg-rose-700 hover:-translate-y-0.5",
      focusRing: "focus-visible:ring-rose-500",
    },
  };

  const scheme = colors[variant];
  const transitionClass = isOpen ? "animate-modal-panel-in" : "opacity-0 scale-95 transition-all duration-200";
  const backdropTransitionClass = isOpen ? "animate-modal-backdrop-in" : "opacity-0 transition-all duration-200";

  return (
    <div className="fixed inset-0 z-[150] flex items-center justify-center p-4">
      {/* Backdrop overlay */}
      <button
        onClick={() => !isLoading && onClose()}
        disabled={isLoading}
        className={`absolute inset-0 bg-slate-950/60 backdrop-blur-sm cursor-default ${backdropTransitionClass}`}
        aria-hidden="true"
      />

      {/* Modal Dialog Box */}
      <div
        role="dialog"
        aria-modal="true"
        className={`relative w-full max-w-md overflow-hidden rounded-3xl bg-white p-6 sm:p-7 shadow-2xl flex flex-col outline-none ${transitionClass}`}
      >
        {/* Close "x" button */}
        {!isLoading && (
          <button
            onClick={onClose}
            className="absolute right-4.5 top-4.5 text-slate-400 hover:text-slate-600 hover:bg-slate-100 p-1.5 rounded-xl transition-all cursor-pointer"
            aria-label="Tutup dialog"
          >
            <svg className="h-4.5 w-4.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        )}

        {/* Modal Layout */}
        <div className="flex flex-col items-center text-center mt-2.5">
          {/* Accent Icon Wrapper */}
          <div className={`flex h-14 w-14 items-center justify-center rounded-2xl ${scheme.iconBg} ${scheme.iconCol} mb-4`}>
            {icons[variant]}
          </div>

          {/* Heading */}
          <h3 className="text-lg font-extrabold text-slate-900 tracking-tight leading-snug px-2">
            {title}
          </h3>

          {/* Body text */}
          <p className="mt-2.5 text-xs text-slate-500 font-semibold leading-relaxed px-1">
            {description}
          </p>
        </div>

        {/* Action Buttons Bar */}
        <div className="mt-6 flex gap-2.5">
          <button
            type="button"
            disabled={isLoading}
            onClick={onClose}
            className="flex-1 rounded-xl border border-slate-200 bg-white py-3 text-xs font-black uppercase tracking-wider text-slate-500 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer transition-all focus-visible:outline-none"
          >
            {cancelText}
          </button>
          
          <button
            type="button"
            disabled={isLoading}
            onClick={onConfirm}
            className={`flex-1 rounded-xl py-3 text-xs font-black uppercase tracking-wider text-white shadow-sm flex items-center justify-center gap-2 transition-all active:translate-y-0 disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer ${scheme.confirmBtn} ${scheme.confirmHover} ${scheme.focusRing} focus-visible:outline-none`}
          >
            {isLoading ? (
              <>
                {/* Minimalist Spinner */}
                <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                <span>Memproses...</span>
              </>
            ) : (
              <span>{confirmText}</span>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
