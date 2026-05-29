"use client";

import React from "react";

interface FooterProps {
  minimal?: boolean;
}

export default function Footer({ minimal = false }: FooterProps) {
  if (minimal) {
    return (
      <footer className="bg-slate-100/50 text-[#6B7280] py-6 border-t border-slate-200/30 text-center text-[10px] font-bold w-full mt-auto">
        <span>© 2026 imammgkacademy.com. Hak Cipta Dilindungi.</span>
      </footer>
    );
  }

  return (
    <footer className="bg-[#F9FAFB] text-[#6B7280] py-8 border-t border-slate-100/50 w-full mt-auto">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <span className="text-xs font-semibold text-center sm:text-left">
          © 2026 imammgkacademy.com. Hak Cipta Dilindungi.
        </span>
        <div className="flex items-center gap-6 text-xs font-semibold">
          <a
            href="#"
            className="hover:text-slate-800 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] rounded-md"
          >
            Kebijakan Privasi
          </a>
          <a
            href="#"
            className="hover:text-slate-800 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] rounded-md"
          >
            Syarat & Ketentuan
          </a>
        </div>
      </div>
    </footer>
  );
}
