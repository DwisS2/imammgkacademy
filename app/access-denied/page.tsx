"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function AccessDeniedPage() {
  const [isExpired] = useState(() => {
    if (typeof window === "undefined") return false;
    return new URLSearchParams(window.location.search).get("expired") === "true";
  });
  const [isAdminDenied] = useState(() => {
    if (typeof window === "undefined") return false;
    return new URLSearchParams(window.location.search).get("admin") === "true";
  });
  const router = useRouter();

  const badgeLabel = isAdminDenied ? "403 Access Denied" : isExpired ? "Akses Habis" : "Akses Dibatasi";
  const titleLead = isAdminDenied ? "Area admin" : isExpired ? "Masa aktif akses" : "Kelas ini";
  const titleAccent = isAdminDenied ? "butuh izin khusus." : isExpired ? "telah berakhir." : "belum diaktifkan.";
  const description = isAdminDenied
    ? "Akun Anda berhasil masuk, tetapi tidak memiliki role admin untuk membuka halaman ini. Gunakan akun admin atau hubungi administrator jika akses ini memang diperlukan."
    : isExpired
      ? "Akses Anda ke kelas premium ini sudah selesai. Silakan hubungi Administrator untuk melakukan perpanjangan masa aktif belajar Anda."
      : "Maaf, akun Anda saat ini tidak memiliki izin untuk membuka menu ini. Silakan hubungi Administrator untuk mendaftarkan akun Anda ke kelas ini.";

  return (
    <div className="min-h-screen bg-[#fffaf5] flex flex-col font-sans select-none text-[#1C1C1C] relative">
      {/* Soft gradient background glow */}
      <div className="absolute inset-0 bg-gradient-to-br from-orange-500/[0.03] via-transparent to-amber-500/[0.02] pointer-events-none z-0" />

      {/* Sticky Navbar */}
      <Navbar />

      {/* Main Content Area */}
      <main className="flex-grow flex items-center justify-center pt-28 pb-16 px-4 sm:px-6 lg:px-8 z-10">
        <div className="w-full max-w-4xl grid grid-cols-1 lg:grid-cols-[1fr_1.2fr] items-center gap-10 lg:gap-16">
          
          {/* Left Column: Fox Mascot Graphic (Clean, no boxes, no borders) */}
          <div className="flex justify-center items-center relative order-last lg:order-first">
            {/* Subtle decorative background circle */}
            <div className="absolute w-72 h-72 rounded-full bg-orange-100/30 blur-2xl pointer-events-none" />
            <div className="relative w-64 h-64 sm:w-80 sm:h-80 lg:w-[380px] lg:h-[380px] flex items-center justify-center">
              <img
                src="/images/mascot/kaigolearn-fox-mascot.webp"
                alt="Mascot Rubah"
                className="w-full h-auto object-contain max-h-[360px] drop-shadow-lg"
              />
            </div>
          </div>

          {/* Right Column: Information & Actions */}
          <div className="flex flex-col gap-6 text-center lg:text-left">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 rounded-full bg-orange-100/60 px-3 py-1.5 text-[10px] font-black uppercase tracking-[0.18em] text-[#F97316] w-fit">
                <span className="h-1.5 w-1.5 rounded-full bg-[#F97316]" />
                {badgeLabel}
              </div>
              <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight leading-none text-balance">
                Ups! {titleLead} <br className="hidden sm:inline" />
                <span className="text-[#F97316]">{titleAccent}</span>
              </h1>
            </div>

            <p className="text-sm sm:text-base font-bold text-slate-500 leading-relaxed text-balance">
              {description}
            </p>

            {/* Custom Info Row (No borders, relies on soft color block contrast) */}
            <div className="p-5 bg-white/70 backdrop-blur-md rounded-2xl shadow-sm space-y-1">
              <h4 className="text-[10px] font-black uppercase tracking-widest text-[#F97316]">
                {isAdminDenied ? "Apa yang bisa dilakukan:" : isExpired ? "Cara Memperpanjang Akses:" : "Cara Mengaktifkan:"}
              </h4>
              <p className="text-xs font-semibold text-slate-500 leading-relaxed">
                {isAdminDenied
                  ? "Kembali ke halaman sebelumnya, buka dashboard belajar, atau minta administrator memeriksa role akun Anda."
                  : isExpired
                    ? "Hubungi nomor layanan WhatsApp resmi di bawah untuk melakukan konfirmasi pembayaran dan perpanjangan masa aktif kuis."
                    : "Kirimkan email akun Anda ke pengajar atau hubungi nomor layanan WhatsApp resmi di bawah untuk aktivasi cepat."}
              </p>
            </div>

            {/* Call to Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 mt-2">
              <button
                type="button"
                onClick={() => {
                  if (isAdminDenied) router.back();
                  else window.open("https://wa.me/6285780123448", "_blank", "noopener,noreferrer");
                }}
                className="px-7 py-4 rounded-xl bg-[#F97316] hover:bg-[#EA580C] text-white font-extrabold text-xs uppercase tracking-widest shadow-lg shadow-orange-500/15 hover:scale-[1.02] active:scale-98 transition-all text-center flex items-center justify-center gap-2 group cursor-pointer"
              >
                <span>{isAdminDenied ? "Kembali" : "Hubungi Admin WhatsApp"}</span>
                <svg className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </button>
              <Link
                href="/"
                className="px-7 py-4 rounded-xl border border-slate-200/80 bg-white hover:bg-slate-50 text-slate-700 font-extrabold text-xs uppercase tracking-widest transition-all text-center flex items-center justify-center"
              >
                {isAdminDenied ? "Dashboard" : "Kembali ke Beranda"}
              </Link>
            </div>
          </div>

        </div>
      </main>

      {/* Footer */}
      <Footer minimal />
    </div>
  );
}
