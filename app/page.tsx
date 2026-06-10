"use client";

import React, { useState } from "react";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

// Types for Course Tiers
interface Tier {
  name: string;
  badge?: string;
  originalPrice: string;
  discountPrice: string;
  features: string[];
  isPopular?: boolean;
}

// Course details structure for Modal
interface CourseDetails {
  name: string;
  duration: string;
  meetings: string;
  syllabus: string[];
  target: string;
}

export default function Home() {
  // States
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [selectedCourse, setSelectedCourse] = useState<CourseDetails | null>(null);

  // Level selector configuration
  const levels = [
    { code: "JLPT N3", name: "JLPT N3", enabled: true, icon: "/n3.png" },
  ];

  // Data for N3 Course Tiers (Vertical List)
  const n3Tiers: Tier[] = [
    {
      name: "Regular",
      originalPrice: "Rp350.000",
      discountPrice: "Rp129.000",
      features: [
        "GRATIS 1x Try Out JLPT",
        "Bank Soal N3",
      ],
    },
    {
      name: "Intensif",
      originalPrice: "Rp750.000",
      discountPrice: "Rp449.000!",
      features: [
        "GRATIS 2x Try Out JLPT",
        "Bank Soal N3",
        "Video Pembahasan Soal N3",
        "Video Tutorial Interview. Tokutei Ginou secara Eksklusif",
      ],
      isPopular: true,
    },
    {
      name: "Eksklusif",
      badge: "Special offer",
      originalPrice: "Rp1.300.000",
      discountPrice: "Rp999.000*",
      features: [
        "GRATIS 2x Try Out JLPT",
        "Bank Soal N3",
        "12 Sesi Kelas Zoom",
        "Video Pembahasan Soal N3",
        "Video Tutorial Interview. Tokutei Ginou secara Eksklusif",
      ],
    },
  ];

  // Syllabus details for modal
  const syllabusData: Record<string, CourseDetails> = {
    Regular: {
      name: "Regular Course - JLPT N3",
      duration: "3 Bulan Mandiri",
      meetings: "Belajar Mandiri (Self-paced)",
      target: "Lulus Ujian JLPT N3 secara mandiri dengan latihan soal yang melimpah.",
      syllabus: [
        "Modul 1: Pengenalan Karakter Kanji N3 Terpopuler",
        "Modul 2: Kosakata Penting Kehidupan Sehari-hari (300 Kata)",
        "Modul 3: Pola Kalimat & Tata Bahasa Menengah",
        "Modul 4: Teknik Membaca Cepat Dokkai",
        "Modul 5: Latihan Pendengaran Choukai dengan Audio Asli",
        "Simulasi Akhir: 1x Tryout JLPT Lengkap dengan Kunci Jawaban",
      ],
    },
    Intensif: {
      name: "Intensif Course - JLPT N3",
      duration: "6 Bulan Pembelajaran Komprehensif",
      meetings: "Video Pembahasan + Support Mentor",
      target: "Memahami struktur soal JLPT N3 secara mendalam dan siap menghadapi tes wawancara kerja (Tokutei Ginou).",
      syllabus: [
        "Modul 1: Kuasai 650 Kanji N3 Menengah & Cara Baca Khusus",
        "Modul 2: Kosakata Ekspansi & Idiom Jepang Umum (800 Kata)",
        "Modul 3: 110 Pola Tata Bahasa Menengah",
        "Modul 4: Kupas Tuntas Video Pembahasan Bank Soal",
        "Modul 5: Modul Wawancara Kerja Tokutei Ginou secara Eksklusif",
        "Simulasi Akhir: 2x Tryout JLPT Lengkap dengan Pembahasan Video",
      ],
    },
    Eksklusif: {
      name: "Eksklusif Course - JLPT N3",
      duration: "12 Bulan Akses + Bimbingan Langsung",
      meetings: "12 Sesi Kelas Live Zoom + Bimbingan Personal",
      target: "Garansi pemahaman tingkat tinggi, lulus JLPT N3 dengan nilai memuaskan, dan siap berkomunikasi lancar di dunia profesional Jepang.",
      syllabus: [
        "Modul 1: Pendalaman 650 Kanji & 1.200 Kosakata N3 (Interaktif)",
        "Modul 2: Bedah Pola Kalimat Kompleks & Konstruksi Paragraf",
        "Modul 3: 12 Sesi Live Zoom Bersama Native Speaker & Sensei Berpengalaman",
        "Modul 4: Latihan Listening Choukai Tingkat Lanjut",
        "Modul 5: Mentoring Personal Wawancara Kerja Tokutei Ginou (One-on-One)",
        "Simulasi Akhir: 2x Tryout JLPT Nasional, Ulasan Nilai, & Konsultasi Karier",
      ],
    },
  };

  // Helper to open details modal
  const openCourseDetails = (tierName: string) => {
    const details = syllabusData[tierName];
    if (details) {
      setSelectedCourse(details);
      setIsModalOpen(true);
    }
  };

  // Helper to create pre-filled WhatsApp link
  const getWhatsAppLink = (tierName: string, price: string) => {
    const message = `Halo imammgkacademy.com, saya ingin berkonsultasi mengenai pendaftaran Kelas ${tierName} JLPT N3 seharga ${price}. Mohon info selengkapnya. Terima kasih.`;
    return `https://wa.me/6285797733331?text=${encodeURIComponent(message)}`;
  };

  return (
    <div className="min-h-screen bg-[#FFFDFB] flex flex-col font-sans select-none text-[#1C1C1C] relative">

      {/* ==================== 1. HEADER (NAVBAR) ==================== */}
      <Navbar />

      {/* ==================== 2. IMAGE-ONLY HERO SECTION ==================== */}
      <section className="relative w-full min-h-[760px] bg-white overflow-hidden md:min-h-0" style={{ paddingTop: "72px" }}>
        <Image
          src="/hero.png"
          alt="Belajar Bahasa Jepang jadi lebih mudah bersama Imam MGK Academy"
          width={1672}
          height={941}
          priority
          className="absolute right-0 top-[10.5rem] h-auto w-[50rem] max-w-none select-none md:hidden"
          sizes="50rem"
        />
        <Image
          src="/hero.png"
          alt="Belajar Bahasa Jepang jadi lebih mudah bersama Imam MGK Academy"
          width={1672}
          height={941}
          priority
          className="hidden w-full h-auto select-none md:block"
          sizes="100vw"
        />
        <div
          className="absolute inset-0 md:hidden"
          style={{
            background:
              "linear-gradient(180deg, rgba(255,250,244,0.98) 0%, rgba(255,250,244,0.9) 42%, rgba(255,250,244,0.48) 100%), linear-gradient(90deg, rgba(255,250,244,0.99) 0%, rgba(255,250,244,0.88) 58%, rgba(255,250,244,0.34) 100%)",
          }}
        />
        <div className="absolute left-0 right-0 top-[72px] bottom-0 flex items-start pt-8 pointer-events-none sm:pt-12 md:items-center md:pt-0">
          <div className="w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
            <div className="max-w-[34rem] animate-slideUp lg:max-w-[43rem]">
              <span className="inline-flex w-fit items-center gap-2 rounded-md border border-[#F97316]/55 bg-white/72 px-3 py-2 text-[10px] font-black uppercase tracking-[0.08em] text-[#F97316] shadow-sm shadow-orange-200/20 backdrop-blur-md sm:px-4 sm:text-xs">
                <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.4} aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 7.5 12 3l9 4.5-9 4.5L3 7.5Z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M7 10v4.5c0 1.7 2.2 3 5 3s5-1.3 5-3V10" />
                </svg>
                Platform Ujian JLPT & Karier di Jepang
              </span>
              <h1 className="mt-7 text-[2.85rem] font-black uppercase leading-[0.98] tracking-tight text-[#1B2030] text-balance sm:text-6xl lg:text-[4.9rem]">
                Belajar{" "}
                <span className="block text-[#F97316]">Bahasa Jepang</span>{" "}
                <span className="block">Jadi Lebih Mudah!</span>
              </h1>
              <p className="mt-5 max-w-[28rem] text-[15px] font-bold leading-relaxed text-[#303748] text-balance sm:text-lg lg:text-xl">
                Platform terlengkap untuk persiapan JLPT, tryout, dan karier di Jepang. Belajar interaktif, modern, dan terpercaya untuk masa depanmu.
              </p>

              <div className="mt-8 grid max-w-[34rem] grid-cols-2 gap-x-4 gap-y-5 pointer-events-auto sm:mt-10 sm:grid-cols-4 sm:gap-x-0 lg:max-w-[41rem]">
                {[
                  {
                    title: "Materi Lengkap",
                    text: "Dari N5 hingga N1, tersusun sistematis.",
                    icon: (
                      <svg className="h-9 w-9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4 5.5c1.7-.8 3.5-.8 5.2 0 1 .5 1.8 1.3 2.8 1.3s1.8-.8 2.8-1.3c1.7-.8 3.5-.8 5.2 0V19c-1.7-.8-3.5-.8-5.2 0-1 .5-1.8 1.3-2.8 1.3S10.2 19.5 9.2 19c-1.7-.8-3.5-.8-5.2 0V5.5Z" />
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.8v13.5" />
                      </svg>
                    ),
                  },
                  {
                    title: "Tryout Akurat",
                    text: "Evaluasi rutin dengan sistem yang terpercaya.",
                    icon: (
                      <svg className="h-9 w-9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M8 4h8l1 3h2v13H5V7h2l1-3Z" />
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4M9 17h6" />
                      </svg>
                    ),
                  },
                  {
                    title: "Kelas Interaktif",
                    text: "Belajar langsung dengan pengajar via Zoom.",
                    icon: (
                      <svg className="h-9 w-9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4 7.5A2.5 2.5 0 0 1 6.5 5h8A2.5 2.5 0 0 1 17 7.5v9a2.5 2.5 0 0 1-2.5 2.5h-8A2.5 2.5 0 0 1 4 16.5v-9Z" />
                        <path strokeLinecap="round" strokeLinejoin="round" d="m17 10 4-2.5v9L17 14" />
                      </svg>
                    ),
                  },
                  {
                    title: "Akses Fleksibel",
                    text: "Belajar kapan saja sesuai kebutuhanmu.",
                    icon: (
                      <svg className="h-9 w-9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 3 20 6.5v5.7c0 4.2-3.2 7.3-8 8.8-4.8-1.5-8-4.6-8-8.8V6.5L12 3Z" />
                        <path strokeLinecap="round" strokeLinejoin="round" d="m8.8 12.2 2.1 2.1 4.6-5" />
                      </svg>
                    ),
                  },
                ].map((item, index) => (
                  <div
                    key={item.title}
                    className={`flex flex-col items-start text-left text-[#F97316] sm:items-center sm:text-center ${index > 0 ? "sm:border-l sm:border-orange-200/80" : ""}`}
                  >
                    <div className="mb-3">{item.icon}</div>
                    <h2 className="text-[11px] font-black uppercase tracking-tight text-[#1B2030] sm:text-xs">
                      {item.title}
                    </h2>
                    <p className="mt-1.5 max-w-[9.5rem] text-[10px] font-semibold leading-relaxed text-[#414A5C] sm:text-[11px]">
                      {item.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
        {/* Full-bleed illustrated learning backdrop */}
        <div className="hidden">
          <Image
            src="/images/hero/japanese-education-hero-bg.png"
            alt=""
            fill
            aria-hidden="true"
            className="object-cover object-center"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, rgba(8,17,31,0.70) 0%, rgba(8,17,31,0.58) 46%, rgba(8,17,31,0.36) 100%), linear-gradient(180deg, rgba(8,17,31,0.52) 0%, rgba(8,17,31,0.26) 46%, rgba(255,255,255,0.94) 100%)",
            }}
          />
          <div className="absolute inset-x-0 bottom-0 h-64 bg-gradient-to-b from-transparent via-white/70 to-white" />
        </div>

        {/* Giant Background Outline Text "JAPAN" (Point 6) */}
        <div
          className="hidden"
          style={{
            transform: 'translateY(-60px)'
          }}
        >
          <span
            className="text-[12rem] sm:text-[18rem] md:text-[24rem] font-black tracking-[0.15em] leading-none uppercase opacity-35"
            style={{
              WebkitTextStroke: '2px rgba(255, 255, 255, 0.10)',
              color: 'transparent',
            }}
          >
            JAPAN
          </span>
        </div>

        <div className="hidden">
          <span className="hero-study-token left-[9%] top-[34%] hidden md:block">あ</span>
          <span className="hero-study-token right-[12%] top-[52%] hidden md:block">漢</span>
          <span className="hero-study-token left-[21%] bottom-[22%] hidden md:block">N3</span>
          <span className="hero-study-token right-[30%] bottom-[18%] hidden md:block">合格</span>
        </div>

        {/* Brand Mascot Accent */}
        <div
          className="hidden"
          style={{ right: "max(2rem, calc((100vw - 72rem) / 2))" }}
        >
          <Image
            src="/images/mascot/imam-mgk-fox-mascot.png"
            alt="Maskot rubah Imam MGK Academy"
            width={440}
            height={440}
            className="object-contain drop-shadow-lg"
            style={{ height: "clamp(17rem, 24vw, 22rem)", width: "auto" }}
          />
        </div>

        {/* Center Content Area */}
        <div className="hidden">
          {/* Main Headline (Point 6) */}
          <h1 className="text-white font-black text-4xl sm:text-6xl md:text-7xl tracking-tight leading-tight uppercase mb-4 drop-shadow-md animate-fadeIn text-balance">
            Belajar Bahasa Jepang
          </h1>

          {/* Sub-headline / Marketing Value (Point 6) */}
          <h2 className="text-[#FBBF24] font-extrabold text-lg sm:text-2xl md:text-3xl tracking-wide uppercase mb-6 animate-slideUp text-balance">
            Untuk JLPT & Karier di Jepang
          </h2>

          {/* Description (Point 2) */}
          <p className="text-white/85 text-base sm:text-lg leading-relaxed max-w-2xl mb-10 select-text animate-slideUp text-balance font-medium">
            imammgkacademy.com adalah platform terpercaya persiapan ujian JLPT & JFT online terlengkap di Indonesia. Belajar interaktif, modern, dan didesain ramah pengguna untuk masa depan karier & studi Anda di Jepang.
          </p>

          {/* CTA Buttons (Point 3) */}
          <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto animate-slideUp">
            {/* Primary CTA */}
            <a
              href="#kursus"
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-[#F97316] to-[#F59E0B] text-white font-extrabold text-sm uppercase tracking-wider shadow-lg shadow-orange-500/25 hover:shadow-orange-500/40 hover:scale-105 active:scale-98 transition-all duration-300 flex items-center justify-center gap-2 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] focus-visible:ring-offset-2"
            >
              <span>Mulai Belajar</span>
              <svg
                className="w-4 h-4 transform group-hover:translate-x-1 transition-transform"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </a>

            {/* Secondary CTA */}
            <a
              href="#kursus"
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 hover:border-white/40 text-white font-extrabold text-sm uppercase tracking-wider backdrop-blur-md transition-all duration-300 flex items-center justify-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] focus-visible:ring-offset-2"
            >
              Lihat Kelas
            </a>
          </div>

          <div className="mt-8 md:hidden animate-slideUp pointer-events-none">
            <Image
              src="/images/mascot/imam-mgk-fox-mascot.png"
              alt="Maskot rubah Imam MGK Academy"
              width={240}
              height={240}
              className="object-contain drop-shadow-lg"
              style={{ height: "clamp(10rem, 45vw, 12rem)", width: "auto" }}
            />
          </div>
        </div>

        {/* Floating Stats Bar (Premium Unified Capsule Design) */}
        <div className="hidden">
          <div className="bg-white/80 backdrop-blur-xl border border-white/60 shadow-xl shadow-slate-200/25 rounded-2xl py-6 px-8 md:px-12 flex flex-col md:flex-row items-center justify-between gap-6 md:gap-4">

            {/* Stat 1 */}
            <div className="flex items-center gap-4 w-full md:w-auto justify-center md:justify-start">
              <div className="text-[#F97316]">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.907c.961 0 1.36 1.246.588 1.81l-3.97 2.883a1 1 0 00-.364 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.971-2.883a1 1 0 00-1.175 0l-3.97 2.883c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.364-1.118l-3.97-2.883c-.772-.57-.373-1.81.588-1.81h4.906a1 1 0 00.95-.69l1.519-4.674z" />
                </svg>
              </div>
              <div className="flex flex-col">
                <span className="text-xl md:text-2xl font-black text-[#1C1C1C] tracking-tight leading-none">98%</span>
                <span className="text-[10px] font-extrabold text-[#6B7280] uppercase tracking-wider mt-1.5">Kelulusan JLPT</span>
              </div>
            </div>

            {/* Divider 1 */}
            <div className="hidden md:block w-px h-8 bg-slate-200/80" />

            {/* Stat 2 */}
            <div className="flex items-center gap-4 w-full md:w-auto justify-center md:justify-start">
              <div className="text-[#F97316]">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
              <div className="flex flex-col">
                <span className="text-xl md:text-2xl font-black text-[#1C1C1C] tracking-tight leading-none">JLPT N5-N1</span>
                <span className="text-[10px] font-extrabold text-[#6B7280] uppercase tracking-wider mt-1.5">Materi Lengkap</span>
              </div>
            </div>

            {/* Divider 2 */}
            <div className="hidden md:block w-px h-8 bg-slate-200/80" />

            {/* Stat 3 */}
            <div className="flex items-center gap-4 w-full md:w-auto justify-center md:justify-start">
              <div className="text-[#F97316]">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
              </div>
              <div className="flex flex-col">
                <span className="text-xl md:text-2xl font-black text-[#1C1C1C] tracking-tight leading-none">Live Zoom Class</span>
                <span className="text-[10px] font-extrabold text-[#6B7280] uppercase tracking-wider mt-1.5">Kelas Interaktif</span>
              </div>
            </div>

            {/* Divider 3 */}
            <div className="hidden md:block w-px h-8 bg-slate-200/80" />

            {/* Stat 4 */}
            <div className="flex items-center gap-4 w-full md:w-auto justify-center md:justify-start">
              <div className="text-[#F97316]">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946" />
                </svg>
              </div>
              <div className="flex flex-col">
                <span className="text-xl md:text-2xl font-black text-[#1C1C1C] tracking-tight leading-none">Tryout Gratis</span>
                <span className="text-[10px] font-extrabold text-[#6B7280] uppercase tracking-wider mt-1.5">Evaluasi Rutin</span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ==================== 3. LEVEL SIDEBAR & VERTICAL CARD TIERS ==================== */}
      <section id="kursus" className="max-w-6xl w-full mx-auto px-4 sm:px-6 py-12 scroll-mt-20">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">

          {/* Left Sidebar Level Tabs Selector (Point 6) */}
          <div className="lg:col-span-1 flex flex-col gap-3">
            {levels.map((level) => (
              <div
                key={level.code}
                className="bg-white rounded-2xl border border-orange-100/10 shadow-[0_4px_20px_rgba(127,64,15,0.03)] overflow-hidden flex flex-col transition-all duration-300 hover:shadow-[0_8px_30px_rgba(127,64,15,0.06)]"
              >
                {/* Cohesive Header */}
                <div className="bg-gradient-to-r from-orange-50/70 to-amber-50/30 px-4 py-3 border-b border-orange-100/10 flex flex-col items-start gap-1">
                  <span className="text-[9px] font-black text-[#F97316] uppercase tracking-wider">
                    Level Belajar
                  </span>
                  <span className="text-lg font-black text-slate-800 tracking-tight">
                    {level.name}
                  </span>
                </div>

                {/* Premium Thumbnail Container */}
                <div className="p-4 bg-gradient-to-b from-slate-50/80 to-white flex flex-col items-center">
                  <div className="w-full rounded-xl overflow-hidden bg-gradient-to-tr from-orange-500/10 to-amber-500/5 p-2 flex items-center justify-center">
                    <img
                      src={level.icon}
                      alt="Active Level JLPT N3"
                      className="w-full h-auto object-contain rounded-lg"
                      width={200}
                      height={200}
                      loading="lazy"
                    />
                  </div>

                  {/* Subtle Indicator */}
                  <span className="mt-3.5 inline-flex items-center gap-1.5 px-2.5 py-1 bg-orange-100/50 text-[#F97316] rounded-full text-[9px] font-extrabold uppercase tracking-wide">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#F97316] animate-pulse" />
                    Kelas Aktif
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Right Column Stacked Course Tiers (Point 1 & 7) */}
          <div className="lg:col-span-3 flex flex-col gap-6">

            {/* Social Proof Bar (Point 8) */}
            <div className="bg-[#FAF8F5] border border-orange-100/10 rounded-2xl px-5 py-3.5 flex flex-wrap items-center justify-around gap-4 text-slate-500 font-extrabold text-[10px] uppercase tracking-wider shadow-[0_4px_20px_rgba(127,64,15,0.02)]">
              <span className="flex items-center gap-1.5">
                <span className="text-[#F97316] font-black">★ 4.9/5</span> Rating Ulasan
              </span>
              <span className="hidden sm:inline w-1 h-1 rounded-full bg-slate-300" />
              <span className="flex items-center gap-1.5">
                <span className="text-[#F97316] font-black">1.000+</span> Siswa Terdaftar
              </span>
              <span className="hidden sm:inline w-1 h-1 rounded-full bg-slate-300" />
              <span className="flex items-center gap-1.5">
                <span className="text-[#F97316] font-black">98%</span> Lulus JLPT N5-N1
              </span>
              <span className="hidden sm:inline w-1 h-1 rounded-full bg-slate-300" />
              <span className="flex items-center gap-1.5 text-center sm:text-left text-slate-600">
                Cocok untuk Kerja & Studi Magang Jepang
              </span>
            </div>

            {n3Tiers.map((tier) => {
              const isPopular = tier.isPopular;
              return (
                <div
                  key={tier.name}
                  className={`bg-white rounded-2xl overflow-hidden relative flex flex-col justify-between transition-all duration-300 hover:-translate-y-0.5 ${isPopular
                    ? "border border-[#F97316]/30 shadow-[0_12px_40px_rgba(249,115,22,0.08)] scale-[1.02] z-10"
                    : "shadow-[0_8px_30px_rgba(127,64,15,0.03)] hover:shadow-[0_12px_40px_rgba(127,64,15,0.06)]"
                    }`}
                >
                  {/* Card Main Info Panel */}
                  <div className="p-6 sm:p-8 flex flex-col gap-4 relative">

                    {/* Header Tag / Badges */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="px-2.5 py-1 bg-[#F9FAFB] border border-orange-100/10 rounded-lg text-[9px] font-extrabold text-[#6B7280] uppercase tracking-widest">
                          {tier.name} Course
                        </span>
                        {isPopular && (
                          <span className="px-3 py-1 bg-gradient-to-r from-orange-500 to-amber-500 text-white font-extrabold text-[9px] uppercase tracking-widest rounded-full shadow-sm">
                            Paling Populer
                          </span>
                        )}
                        {!isPopular && tier.badge && (
                          <span className="px-3 py-1 bg-red-500 text-white font-extrabold text-[9px] uppercase tracking-widest rounded-full shadow-sm animate-pulse">
                            Penawaran Khusus
                          </span>
                        )}
                      </div>

                      {/* Accent Dot for visual interest */}
                      <span className={`w-2.5 h-2.5 rounded-full ${isPopular ? 'bg-orange-500 animate-pulse' : 'bg-slate-300'}`} />
                    </div>

                    {/* Features List with customized icons (Point 5 & 7) */}
                    <ul className="space-y-3.5 text-xs font-semibold text-slate-600 max-w-[90%] mt-2">
                      {tier.features.map((feature, idx) => {
                        // Choose highly premium inline SVGs instead of bullet dots
                        let icon = (
                          <svg className="w-4 h-4 text-emerald-500 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                          </svg>
                        );
                        if (feature.includes("GRATIS") || feature.includes("Try Out")) {
                          icon = (
                            <svg className="w-4 h-4 text-amber-500 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                            </svg>
                          );
                        } else if (feature.includes("Video") || feature.includes("Tutorial")) {
                          icon = (
                            <svg className="w-4 h-4 text-orange-500 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                          );
                        } else if (feature.includes("Zoom") || feature.includes("Sesi")) {
                          icon = (
                            <svg className="w-4 h-4 text-blue-500 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                            </svg>
                          );
                        }
                        return (
                          <li key={idx} className="flex items-start gap-3">
                            {icon}
                            <span className="leading-relaxed">{feature}</span>
                          </li>
                        );
                      })}
                    </ul>
                  </div>

                  {/* Slim & Balanced Bottom Action Bar (Point 2, 3, 4 & 7) */}
                  <div className={`px-6 py-4 sm:px-8 sm:py-4.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-t ${isPopular
                    ? "bg-orange-50/20 border-orange-100/10"
                    : "bg-slate-50/50 border-slate-100/20"
                    }`}>

                    {/* Left Side: Pricing (Point 4) */}
                    <div className="flex flex-col">
                      <div className="flex items-baseline gap-2">
                        <span className="text-xs font-semibold text-slate-400 line-through tracking-wider">
                          {tier.originalPrice}
                        </span>
                        <span className="text-2xl sm:text-3xl font-black text-[#EA580C] tracking-tight">
                          {tier.discountPrice}
                        </span>
                      </div>
                      <span className="text-[10px] font-extrabold text-[#6B7280] uppercase tracking-widest mt-1">
                        Sekali Bayar • Akses Selamanya
                      </span>
                    </div>

                    {/* Right Side: CTA Action Buttons (Point 3) */}
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => openCourseDetails(tier.name)}
                        className="px-5 py-2.5 rounded-xl font-bold text-xs text-slate-600 bg-[#F9FAFB]/75 hover:bg-[#F3F4F6] hover:text-slate-800 shadow-sm transition-all duration-300 hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316]"
                      >
                        Rincian Kursus
                      </button>
                      <a
                        href={getWhatsAppLink(tier.name, tier.discountPrice)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-5 py-2.5 rounded-xl font-extrabold text-xs text-white bg-gradient-to-r from-[#F97316] to-[#F59E0B] shadow-md shadow-orange-500/10 hover:shadow-orange-500/25 transition-all duration-300 hover:scale-105 active:scale-95 flex items-center gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] focus-visible:ring-offset-2"
                      >
                        <span>Daftar Sekarang</span>
                        <svg className="w-3.5 h-3.5 shrink-0" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.458L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.37 9.864-9.799.002-2.63-1.023-5.101-2.885-6.963C16.588 2.019 14.12 1.002 11.99 1.002c-5.439 0-9.867 4.373-9.87 9.802-.001 1.955.513 3.864 1.49 5.567l-1.08 3.947 4.108-1.081z" />
                        </svg>
                      </a>
                    </div>

                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* ==================== 4. WHAT YOU CAN GET (RESOURCES) ==================== */}
      <section id="sumber-belajar" className="max-w-6xl w-full mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          {/* Left Side: Branded Blue Graphic Banner Container */}
          <div className="flex items-center justify-center">
            <div className="bg-white p-5 rounded-3xl shadow-[0_10px_35px_rgba(127,64,15,0.03)] flex items-center justify-center w-full h-full">
              <img
                src="/what.png"
                alt="Apa yang KAMU BISA DAPATKAN dari kursus kami?"
                className="w-full h-auto object-contain rounded-2xl"
                width={500}
                height={380}
                loading="lazy"
              />
            </div>
          </div>

          {/* Right Side: Resource Stack Grid */}
          <div className="flex flex-col gap-4 justify-center">
            {/* Card 1: YouTube */}
            <a
              href="https://www.youtube.com/@riki.bahasajepang"
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-white hover:bg-[#fffcf9] p-5 rounded-2xl shadow-[0_4px_20px_rgba(127,64,15,0.02)] hover:shadow-[0_8px_30px_rgba(127,64,15,0.05)] transition-all duration-300 flex items-center gap-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2"
            >
              <div className="w-11 h-11 rounded-xl bg-slate-50 text-slate-400 group-hover:bg-red-50 group-hover:text-red-500 flex items-center justify-center shrink-0 transition-all duration-300" aria-hidden="true">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M23.498 6.163a3.003 3.003 0 0 0-2.11-2.11C19.518 3.545 12 3.545 12 3.545s-7.518 0-9.388.508a3.003 3.003 0 0 0-2.11 2.11C0 8.033 0 12 0 12s0 3.967.502 5.837a3.003 3.003 0 0 0 2.11 2.11c1.87.508 9.388.508 9.388.508s7.518 0 9.388-.508a3.003 3.003 0 0 0 2.11-2.11C24 15.967 24 12 24 12s0-3.967-.502-5.837zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
              </div>
              <span className="font-bold text-slate-800 text-sm sm:text-base tracking-wide group-hover:text-red-600 transition-colors">
                Belajar gratis di YouTube
              </span>
            </a>

            {/* Card 2: TikTok */}
            <a
              href="https://www.tiktok.com/@riki_bahasajepang?is_from_webapp=1&sender_device=pc"
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-white hover:bg-[#fffcf9] p-5 rounded-2xl shadow-[0_4px_20px_rgba(127,64,15,0.02)] hover:shadow-[0_8px_30px_rgba(127,64,15,0.05)] transition-all duration-300 flex items-center gap-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 focus-visible:ring-offset-2"
            >
              <div className="w-11 h-11 rounded-xl bg-slate-50 text-slate-400 group-hover:bg-slate-900 group-hover:text-white flex items-center justify-center shrink-0 transition-all duration-300" aria-hidden="true">
                <svg className="w-[18px] h-[18px]" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.02 1.59 4.23.94 1.13 2.25 1.88 3.67 2.14v3.93c-1.46-.06-2.94-.53-4.14-1.42-.51-.38-.95-.84-1.32-1.37v7.54c-.04 2.12-.87 4.19-2.33 5.71-1.63 1.72-3.99 2.68-6.36 2.61-2.61-.06-5.11-1.32-6.59-3.48-1.55-2.23-1.89-5.17-.89-7.7 1.01-2.6 3.48-4.49 6.27-4.78.47-.04.94-.04 1.41 0v4.06c-.84-.11-1.72.07-2.42.57-.79.54-1.29 1.46-1.32 2.42-.03.96.44 1.91 1.21 2.47.78.58 1.8.72 2.68.39.91-.32 1.62-1.12 1.83-2.07.09-.39.11-.8.11-1.2V.02z" />
                </svg>
              </div>
              <span className="font-bold text-slate-800 text-sm sm:text-base tracking-wide group-hover:text-slate-950 transition-colors">
                Belajar seru dan mudah di TikTok
              </span>
            </a>

            {/* Card 3: Flashcard (Featured Highlight) */}
            <a
              href="https://rikijepang.com/flashcard/"
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-orange-50/40 hover:bg-orange-100/30 p-5 rounded-2xl shadow-[0_4px_20px_rgba(249,115,22,0.04)] hover:shadow-[0_8px_30px_rgba(249,115,22,0.08)] transition-all duration-300 flex items-center gap-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] focus-visible:ring-offset-2"
            >
              <div className="w-11 h-11 rounded-xl bg-orange-100/60 text-[#F97316] flex items-center justify-center shrink-0 shadow-xs" aria-hidden="true">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M8 7v12m0 0l-4-4m4 4l4-4m0 6V5m0 0L8 9m4-4l4 4" />
                </svg>
              </div>
              <span className="font-extrabold text-[#F97316] text-sm sm:text-base tracking-wide transition-colors">
                Flashcard gratis untuk Tokutei Ginou
              </span>
            </a>

            {/* Card 4: JLPT Tryout */}
            <a
              href="https://rikijepang.com/jlpt"
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-white hover:bg-[#fffcf9] p-5 rounded-2xl shadow-[0_4px_20px_rgba(127,64,15,0.02)] hover:shadow-[0_8px_30px_rgba(127,64,15,0.05)] transition-all duration-300 flex items-center gap-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
            >
              <div className="w-11 h-11 rounded-xl bg-slate-50 text-slate-400 group-hover:bg-blue-50 group-hover:text-blue-500 flex items-center justify-center shrink-0 transition-all duration-300" aria-hidden="true">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 00.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946" />
                </svg>
              </div>
              <span className="font-bold text-slate-800 text-sm sm:text-base tracking-wide group-hover:text-blue-600 transition-colors">
                JLPT Tryout
              </span>
            </a>
          </div>
        </div>
      </section>

      {/* ==================== 5. INTEGRATED CONTACT WIDGET ==================== */}
      <section className="max-w-6xl w-full mx-auto px-4 sm:px-6 py-12">
        <div className="bg-[#F97316] rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between shadow-xs relative overflow-hidden">
          {/* Background Wavy Elements */}
          <div className="absolute inset-0 bg-white/5 opacity-10 pointer-events-none">
            <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
              <path d="M0,50 Q25,70 50,50 T100,50 L100,100 L0,100 Z" fill="currentColor" />
            </svg>
          </div>

          {/* Left Text details */}
          <div className="flex flex-col text-white max-w-xl z-10 text-center md:text-left mb-6 md:mb-0">
            <h2 className="text-2xl sm:text-3xl font-black mb-2 tracking-wide text-balance">
              imammgkacademy.com
            </h2>
            <p className="text-[10px] sm:text-xs font-extrabold uppercase tracking-wider leading-relaxed opacity-95 text-balance">
              SISTEM PEMBELAJARAN UJIAN JLPT <br className="hidden sm:inline" />
              DAN KOMUNIKASI BAHASA JEPANG MULTI-PLATFORM NO. 1 DI INDONESIA
            </p>
          </div>

          {/* Right Contact details & Mascot */}
          <div className="flex flex-col sm:flex-row items-center gap-4.5 z-10 shrink-0">
            {/* Cartoon Mascot */}
            <Image
              src="/images/mascot/imam-mgk-fox-mascot.png"
              alt="imammgkacademy.com Mascot"
              className="object-contain select-none drop-shadow-sm"
              style={{ height: "5rem", width: "auto" }}
              width={120}
              height={120}
              loading="lazy"
            />
            {/* Phone Capsule */}
            <a
              href="https://wa.me/6285797733331?text=Halo%20imammgkacademy.com%2C%20saya%20tertarik%20mengenai%20info%20kursus%20persiapan%20ujian%20JLPT%2FJFT%20online."
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white px-5 py-3 rounded-lg flex items-center gap-3.5 shadow-sm hover:shadow-md transition-all active:scale-98 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] focus-visible:ring-offset-2"
            >
              {/* WhatsApp Green Icon */}
              <div className="w-5 h-5 text-[#25D366]" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.458L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.37 9.864-9.799.002-2.63-1.023-5.101-2.885-6.963C16.588 2.019 14.12 1.002 11.99 1.002c-5.439 0-9.867 4.373-9.87 9.802-.001 1.955.513 3.864 1.49 5.567l-1.08 3.947 4.108-1.081z" />
                </svg>
              </div>
              <span className="text-[#111827] font-black text-sm tracking-wide">
                0857.977.33331
              </span>
            </a>
          </div>
        </div>
      </section>

      {/* ==================== 6. FLOATING WHATSAPP BUTTON ==================== */}
      <WhatsAppButton />

      {/* ==================== 7. FOOTER ==================== */}
      <Footer />

      {/* ==================== 8. DETAILED COURSE MODAL ==================== */}
      {isModalOpen && selectedCourse && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop Blur Fade */}
          <div
            onClick={() => setIsModalOpen(false)}
            className="absolute inset-0 bg-[#111827]/60 backdrop-blur-sm transition-all duration-300 animate-fadeIn"
            aria-hidden="true"
            tabIndex={-1}
          />

          {/* Modal Container */}
          <div className="bg-white rounded-3xl w-full max-w-2xl max-h-[85vh] overflow-y-auto shadow-2xl relative z-10 animate-scaleUp">

            {/* Modal Header */}
            <div className="sticky top-0 bg-white/95 backdrop-blur-xs px-6 py-5 border-b border-orange-100/10 flex items-center justify-between">
              <h3 className="text-lg sm:text-xl font-black text-[#1C1C1C] flex items-center gap-2">
                <svg className="w-5 h-5 text-[#F97316]" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
                {selectedCourse.name}
              </h3>

              <button
                onClick={() => setIsModalOpen(false)}
                className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-slate-800 flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316]"
                aria-label="Close Modal"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 sm:p-8 space-y-6">

              {/* Target & Highlight Section */}
              <div className="p-4 bg-[#FAF8F5] rounded-2xl">
                <h4 className="text-xs font-black text-[#F97316] uppercase tracking-wider mb-1">
                  Target Kelulusan
                </h4>
                <p className="text-sm font-bold text-slate-700 leading-relaxed text-balance">
                  {selectedCourse.target}
                </p>
              </div>

              {/* Grid Information */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-2xl bg-white shadow-[0_4px_20px_rgba(127,64,15,0.02)] flex items-center gap-3 border border-orange-100/5">
                  <div className="w-10 h-10 rounded-lg bg-orange-50/50 flex items-center justify-center text-[#F97316]" aria-hidden="true">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <h5 className="text-[11px] font-extrabold text-[#6B7280] uppercase tracking-wider">Durasi Belajar</h5>
                    <p className="text-sm font-extrabold text-slate-700">{selectedCourse.duration}</p>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-white shadow-[0_4px_20px_rgba(127,64,15,0.02)] flex items-center gap-3 border border-orange-100/5">
                  <div className="w-10 h-10 rounded-lg bg-orange-50/50 flex items-center justify-center text-[#F97316]" aria-hidden="true">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <h5 className="text-[11px] font-extrabold text-[#6B7280] uppercase tracking-wider">Metode Kelas</h5>
                    <p className="text-sm font-extrabold text-slate-700">{selectedCourse.meetings}</p>
                  </div>
                </div>
              </div>

              {/* Syllabus Timeline */}
              <div>
                <h4 className="text-sm font-black text-slate-800 mb-4 flex items-center gap-2">
                  Kurikulum Pembelajaran
                </h4>
                <div className="relative border-l border-orange-100 pl-5 ml-2.5 space-y-6">
                  {selectedCourse.syllabus.map((item, idx) => (
                    <div key={idx} className="relative">
                      {/* Circle Dot Indicator */}
                      <span className="absolute -left-7.5 top-1.5 w-3 h-3 rounded-full bg-[#F97316] border-2 border-white ring-4 ring-orange-50/60 shadow-xs" aria-hidden="true" />
                      <p className="text-sm font-bold text-slate-700 leading-relaxed text-balance">
                        {item}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Modal Footer CTA */}
            <div className="p-6 bg-[#FAF8F5] border-t border-orange-100/10 flex items-center justify-end gap-3 rounded-b-3xl">
              <button
                onClick={() => setIsModalOpen(false)}
                className="px-5 py-2.5 rounded-xl font-bold text-sm text-[#6B7280] hover:text-slate-800 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316]"
              >
                Kembali
              </button>
              <a
                href={getWhatsAppLink(selectedCourse.name.split(" ")[0], "")}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-2.5 rounded-xl font-extrabold text-sm text-white bg-[#F97316] hover:bg-[#EA580C] shadow-xs active:scale-95 transition-all flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] focus-visible:ring-offset-2"
              >
                Hubungi Konsultan Sekarang
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Tailwind Animations & Global Style Tweaks */}
      <style jsx global>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes scaleUp {
          from { transform: scale(0.95); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }
        @keyframes slideUp {
          from { transform: translateY(20px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
        .animate-fadeIn {
          animation: fadeIn 0.4s ease-out forwards;
        }
        .animate-scaleUp {
          animation: scaleUp 0.3s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
        }
        .animate-slideUp {
          animation: slideUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .hero-study-token {
          position: absolute;
          color: rgba(255, 255, 255, 0.08);
          font-size: clamp(3.5rem, 8vw, 8rem);
          font-weight: 900;
          line-height: 1;
          letter-spacing: 0;
          text-shadow: 0 0 44px rgba(249, 115, 22, 0.18);
        }
      `}</style>

    </div>
  );
}
