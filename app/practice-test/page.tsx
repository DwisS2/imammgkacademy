"use client";

import React, { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { jlptQuestions, jlptSections } from "@/lib/jlpt/questions";

interface LeaderboardEntry {
  rank: number;
  name: string;
  score: number;
  exercises: number;
  accuracy: string;
}

export default function PracticeTestPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userEmail, setUserEmail] = useState("");

  // Modals & Selectors
  const [activeLeaderboardLevel, setActiveLeaderboardLevel] = useState("N5");
  const [activeHistoryFilter, setActiveHistoryFilter] = useState("Semua");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLevelDropdownOpen, setIsLevelDropdownOpen] = useState(false);
  const [isLeaderboardDropdownOpen, setIsLeaderboardDropdownOpen] = useState(false);
  const [isHistoryDropdownOpen, setIsHistoryDropdownOpen] = useState(false);

  // Modal preparation state
  const [prepLevel, setPrepLevel] = useState("Pilih Level");
  const [prepType, setPrepType] = useState("Latihan baru");
  const [prepSections, setPrepSections] = useState<string[]>([]);

  // Local history state
  const [history, setHistory] = useState<any[]>([]);

  // Authenticate and load history
  useEffect(() => {
    if (status === "loading") return;

    const isLoggedIn = localStorage.getItem("isLoggedIn");
    if (isLoggedIn !== "true" || !session) {
      router.push("/login");
      return;
    }

    const role = (session.user as any)?.role;
    const allowedMenus = (session.user as any)?.allowedMenus || [];

    if (role !== "admin" && !allowedMenus.includes("practice-test")) {
      router.push("/access-denied");
      return;
    }

    setIsAuthenticated(true);
    setUserEmail(localStorage.getItem("userEmail") || "user@domain.com");

    // Load quiz history from localStorage
    const savedHistory = localStorage.getItem("quizHistory");
    if (savedHistory) {
      setHistory(JSON.parse(savedHistory));
    }
  }, [router, session, status]);

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center font-sans">
        <div className="flex flex-col items-center gap-3">
          <svg className="animate-spin h-8 w-8 text-[#F97316]" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
          </svg>
          <span className="text-xs font-bold text-slate-500">Memeriksa autentikasi...</span>
        </div>
      </div>
    );
  }

  // Handle Logout
  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("userEmail");
    router.push("/login");
  };

  // Mock Leaderboard Data
  const leaderboards: Record<string, LeaderboardEntry[]> = {
    N5: [
      { rank: 1, name: "YooKay", score: 26, exercises: 2, accuracy: "65%" },
      { rank: 2, name: "Kris Adiwinata", score: 15, exercises: 3, accuracy: "25%" },
      { rank: 3, name: "Thanh Huyen Tran", score: 13, exercises: 3, accuracy: "22%" },
      { rank: 4, name: "Nurjanah", score: 13, exercises: 1, accuracy: "65%" },
      { rank: 5, name: "DaoPham", score: 8, exercises: 1, accuracy: "40%" },
    ],
    N4: [
      { rank: 1, name: "Budi Santoso", score: 45, exercises: 2, accuracy: "90%" },
      { rank: 2, name: "Ahmad Fauzi", score: 38, exercises: 2, accuracy: "75%" },
      { rank: 3, name: "Siti Rahma", score: 30, exercises: 3, accuracy: "60%" },
      { rank: 4, name: "Mega Utami", score: 25, exercises: 1, accuracy: "80%" },
      { rank: 5, name: "Deni Prasetyo", score: 18, exercises: 2, accuracy: "45%" },
    ],
    N3: [
      { rank: 1, name: "Riki Sensei", score: 120, exercises: 6, accuracy: "98%" },
      { rank: 2, name: "Dewi Ayu", score: 88, exercises: 4, accuracy: "85%" },
      { rank: 3, name: "Kenji Sato", score: 72, exercises: 3, accuracy: "90%" },
      { rank: 4, name: "Eko Pratama", score: 55, exercises: 3, accuracy: "70%" },
      { rank: 5, name: "Agus Salim", score: 42, exercises: 2, accuracy: "75%" },
    ],
    N2: [
      { rank: 1, name: "Andi Wijaya", score: 95, exercises: 4, accuracy: "92%" },
      { rank: 2, name: "Yuki Tanaka", score: 82, exercises: 3, accuracy: "88%" },
      { rank: 3, name: "Hendra Gunawan", score: 60, exercises: 2, accuracy: "80%" },
    ],
    N1: [
      { rank: 1, name: "Rian Hidayat", score: 110, exercises: 5, accuracy: "95%" },
      { rank: 2, name: "Minami San", score: 95, exercises: 3, accuracy: "90%" },
    ]
  };

  // Sections configuration based on imported LearnToWork JLPT bank.
  const sectionsList = prepLevel === "Pilih Level"
    ? jlptSections
    : jlptSections.filter((section) =>
      jlptQuestions.some((question) => question.level === prepLevel && question.section === section.id)
    );

  // Toggle sections checkbox selection
  const handleToggleSection = (section: string) => {
    if (section === "Semua bagian ujian") {
      if (prepSections.length === sectionsList.length) {
        setPrepSections([]);
      } else {
        setPrepSections(sectionsList.map(s => s.id));
      }
    } else {
      if (prepSections.includes(section)) {
        setPrepSections(prepSections.filter(s => s !== section));
      } else {
        setPrepSections([...prepSections, section]);
      }
    }
  };

  // Start Practice
  const handleStartPractice = () => {
    if (prepLevel === "Pilih Level" || prepSections.length === 0) return;

    // Save configuration variables to localStorage to load on the quiz page
    localStorage.setItem("quizLevel", prepLevel);
    localStorage.setItem("quizSections", JSON.stringify(prepSections));
    localStorage.setItem("quizType", prepType);

    setIsModalOpen(false);
    router.push("/practice-test/quiz");
  };

  // Filtered History
  const filteredHistory = activeHistoryFilter === "Semua"
    ? history
    : history.filter(h => h.level === activeHistoryFilter);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans select-none text-[#1C1C1C] relative">
      {/* Background overlay */}
      <div className="absolute inset-0 bg-gradient-to-tr from-[#F97316]/5 to-amber-500/5 pointer-events-none z-0" />

      {/* ==================== 1. STICKY NAVBAR ==================== */}
      <Navbar />

      {/* ==================== 2. MAIN CONTENT ==================== */}
      <main className="flex-grow pt-24 pb-16 z-10 max-w-5xl mx-auto px-4 sm:px-6 w-full flex flex-col gap-12">

        {/* Banner Hero / CTA Section */}
        <section className="bg-gradient-to-br from-[#F97316]/8 to-[#FBBF24]/3 rounded-3xl p-6 sm:p-10 border border-orange-500/10 flex flex-col lg:flex-row items-center justify-between gap-10 relative overflow-hidden shadow-xs">
          <div className="flex flex-col gap-6 max-w-xl text-center lg:text-left items-center lg:items-start z-10 flex-grow">
            <h1 className="text-2xl sm:text-4.5xl font-black text-slate-800 tracking-tight leading-tight text-balance">
              Belajar bahasa Jepang tapi malas latihan soal? <span className="text-[#F97316]">Lulus dengan keyakinan!</span>
            </h1>
            <p className="text-xs sm:text-sm font-semibold text-slate-500 leading-relaxed text-balance">
              Latih semua soal dari ujian nyata - Acak - Tantangan - Percepatan.
            </p>

            <button
              onClick={() => {
                setPrepLevel("Pilih Level");
                setPrepSections([]);
                setIsModalOpen(true);
              }}
              className="px-7 py-4 rounded-xl bg-gradient-to-r from-[#F97316] to-amber-500 hover:from-[#EA580C] hover:to-orange-500 text-white font-extrabold text-xs uppercase tracking-widest shadow-md shadow-orange-500/20 hover:scale-105 active:scale-98 transition-all flex items-center justify-center gap-2.5 group cursor-pointer"
            >
              <span>Mulai Latihan Sekarang</span>
              <svg className="w-4 h-4 transform group-hover:translate-x-1.5 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </button>

            {/* Vertical Timeline Tracker */}
            <div className="flex flex-col gap-3 w-full mt-2 text-left select-none">
              {/* 1. Main orange/yellow container with custom bullet points hanging */}
              <div className="relative p-5 bg-gradient-to-r from-amber-500 to-[#F97316] text-white rounded-2xl shadow-sm border-l-4 border-amber-300 flex items-center gap-3">
                <span className="w-2.5 h-2.5 rounded-full bg-white absolute -left-[5px] top-1/2 -translate-y-1/2 border border-[#F97316]" />
                <p className="text-xs sm:text-sm font-black leading-relaxed">
                  Lebih dari 10.000 soal dengan lebih dari 1 juta pertanyaan yang telah dikurasi
                </p>
              </div>

              {/* Connecting Vertical line container */}
              <div className="flex flex-col relative pl-6 mt-1.5 gap-3.5">
                {/* Vertical dotted/solid line */}
                <div className="absolute left-[9px] top-0 bottom-6 w-0.5 bg-gradient-to-b from-[#F97316] to-orange-100" />

                {/* Item 1 */}
                <div className="flex items-center gap-3 relative">
                  <span className="w-3.5 h-3.5 rounded-full bg-white border-2 border-[#F97316] absolute -left-[23px] flex items-center justify-center shadow-xs">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#F97316]" />
                  </span>
                  <div className="px-5 py-3 rounded-xl bg-white border border-slate-100/80 text-[11px] sm:text-xs font-black text-slate-700 shadow-xs flex-grow leading-relaxed">
                    Pertanyaan acak - tidak berulang
                  </div>
                </div>

                {/* Item 2 */}
                <div className="flex items-center gap-3 relative">
                  <span className="w-3.5 h-3.5 rounded-full bg-white border-2 border-[#F97316] absolute -left-[23px] flex items-center justify-center shadow-xs">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#F97316]" />
                  </span>
                  <div className="px-5 py-3 rounded-xl bg-white border border-slate-100/80 text-[11px] sm:text-xs font-black text-slate-700 shadow-xs flex-grow leading-relaxed">
                    Untuk semua level N5 - N1
                  </div>
                </div>

                {/* Item 3 */}
                <div className="flex items-center gap-3 relative">
                  <span className="w-3.5 h-3.5 rounded-full bg-white border-2 border-[#F97316] absolute -left-[23px] flex items-center justify-center shadow-xs">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#F97316]" />
                  </span>
                  <div className="px-5 py-3 rounded-xl bg-white border border-slate-100/80 text-[11px] sm:text-xs font-black text-slate-700 shadow-xs flex-grow leading-relaxed">
                    Lihat nilai, riwayat ujian, dan kemajuan Anda
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Mascot Cheer Image */}
          <div className="relative shrink-0 w-64 h-64 sm:w-80 sm:h-80 lg:w-[360px] lg:h-[360px] flex items-center justify-center z-10 animate-slideUp">
            <img
              src="/mascot_cheerleader.png"
              alt="Mascot Cheerleader"
              className="w-full h-auto object-contain max-h-[340px] mix-blend-multiply"
            />
            {/* Cute bouncing stars to mimic the original screenshot */}
            <div className="absolute top-1/4 right-8 w-6 h-6 text-amber-400 animate-bounce">
              <svg fill="currentColor" viewBox="0 0 20 20" className="w-6 h-6 drop-shadow-xs">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            </div>
          </div>

          {/* Background blurred glow elements */}
          <div className="absolute top-0 right-0 w-48 h-48 bg-orange-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />
        </section>

        {/* Sleek, Premium Minimalist Feature Stats Row (No generic card templates / borders) */}
        <section className="py-4 px-6 sm:px-10 bg-white/40 border border-slate-100/40 backdrop-blur-md rounded-2xl flex flex-col md:flex-row items-stretch justify-between gap-6 md:gap-12 relative overflow-hidden">
          <div className="flex items-start gap-4 flex-1">
            <svg className="w-5 h-5 text-[#F97316] shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
            </svg>
            <div className="flex flex-col gap-0.5">
              <h4 className="text-[11px] font-black text-slate-800 uppercase tracking-widest">Pertanyaan Acak</h4>
              <p className="text-[11px] font-bold text-slate-400 leading-relaxed">Soal diacak secara otomatis dan tidak berulang</p>
            </div>
          </div>

          <div className="hidden md:block w-px bg-slate-200/50 self-stretch" />

          <div className="flex items-start gap-4 flex-1">
            <svg className="w-5 h-5 text-[#F97316] shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 002 2h2a2 2 0 002-2z" />
            </svg>
            <div className="flex flex-col gap-0.5">
              <h4 className="text-[11px] font-black text-slate-800 uppercase tracking-widest">Semua Level Ujian</h4>
              <p className="text-[11px] font-bold text-slate-400 leading-relaxed">Materi ujian lengkap untuk level JLPT N5 - N1</p>
            </div>
          </div>

          <div className="hidden md:block w-px bg-slate-200/50 self-stretch" />

          <div className="flex items-start gap-4 flex-1">
            <svg className="w-5 h-5 text-[#F97316] shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946" />
            </svg>
            <div className="flex flex-col gap-0.5">
              <h4 className="text-[11px] font-black text-slate-800 uppercase tracking-widest">Hasil Terpantau</h4>
              <p className="text-[11px] font-bold text-slate-400 leading-relaxed">Evaluasi instan, riwayat lengkap & akurasi nilai</p>
            </div>
          </div>
        </section>

        {/* ==================== SELECT JLPT LEVEL GRID ==================== */}
        <section className="flex flex-col gap-6">
          <div className="border-b border-slate-100 pb-3">
            <h3 className="text-base font-black text-slate-800 tracking-tight flex items-center gap-2">
              <svg className="w-4.5 h-4.5 text-[#F97316]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
              Pilih Level JLPT Anda
            </h3>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-5">
            {[
              { lvl: "JLPT N5", label: "N5", desc: "Tingkat Dasar", activeColor: "hover:border-emerald-500/40 hover:bg-emerald-50/10 text-emerald-600", dot: "bg-emerald-500" },
              { lvl: "JLPT N4", label: "N4", desc: "Tingkat Pemula", activeColor: "hover:border-blue-500/40 hover:bg-blue-50/10 text-blue-600", dot: "bg-blue-500" },
              { lvl: "JLPT N3", label: "N3", desc: "Tingkat Menengah", activeColor: "hover:border-orange-500/40 hover:bg-orange-50/10 text-[#F97316]", dot: "bg-orange-500" },
              { lvl: "JLPT N2", label: "N2", desc: "Menengah Atas", activeColor: "hover:border-rose-500/40 hover:bg-rose-50/10 text-rose-600", dot: "bg-rose-500" },
              { lvl: "JLPT N1", label: "N1", desc: "Tingkat Mahir", activeColor: "hover:border-purple-500/40 hover:bg-purple-50/10 text-purple-600", dot: "bg-purple-500" },
            ].map((item) => (
              <button
                key={item.lvl}
                onClick={() => {
                  const availableSections = jlptSections.filter((section) =>
                    jlptQuestions.some((question) => question.level === item.lvl && question.section === section.id)
                  );
                  setPrepLevel(item.lvl);
                  setPrepSections(availableSections.map(s => s.id));
                  setIsModalOpen(true);
                }}
                className={`group relative p-6 bg-white border border-slate-100 rounded-2xl text-center flex flex-col items-center justify-between gap-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-xs active:scale-98 cursor-pointer ${item.activeColor}`}
              >
                {/* Minimalist Top Indicator Dot */}
                <div className="absolute top-3.5 right-3.5 flex items-center gap-1.5">
                  <span className={`w-1.5 h-1.5 rounded-full ${item.dot}`} />
                </div>

                <div className="flex flex-col items-center gap-1 mt-2">
                  {/* Giant, Elegant Typographic Level Header */}
                  <span className="text-3xl font-black tracking-tight select-none">
                    {item.label}
                  </span>
                  <span className="text-[10px] font-bold text-slate-800 uppercase tracking-wider">
                    {item.lvl}
                  </span>
                  <span className="text-[9px] font-medium text-slate-400 mt-0.5">
                    {item.desc}
                  </span>
                </div>

                {/* Subtly animated simple text link */}
                <span className="text-[9px] font-black uppercase tracking-widest mt-1 text-slate-400 group-hover:text-inherit transition-colors">
                  Mulai Ujian →
                </span>
              </button>
            ))}
          </div>
        </section>

        {/* Leaderboard ("Peringkat Skor Total") */}
        <section className="flex flex-col gap-5">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3 relative">
            <h3 className="text-lg font-black text-slate-800 tracking-tight flex items-center gap-2">
              <svg className="w-5 h-5 text-amber-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5a2 2 0 10-2 2h2zm0 0h4m-4 0H8m4 0v6M5 10l3 9m11-9l-3 9" />
              </svg>
              Peringkat Skor Total
            </h3>

            {/* Level Dropdown */}
            <div className="relative">
              <button
                onClick={() => setIsLeaderboardDropdownOpen(!isLeaderboardDropdownOpen)}
                className="px-3.5 py-1.5 rounded-lg border border-slate-200/80 bg-white hover:bg-slate-50 text-xs font-extrabold text-slate-700 flex items-center gap-1.5 cursor-pointer shadow-xs transition-colors"
              >
                <span>{activeLeaderboardLevel}</span>
                <svg className="w-3.5 h-3.5 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {isLeaderboardDropdownOpen && (
                <div className="absolute right-0 top-[105%] w-24 bg-white border border-slate-100 rounded-xl shadow-lg z-20 py-1 font-bold text-xs">
                  {Object.keys(leaderboards).map((lvl) => (
                    <button
                      key={lvl}
                      onClick={() => { setActiveLeaderboardLevel(lvl); setIsLeaderboardDropdownOpen(false); }}
                      className="w-full px-3 py-1.5 text-left hover:bg-slate-50 transition-colors cursor-pointer"
                    >
                      {lvl}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Table */}
          <div className="bg-white/40 border border-slate-100/40 backdrop-blur-md rounded-2xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left text-xs font-bold text-slate-700">
                <thead>
                  <tr className="bg-slate-50/40 text-slate-400 uppercase tracking-widest text-[9px] border-b border-slate-100/50">
                    <th className="px-6 py-3.5 font-black">Peringkat</th>
                    <th className="px-6 py-3.5 font-black">Nama</th>
                    <th className="px-6 py-3.5 font-black">Skor Total</th>
                    <th className="px-6 py-3.5 font-black">Jumlah Latihan</th>
                    <th className="px-6 py-3.5 font-black">Akurasi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100/30">
                  {leaderboards[activeLeaderboardLevel].map((entry) => {
                    // Rank badge style
                    let rankBg = "bg-slate-100 text-slate-600";
                    if (entry.rank === 1) rankBg = "bg-amber-100 text-amber-600";
                    else if (entry.rank === 2) rankBg = "bg-slate-200 text-slate-700";
                    else if (entry.rank === 3) rankBg = "bg-orange-100 text-orange-600";

                    return (
                      <tr key={entry.rank} className="hover:bg-white/40 transition-colors">
                        <td className="px-6 py-4.5">
                          <span className={`w-6 h-6 rounded-full flex items-center justify-center font-black ${rankBg}`}>
                            {entry.rank}
                          </span>
                        </td>
                        <td className="px-6 py-4.5 font-black text-slate-800">{entry.name}</td>
                        <td className="px-6 py-4.5">{entry.score}</td>
                        <td className="px-6 py-4.5">{entry.exercises}</td>
                        <td className="px-6 py-4.5 text-[#F97316] font-extrabold">{entry.accuracy}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Riwayat Latihan (History List) */}
        <section className="flex flex-col gap-5">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3 relative">
            <h3 className="text-lg font-black text-slate-800 tracking-tight flex items-center gap-2">
              <svg className="w-5 h-5 text-[#F97316]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Riwayat Latihan
            </h3>

            {/* Filter Dropdown */}
            <div className="relative">
              <button
                onClick={() => setIsHistoryDropdownOpen(!isHistoryDropdownOpen)}
                className="px-3.5 py-1.5 rounded-lg border border-slate-200/80 bg-white hover:bg-slate-50 text-xs font-extrabold text-slate-700 flex items-center gap-1.5 cursor-pointer shadow-xs transition-colors"
              >
                <span>{activeHistoryFilter}</span>
                <svg className="w-3.5 h-3.5 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {isHistoryDropdownOpen && (
                <div className="absolute right-0 top-[105%] w-24 bg-white border border-slate-100 rounded-xl shadow-lg z-20 py-1 font-bold text-xs">
                  {["Semua", "JLPT N5", "JLPT N4", "JLPT N3", "JLPT N2", "JLPT N1"].map((lvl) => (
                    <button
                      key={lvl}
                      onClick={() => { setActiveHistoryFilter(lvl); setIsHistoryDropdownOpen(false); }}
                      className="w-full px-3 py-1.5 text-left hover:bg-slate-50 transition-colors cursor-pointer"
                    >
                      {lvl}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* History Empty State or Content */}
          {filteredHistory.length === 0 ? (
            <div className="bg-white/40 border border-slate-100/40 backdrop-blur-md rounded-2xl p-12 flex flex-col items-center justify-center text-center gap-4">
              <div className="w-16 h-16 rounded-full bg-slate-50/50 border border-slate-100/30 flex items-center justify-center text-slate-400">
                <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 19v-8.93a2 2 0 01.89-1.664l8-5.333a2 2 0 012.22 0l8 5.333A2 2 0 0121 10.07V19M3 19a2 2 0 002 2h14a2 2 0 002-2M3 19l6.75-4.5M21 19l-6.75-4.5M3 10l6.75 4.5M21 10l-6.75 4.5m0 0l-2.25-1.5a2 2 0 00-2.22 0l-2.25 1.5" />
                </svg>
              </div>
              <h5 className="text-xs font-black text-slate-700 uppercase tracking-widest">Belum ada data tersedia</h5>
              <p className="text-[11px] text-slate-400 max-w-xs font-semibold leading-relaxed">
                Anda belum melakukan latihan kuis. Selesaikan simulasi ujian Anda untuk melihat riwayat performa di sini.
              </p>
            </div>
          ) : (
            <div className="flex flex-col gap-3.5">
              {filteredHistory.map((item, index) => (
                <div key={index} className="bg-white/40 border border-slate-100/40 backdrop-blur-md rounded-2xl p-5 flex items-center justify-between gap-4 transition-all hover:bg-white/60 hover:-translate-y-0.5">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-[#F97316]/10 text-[#F97316] flex items-center justify-center shrink-0 border border-orange-100/50">
                      <span className="font-extrabold text-sm uppercase">{item.level.split(" ")[1] || item.level}</span>
                    </div>
                    <div>
                      <h4 className="text-sm font-black text-slate-800">
                        {item.level} - {item.sections.join(", ")}
                      </h4>
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mt-1">
                        Selesai pada: {item.date} • Tipe: {item.type}
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-1.5">
                    <span className="text-lg font-black text-[#F97316]">{item.score}%</span>
                    <span className="px-2 py-0.5 rounded-md text-[9px] font-extrabold uppercase bg-emerald-50 text-emerald-600">Lulus</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>

      {/* ==================== 3. DETAILED LEVEL SELECTION MODAL ==================== */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop Blur */}
          <div
            onClick={() => setIsModalOpen(false)}
            className="absolute inset-0 bg-[#111827]/60 backdrop-blur-xs transition-all duration-300 animate-fadeIn"
          />

          {/* Modal Container */}
          <div className="bg-white rounded-3xl w-full max-w-lg p-6 sm:p-8 shadow-2xl relative z-10 animate-scaleUp flex flex-col gap-6">

            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <h3 className="text-base sm:text-lg font-black text-slate-800 tracking-tight">
                Pilih level untuk memulai:
              </h3>
              <button
                onClick={() => setIsModalOpen(false)}
                className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-slate-800 flex items-center justify-center transition-colors cursor-pointer"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Modal Body */}
            <div className="flex flex-col gap-5">

              {/* Level Dropdown */}
              <div className="flex flex-col gap-1.5 relative">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-wider">Tingkatan Level</label>
                <button
                  onClick={() => setIsLevelDropdownOpen(!isLevelDropdownOpen)}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200/80 bg-white hover:bg-slate-50 text-sm font-semibold transition-all flex items-center justify-between text-left cursor-pointer outline-none focus:border-[#F97316]"
                >
                  <span className={prepLevel === "Pilih Level" ? "text-slate-400" : "text-slate-800"}>{prepLevel}</span>
                  <svg className={`w-4 h-4 text-slate-400 transition-transform ${isLevelDropdownOpen ? "rotate-180" : ""}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>

                {isLevelDropdownOpen && (
                  <div className="absolute top-[102%] left-0 right-0 bg-white border border-slate-100 rounded-xl shadow-lg z-20 py-1 font-bold text-sm">
                    {["JLPT N5", "JLPT N4", "JLPT N3", "JLPT N2", "JLPT N1"].map((lvl) => (
                      <button
                        key={lvl}
                        onClick={() => { setPrepLevel(lvl); setPrepSections([]); setIsLevelDropdownOpen(false); }}
                        className="w-full px-4 py-2 text-left hover:bg-slate-50 transition-colors cursor-pointer"
                      >
                        {lvl}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Dynamic Sub-sections (Only renders options if Level is selected) */}
              {prepLevel === "Pilih Level" ? (
                <div className="flex flex-col gap-4">
                  <div className="flex flex-col gap-1">
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-wider">Pilih jenis ujian:</span>
                    <span className="text-xs font-bold text-red-500">Silakan pilih level!</span>
                  </div>
                  <div className="flex flex-col gap-1">
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-wider">Pilih bagian ujian:</span>
                    <span className="text-xs font-bold text-red-500">Silakan pilih level!</span>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col gap-5 animate-fadeIn">
                  {/* Select Exam Type (Radio button matching original "Latihan baru") */}
                  <div className="flex flex-col gap-2">
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-wider">Pilih jenis ujian:</span>
                    <label className="flex items-center gap-3 px-4 py-3 rounded-xl border-2 border-[#F97316] bg-[#F97316]/5 text-sm font-bold cursor-pointer select-none">
                      <span className="w-4 h-4 rounded-full border-4 border-[#F97316] bg-white flex items-center justify-center shrink-0" />
                      <span>Latihan baru</span>
                    </label>
                  </div>

                  {/* Select Section check list */}
                  <div className="flex flex-col gap-2">
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-wider">Pilih bagian ujian:</span>
                    <div className="flex flex-col gap-2">
                      {/* Checkbox "Semua bagian" */}
                      <button
                        type="button"
                        onClick={() => handleToggleSection("Semua bagian ujian")}
                        className={`flex items-center gap-3 px-4 py-3 rounded-xl border cursor-pointer select-none transition-all duration-300 ${prepSections.length === sectionsList.length
                            ? "border-2 border-[#F97316] bg-[#F97316]/5 font-black text-slate-850"
                            : "border-slate-100 bg-white hover:bg-slate-50/50 hover:border-slate-200"
                          }`}
                      >
                        <div className={`w-4 h-4 rounded border flex items-center justify-center shrink-0 transition-colors ${prepSections.length === sectionsList.length ? 'bg-[#F97316] border-[#F97316] text-white shadow-xs' : 'border-slate-300 bg-white'}`}>
                          {prepSections.length === sectionsList.length && (
                            <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={4.5} d="M5 13l4 4L19 7" />
                            </svg>
                          )}
                        </div>
                        <span className="text-xs font-bold text-slate-700">Semua bagian ujian</span>
                      </button>

                      {/* Other sections list */}
                      {sectionsList.map((sec) => {
                        const isSelected = prepSections.includes(sec.id);
                        return (
                          <button
                            key={sec.id}
                            type="button"
                            onClick={() => handleToggleSection(sec.id)}
                            className={`flex items-center gap-3 px-4 py-3 rounded-xl border cursor-pointer select-none transition-all duration-300 ${isSelected
                                ? "border-2 border-[#F97316] bg-[#F97316]/5 font-black text-slate-850"
                                : "border-slate-100 bg-white hover:bg-slate-50/50 hover:border-slate-200"
                              }`}
                          >
                            <div className={`w-4 h-4 rounded border flex items-center justify-center shrink-0 transition-colors ${isSelected ? 'bg-[#F97316] border-[#F97316] text-white shadow-xs' : 'border-slate-300 bg-white'}`}>
                              {isSelected && (
                                <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={4.5} d="M5 13l4 4L19 7" />
                                </svg>
                              )}
                            </div>
                            <span className="text-xs font-bold text-slate-700">{sec.label}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Modal Footer CTA */}
            <div className="border-t border-slate-100 pt-4 flex justify-end">
              <button
                onClick={handleStartPractice}
                disabled={prepLevel === "Pilih Level" || prepSections.length === 0}
                className={`px-6 py-3.5 rounded-xl font-extrabold text-xs uppercase tracking-wider flex items-center gap-2 cursor-pointer transition-all ${prepLevel === "Pilih Level" || prepSections.length === 0
                  ? 'bg-slate-100 text-slate-400 cursor-not-allowed shadow-none'
                  : 'bg-[#F97316] hover:bg-[#EA580C] text-white shadow-lg shadow-orange-500/15 hover:scale-102 active:scale-98'
                  }`}
              >
                Mulai latihan
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <Footer />
    </div>
  );
}
