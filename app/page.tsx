"use client";

import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";


// ─── Main Page ───────────────────────────────────────────────────────────────

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar transparentOnTop />

      {/* ── HERO ─────────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-[#0c1827] pt-[72px] min-h-screen">
        {/* Hero background */}
        <div className="absolute inset-0 pointer-events-none">
          <Image
            src="/hero2.webp"
            alt="Belajar Jepang dengan Kaigolearn.com — E-Learning JLPT & 介護福祉士"
            fill
            className="object-cover object-right-top"
            priority
          />
          {/* Mobile: heavy overlay so text is fully readable */}
          <div className="absolute inset-0 bg-[#0c1827]/80 sm:hidden" />
          {/* Desktop: gradient from left */}
          <div className="absolute inset-0 hidden sm:block bg-gradient-to-r from-[#0c1827] from-[35%] via-[#0c1827]/75 via-[55%] to-transparent" />
          <div className="absolute bottom-0 inset-x-0 h-24 bg-gradient-to-t from-[#0c1827] to-transparent" />
        </div>

        {/* Content */}
        <div className="relative z-10 mx-auto flex max-w-7xl items-center px-5 sm:px-6 lg:px-8 min-h-[calc(100vh-72px)]">
          <div className="w-full max-w-lg xl:max-w-xl py-10 sm:py-16">
            {/* Badge */}
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#F97316]/60 bg-[#F97316]/10 px-3 py-1 text-[11px] font-bold text-[#FDBA74] sm:mb-6 sm:px-4 sm:py-1.5 sm:text-xs">
              <span className="h-1.5 w-1.5 rounded-full bg-[#F97316]" />
              E-Learning JLPT & 介護福祉士
            </div>

            {/* Heading */}
            <h1 className="mb-2 text-4xl font-black leading-tight text-white sm:mb-3 sm:text-5xl lg:text-6xl">
              Belajar JLPT &<br />
              <span className="text-[#F97316]">Kaigofukushi</span>
            </h1>

            {/* Subheading */}
            <p className="mb-2 text-base font-semibold text-white/80 sm:mb-3 sm:text-lg">
              Lebih Cepat, Lebih Mudah, Lebih Paham
            </p>

            {/* Japanese text */}
            <p className="mb-0.5 text-sm font-bold text-[#F97316] sm:text-base">
              短く・わかりやすく・合格へ！
            </p>
            <p className="mb-5 text-xs text-white/60 sm:mb-7 sm:text-sm">
              Singkat · Jelas · Lulus
            </p>

            {/* E-Learning info – hidden on smallest screens to save space */}
            <div className="hidden sm:block mb-5">
              <p className="mb-1 text-sm font-bold text-white">Sistem E-Learning Modern</p>
              <p className="max-w-sm text-sm leading-relaxed text-white/55">
                Belajar kapan saja dan di mana saja melalui HP, Tablet, Laptop, maupun Desktop.
              </p>
            </div>

            {/* Feature list */}
            <p className="mb-2 text-[11px] font-semibold text-white/70 sm:mb-3 sm:text-xs">
              Materi JLPT N5–N1 dan 介護福祉士国家試験 dengan:
            </p>
            <ul className="mb-7 space-y-2 sm:mb-9 sm:space-y-2.5">
              {[
                "Furigana Lengkap",
                "Penjelasan Bahasa Indonesia",
                "FlashCard Interaktif",
                "Tryout & Mock Test",
                "Progress Belajar Otomatis",
              ].map((item) => (
                <li key={item} className="flex items-center gap-2.5 text-xs font-semibold text-white/90 sm:text-sm">
                  <span className="flex h-4 w-4 flex-shrink-0 items-center justify-center rounded-full bg-[#F97316] sm:h-5 sm:w-5">
                    <svg className="h-2.5 w-2.5 text-white sm:h-3 sm:w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </span>
                  {item}
                </li>
              ))}
            </ul>

            {/* CTA Buttons */}
            <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
              <Link
                href="/kaigofukushi-tryout"
                className="flex items-center justify-center gap-2 rounded-full bg-[#F97316] px-7 py-3.5 text-sm font-black text-white shadow-[0_8px_24px_rgba(249,115,22,0.4)] transition-all hover:-translate-y-0.5 hover:bg-[#EA580C] active:scale-95 sm:inline-flex sm:w-auto"
              >
                Mulai Belajar
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                </svg>
              </Link>
              <Link
                href="/kaigofukushi-tryout"
                className="flex items-center justify-center rounded-full border-2 border-white/30 px-7 py-3 text-sm font-black text-white transition-all hover:border-white/60 hover:bg-white/10 active:scale-95 sm:inline-flex sm:w-auto"
              >
                Coba Gratis
              </Link>
            </div>

            {/* URL */}
            <div className="flex items-center gap-2 text-white/35 text-xs">
              <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
              </svg>
              kaigolearn.com
            </div>
          </div>
        </div>
      </section>

      {/* ── PROGRAMS ────────────────────────────────────────────────────── */}
      <section className="bg-white py-4 px-4 sm:py-10 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <Image
            src="/program.webp"
            alt="Program JLPT N5–N1, Rangkuman 介護福祉士, dan Program 過去問 & 模擬試験"
            width={1400}
            height={600}
            className="w-full h-auto rounded-xl sm:rounded-2xl"
            priority
          />
        </div>
      </section>

      {/* ── SISTEM BELAJAR SKS ───────────────────────────────────────────── */}
      <section className="bg-white py-4 px-4 sm:py-10 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <Image
            src="/sistem_belajar.webp"
            alt="Sistem Belajar SKS — 5 langkah menuju lulus"
            width={1400}
            height={600}
            className="w-full h-auto rounded-xl sm:rounded-2xl"
          />
        </div>
      </section>

      {/* ── FITUR UNGGULAN ──────────────────────────────────────────────── */}
      <section className="bg-white py-4 px-4 sm:py-10 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <Image
            src="/fitur_unggulan.webp"
            alt="Fitur Unggulan Kaigolearn.com"
            width={1400}
            height={600}
            className="w-full h-auto rounded-xl sm:rounded-2xl"
          />
        </div>
      </section>

      {/* ── KATEGORI + LEVEL JLPT + STATISTIK ──────────────────────────── */}
      <section className="bg-white py-4 px-4 sm:py-10 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <Image
            src="/kategori.webp"
            alt="Kategori Belajar, Level JLPT, dan Statistik Platform"
            width={1400}
            height={800}
            className="w-full h-auto rounded-xl sm:rounded-2xl"
          />
        </div>
      </section>

      <Footer />
      <WhatsAppButton />
    </div>
  );
}
