"use client";

import { useState } from "react";
import GuestLimitModal from "./GuestLimitModal";

interface GuestBlurOverlayProps {
  children: React.ReactNode;
  isLocked: boolean;
  featureName?: string;
}

export default function GuestBlurOverlay({ children, isLocked, featureName }: GuestBlurOverlayProps) {
  const [showModal, setShowModal] = useState(false);

  if (!isLocked) return <>{children}</>;

  return (
    <>
      <div
        className="relative cursor-pointer select-none"
        onClick={() => setShowModal(true)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => e.key === "Enter" && setShowModal(true)}
        aria-label="Konten terkunci — klik untuk membuka akses"
      >
        <div className="pointer-events-none blur-sm select-none">
          {children}
        </div>
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-white/40 rounded-inherit">
          <div className="h-9 w-9 rounded-full bg-white shadow-md flex items-center justify-center">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="h-4.5 w-4.5 text-[#F97316]"
            >
              <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
              <path d="M7 11V7a5 5 0 0 1 10 0v4" />
            </svg>
          </div>
          <span className="text-[10px] font-black uppercase tracking-widest text-slate-600 bg-white/80 px-2 py-1 rounded-full">
            Daftar untuk akses
          </span>
        </div>
      </div>
      <GuestLimitModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        featureName={featureName}
      />
    </>
  );
}
