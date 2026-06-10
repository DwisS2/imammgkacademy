"use client";

import React from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function ForgotPasswordPage() {
  const whatsappUrl = "https://wa.me/6285797733331?text=Halo%20Admin%20Imam%20MGK%20Academy%2C%20saya%20lupa%20kata%20sandi%20akun%20saya.%20Mohon%20bantuannya%20untuk%20melakukan%20reset%20kata%20sandi.";

  return (
    <div className="min-h-screen bg-[#fffaf5] flex flex-col font-sans select-none text-[#1C1C1C] relative">
      {/* Background Graphic */}
      <div className="absolute inset-0 bg-gradient-to-tr from-[#F97316]/5 to-amber-500/[0.02] pointer-events-none z-0" />

      {/* Header */}
      <Navbar />

      {/* Main recovery Area */}
      <main className="flex-grow flex items-center justify-center pt-24 pb-12 px-4 z-10">
        <div className="bg-white rounded-[32px] w-full max-w-md p-8 md:p-10 shadow-[0_15px_50px_-12px_rgba(127,64,15,0.06)] border border-orange-100/20 flex flex-col gap-6 relative overflow-hidden text-center">
          {/* Subtle Top Accent line */}
          <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-[#F97316] to-[#FBBF24]" />

          {/* Heading */}
          <div className="flex flex-col items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-orange-50/60 flex items-center justify-center text-[#F97316]">
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
            </div>
            <h1 className="text-xl font-black text-slate-800 tracking-tight">Lupa Kata Sandi?</h1>
            <p className="text-xs font-semibold text-slate-500 leading-relaxed">
              Demi keamanan data belajar Anda, pemulihan kata sandi dilakukan secara manual melalui konfirmasi langsung dengan Admin kami.
            </p>
          </div>

          <div className="h-px bg-orange-100/20 my-1" />

          {/* Action Button */}
          <div className="flex flex-col gap-4">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3.5 rounded-2xl bg-[#25D366] hover:bg-[#20ba5a] text-white font-extrabold text-xs uppercase tracking-widest shadow-lg shadow-emerald-500/15 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2 cursor-pointer"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" aria-hidden="true">
                <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.458L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.37 9.864-9.799.002-2.63-1.023-5.101-2.885-6.963C16.588 2.019 14.12 1.002 11.99 1.002c-5.439 0-9.867 4.373-9.87 9.802-.001 1.955.513 3.864 1.49 5.567l-1.08 3.947 4.108-1.081z" />
              </svg>
              <span>Hubungi Admin via WhatsApp</span>
            </a>

            <Link
              href="/login"
              className="w-full py-3.5 rounded-2xl border border-orange-100/30 bg-white hover:bg-slate-50/50 text-slate-600 font-extrabold text-xs uppercase tracking-widest transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] text-center flex items-center justify-center cursor-pointer"
            >
              Kembali ke Halaman Masuk
            </Link>
          </div>
        </div>
      </main>

      {/* Footer */}
      <Footer minimal />
    </div>
  );
}
