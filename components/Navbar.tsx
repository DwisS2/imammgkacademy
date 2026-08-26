"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSession, signOut } from "next-auth/react";
import { ContextualTutorLauncher } from "@/components/ai/ContextualTutorLauncher";

interface NavbarProps {
  transparentOnTop?: boolean;
  tutorContext?: {
    level?: string;
    materialType?: string;
    unit?: string;
    itemTitle?: string;
  };
}

type NavbarSessionUser = { email?: string | null; role?: string | null; studentPermissions?: { aiTutor?: boolean }; accessExpirationDate?: string | Date | null };

export default function Navbar({ transparentOnTop = false, tutorContext }: NavbarProps) {
  const pathname = usePathname();
  const { data: session, status } = useSession();
  const [isScrolled, setIsScrolled] = useState(!transparentOnTop);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [jlptOpen, setJlptOpen] = useState(false);
  const [kaigoOpen, setKaigoOpen] = useState(false);
  const profileRef = useRef<HTMLDivElement>(null);
  const jlptRef = useRef<HTMLDivElement>(null);
  const kaigoRef = useRef<HTMLDivElement>(null);

  const isLoggedIn = status === "authenticated";
  const sessionUser = session?.user as NavbarSessionUser | undefined;
  const userEmail = sessionUser?.email || "";
  const userRole = sessionUser?.role;
  const hasAiTutorAccess = userRole === "admin" || sessionUser?.studentPermissions?.aiTutor === true;
  const accessExpirationDate = sessionUser?.accessExpirationDate ? String(sessionUser.accessExpirationDate) : null;
  const isExpired = accessExpirationDate ? new Date() > new Date(accessExpirationDate) : false;

  const getRemainingDays = (dateString: string) => {
    try {
      const today = new Date();
      const todayMidnight = new Date(today.getFullYear(), today.getMonth(), today.getDate());
      const exp = new Date(dateString);
      const expMidnight = new Date(exp.getFullYear(), exp.getMonth(), exp.getDate());
      const diffTime = expMidnight.getTime() - todayMidnight.getTime();
      return Math.round(diffTime / (1000 * 60 * 60 * 24));
    } catch {
      return -1;
    }
  };

  const remainingDays = accessExpirationDate ? getRemainingDays(accessExpirationDate) : -1;
  const showGraceWarning = isLoggedIn && userRole !== "admin" && remainingDays >= 0 && remainingDays <= 7;

  const formatDate = (dateString: string) => {
    try {
      return new Date(dateString).toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" });
    } catch {
      return dateString;
    }
  };

  useEffect(() => {
    if (!transparentOnTop) return;
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    const frame = window.requestAnimationFrame(handleScroll);
    return () => { window.cancelAnimationFrame(frame); window.removeEventListener("scroll", handleScroll); };
  }, [transparentOnTop]);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (profileRef.current && !profileRef.current.contains(event.target as Node)) setIsProfileOpen(false);
      if (jlptRef.current && !jlptRef.current.contains(event.target as Node)) setJlptOpen(false);
      if (kaigoRef.current && !kaigoRef.current.contains(event.target as Node)) setKaigoOpen(false);
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("userEmail");
    setIsProfileOpen(false);
    signOut({ callbackUrl: "/login" });
  };

  const solid = isScrolled || !transparentOnTop;

  const jlptItems = [
    { label: "Teori JLPT", href: "/theory" },
    // { label: "Latihan JLPT", href: "/practice-test" },
    { label: "Ujian JLPT", href: "/jlpt-exam" },
  ];

  const kaigoItems = [
    { label: "過去問", href: "/kaigofukushi-tryout" },
    { label: "模擬試験", href: "/kaigofukushi-tryout/mogi" },
  ];

  return <>
    <header
      className={`fixed left-0 top-0 z-50 w-full transition-all duration-300 ${solid
        ? "border-b border-orange-100/20 bg-[#fffaf5]/95 shadow-[0_10px_35px_rgba(15,23,42,0.06)] backdrop-blur-xl"
        : "border-b border-transparent bg-transparent"
        }`}
    >
      {showGraceWarning && (
        <div className="bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 text-white py-2 px-4 text-center text-[10px] sm:text-xs font-black uppercase tracking-wider relative z-50 flex flex-wrap items-center justify-center gap-1.5 shadow-sm">
          <span>
            {remainingDays === 0
              ? "Masa aktif belajar Anda akan berakhir HARI INI."
              : remainingDays === 1
                ? "Masa aktif belajar Anda akan berakhir BESOK."
                : `Akses Anda akan berakhir dalam ${remainingDays} hari.`}
          </span>
          <a
            href="https://wa.me/6285780123448?text=Halo%20kaigolearn.com%2C%20saya%20ingin%20memperpanjang%20masa%20aktif%20akses%20belajar%20saya."
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-amber-100 transition-colors flex items-center gap-1"
          >
            <span>Perpanjang sekarang</span>
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor" className="w-3.5 h-3.5 inline">
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
            </svg>
          </a>
        </div>
      )}

      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8" style={{ height: "72px" }}>
        {/* Logo */}
        <Link
          href="/"
          className="group flex-shrink-0 active:scale-[0.98] transition-transform duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] focus-visible:ring-offset-2"
          aria-label="Kaigolearn.com home"
        >
          <Image
            src="/images/logo.webp"
            alt="Kaigolearn.com Logo"
            width={160}
            height={48}
            className="h-10 w-auto object-contain"
            priority
          />
        </Link>

        {/* Desktop Nav */}
        <nav
          className={`hidden items-center gap-1 rounded-full p-1.5 text-[11px] font-black uppercase tracking-[0.12em] md:flex ${solid
            ? "border border-orange-100/30 bg-white/80 text-slate-700 shadow-inner shadow-orange-50/50"
            : "border border-white/10 bg-white/5 text-white/90"
            }`}
          aria-label="Primary navigation"
        >
          {/* Beranda */}
          <Link
            href="/"
            className={`rounded-full px-4 py-2.5 transition-all duration-200 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] ${pathname === "/"
              ? "bg-[#F97316] text-white shadow-[0_10px_22px_rgba(249,115,22,0.18)]"
              : solid ? "hover:bg-orange-50 hover:text-[#EA580C]" : "hover:bg-white/15 hover:text-white"
              }`}
          >
            Beranda
          </Link>

          {/* JLPT Dropdown */}
          <div className="relative" ref={jlptRef}>
            <button
              onClick={() => { setJlptOpen(!jlptOpen); setKaigoOpen(false); }}
              className={`flex items-center gap-1 rounded-full px-4 py-2.5 transition-all duration-200 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] ${pathname.startsWith("/practice-test") || pathname.startsWith("/jlpt-exam") || pathname.startsWith("/theory")
                ? "bg-[#F97316] text-white shadow-[0_10px_22px_rgba(249,115,22,0.18)]"
                : solid ? "hover:bg-orange-50 hover:text-[#EA580C]" : "hover:bg-white/15 hover:text-white"
                }`}
            >
              JLPT
              <svg className={`w-3 h-3 transition-transform duration-200 ${jlptOpen ? "rotate-180" : ""}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            {jlptOpen && (
              <div className="absolute left-0 top-[110%] z-50 w-44 rounded-2xl border border-orange-100/30 bg-white p-1.5 shadow-[0_20px_50px_rgba(15,23,42,0.12)]">
                {jlptItems.map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={() => setJlptOpen(false)}
                    className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-xs font-black text-slate-700 transition-colors hover:bg-orange-50 hover:text-[#EA580C]"
                  >
                    <span className="h-2 w-2 rounded-full bg-[#F97316] flex-shrink-0" />
                    {item.label}
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* 介護福祉士 Dropdown */}
          <div className="relative" ref={kaigoRef}>
            <button
              onClick={() => { setKaigoOpen(!kaigoOpen); setJlptOpen(false); }}
              className={`flex items-center gap-1 rounded-full px-4 py-2.5 transition-all duration-200 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] ${pathname.startsWith("/kaigofukushi")
                ? "bg-[#F97316] text-white shadow-[0_10px_22px_rgba(249,115,22,0.18)]"
                : solid ? "hover:bg-orange-50 hover:text-[#EA580C]" : "hover:bg-white/15 hover:text-white"
                }`}
            >
              介護福祉士
              <svg className={`w-3 h-3 transition-transform duration-200 ${kaigoOpen ? "rotate-180" : ""}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            {kaigoOpen && (
              <div className="absolute left-0 top-[110%] z-50 w-48 rounded-2xl border border-orange-100/30 bg-white p-1.5 shadow-[0_20px_50px_rgba(15,23,42,0.12)]">
                {kaigoItems.map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={() => setKaigoOpen(false)}
                    className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-xs font-black text-slate-700 transition-colors hover:bg-orange-50 hover:text-[#EA580C]"
                  >
                    <span className="h-2 w-2 rounded-full bg-[#F97316] flex-shrink-0" />
                    {item.label}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link
            href="/video"
            className={`rounded-full px-4 py-2.5 transition-all duration-200 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] ${pathname.startsWith("/video")
              ? "bg-[#F97316] text-white shadow-[0_10px_22px_rgba(249,115,22,0.18)]"
              : solid ? "hover:bg-orange-50 hover:text-[#EA580C]" : "hover:bg-white/15 hover:text-white"
              }`}
          >
            Video
          </Link>

          <Link
            href="/flashcards"
            className={`rounded-full px-4 py-2.5 transition-all duration-200 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] ${pathname.startsWith("/flashcards")
              ? "bg-[#F97316] text-white shadow-[0_10px_22px_rgba(249,115,22,0.18)]"
              : solid ? "hover:bg-orange-50 hover:text-[#EA580C]" : "hover:bg-white/15 hover:text-white"
              }`}
          >
            Flashcard
          </Link>

          {hasAiTutorAccess && (
            <Link href="/ai-tutor" className={`rounded-full px-4 py-2.5 transition-all duration-200 active:scale-95 ${pathname.startsWith("/ai-tutor") ? "bg-[#F97316] text-white" : solid ? "hover:bg-orange-50 hover:text-[#EA580C]" : "hover:bg-white/15 hover:text-white"}`}>
              Tutor AI
            </Link>
          )}

          <Link
            href="/kokushi-navi"
            className={`rounded-full px-4 py-2.5 transition-all duration-200 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] ${pathname.startsWith("/kokushi-navi")
              ? "bg-[#F97316] text-white shadow-[0_10px_22px_rgba(249,115,22,0.18)]"
              : solid ? "hover:bg-orange-50 hover:text-[#EA580C]" : "hover:bg-white/15 hover:text-white"
              }`}
          >
            国試ナビ
          </Link>

          {/* Tentang Kami */}
          <Link
            href="/tentang-kami"
            className={`rounded-full px-4 py-2.5 transition-all duration-200 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] ${pathname === "/tentang-kami"
              ? "bg-[#F97316] text-white shadow-[0_10px_22px_rgba(249,115,22,0.18)]"
              : solid ? "hover:bg-orange-50 hover:text-[#EA580C]" : "hover:bg-white/15 hover:text-white"
              }`}
          >
            Tentang Kami
          </Link>
        </nav>

        {/* Desktop Auth Area */}
        <div className="hidden items-center gap-3 md:flex">
          {isLoggedIn ? (
            <div className="relative flex items-center gap-3" ref={profileRef}>
              <button
                onClick={() => setIsProfileOpen(!isProfileOpen)}
                className="flex h-11 items-center gap-2 rounded-full border border-orange-200/40 bg-white px-2 py-1 pr-3 shadow-sm transition-all duration-200 active:scale-95 hover:border-[#F97316]/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316]"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-orange-100 text-sm font-black text-[#F97316]">
                  {userEmail ? userEmail.charAt(0).toUpperCase() : "A"}
                </span>
                <span className="max-w-28 truncate text-xs font-black text-slate-700">Akun</span>
              </button>
              {isProfileOpen && (
                <div className="absolute right-0 top-[120%] z-50 w-60 rounded-3xl border border-orange-100/30 bg-white p-2 text-xs font-bold text-slate-700 shadow-[0_20px_50px_rgba(15,23,42,0.1)]">
                  <div className="rounded-2xl bg-orange-50 px-4 py-3 text-left">
                    <span className="text-[10px] font-black uppercase tracking-[0.16em] text-[#F97316]">Akun aktif</span>
                    <span className="mt-1 block truncate font-black text-slate-900">{userEmail}</span>
                    {userRole !== "admin" && accessExpirationDate && (
                      <span className={`mt-1.5 block text-[9px] font-extrabold uppercase tracking-wider ${isExpired ? "text-red-500 animate-pulse" : "text-slate-500"}`}>
                        {isExpired ? "Akses Kedaluwarsa" : `Akses s.d. ${formatDate(accessExpirationDate)}`}
                      </span>
                    )}
                  </div>
                  {userRole === "admin" && (
                    <Link
                      href="/admin"
                      onClick={() => setIsProfileOpen(false)}
                      className="mt-1 flex items-center gap-2.5 rounded-2xl px-4 py-2.5 text-left text-slate-700 transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] focus-visible:ring-inset"
                    >
                      <svg className="h-3.5 w-3.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                        <rect x="3" y="3" width="7" height="7" rx="1.5" />
                        <rect x="14" y="3" width="7" height="7" rx="1.5" />
                        <rect x="3" y="14" width="7" height="7" rx="1.5" />
                        <rect x="14" y="14" width="7" height="7" rx="1.5" />
                      </svg>
                      Dashboard Admin
                    </Link>
                  )}
                  <Link href="/ganti-password" onClick={() => setIsProfileOpen(false)} className="mt-1 block rounded-2xl px-4 py-2.5 text-left transition-colors hover:bg-slate-50 text-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] focus-visible:ring-inset">
                    Ganti Password
                  </Link>
                  <button onClick={handleLogout} className="mt-1 w-full rounded-2xl px-4 py-2.5 text-left font-black text-red-500 transition-colors hover:bg-red-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] focus-visible:ring-inset">
                    Keluar
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Link
                href="/login"
                className={`rounded-full px-5 py-2.5 text-xs font-black uppercase tracking-[0.08em] transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] focus-visible:ring-offset-2 border ${solid
                  ? "border-slate-300 bg-white text-slate-700 hover:border-[#F97316]/40 hover:text-[#F97316]"
                  : "border-white/30 bg-white/10 text-white hover:bg-white/20"
                  }`}
              >
                Masuk
              </Link>
            </div>
          )}
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className={`flex h-11 w-11 items-center justify-center rounded-2xl border transition-all duration-200 md:hidden active:scale-95 ${solid ? "border-orange-100/30 bg-white text-slate-700 shadow-sm" : "border-white/10 bg-white/5 text-white"
            } focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316]`}
          aria-label="Toggle Menu"
        >
          {mobileMenuOpen ? (
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4 7h16M8 12h12M12 17h8" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="border-t border-orange-100/20 bg-[#fffaf5]/98 px-4 py-4 shadow-[0_20px_40px_rgba(15,23,42,0.1)] backdrop-blur-xl md:hidden">
          <nav className="grid gap-1.5" aria-label="Mobile navigation">
            <Link href="/" onClick={() => setMobileMenuOpen(false)} className={`rounded-2xl px-4 py-3 text-sm font-black uppercase tracking-[0.08em] transition-all active:scale-98 ${pathname === "/" ? "bg-[#F97316] text-white" : "bg-white text-slate-800 hover:bg-orange-50"}`}>
              Beranda
            </Link>
            <div className="rounded-2xl bg-white px-4 py-2">
              <p className="text-[10px] font-black uppercase tracking-[0.15em] text-slate-400 mb-2 mt-1">JLPT</p>
              <div className="grid gap-1">
                {jlptItems.map((item) => (
                  <Link key={item.label} href={item.href} onClick={() => setMobileMenuOpen(false)} className="rounded-xl px-3 py-2 text-sm font-black text-slate-700 transition-all hover:bg-orange-50 hover:text-[#EA580C] active:scale-98">
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
            <div className="rounded-2xl bg-white px-4 py-2">
              <p className="text-[10px] font-black uppercase tracking-[0.15em] text-slate-400 mb-2 mt-1">介護福祉士</p>
              <div className="grid gap-1">
                {kaigoItems.map((item) => (
                  <Link key={item.label} href={item.href} onClick={() => setMobileMenuOpen(false)} className="rounded-xl px-3 py-2 text-sm font-black text-slate-700 transition-all hover:bg-orange-50 hover:text-[#EA580C] active:scale-98">
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
            <Link href="/video" onClick={() => setMobileMenuOpen(false)} className={`rounded-2xl px-4 py-3 text-sm font-black uppercase tracking-[0.08em] transition-all active:scale-98 ${pathname.startsWith("/video") ? "bg-[#F97316] text-white" : "bg-white text-slate-800 hover:bg-orange-50"}`}>
              Video Belajar
            </Link>
            <Link href="/flashcards" onClick={() => setMobileMenuOpen(false)} className={`rounded-2xl px-4 py-3 text-sm font-black uppercase tracking-[0.08em] transition-all active:scale-98 ${pathname.startsWith("/flashcards") ? "bg-[#F97316] text-white" : "bg-white text-slate-800 hover:bg-orange-50"}`}>
              Flashcard
            </Link>
            {hasAiTutorAccess && (
              <Link href="/ai-tutor" onClick={() => setMobileMenuOpen(false)} className={`rounded-2xl px-4 py-3 text-sm font-black uppercase tracking-[0.08em] transition-all active:scale-98 ${pathname.startsWith("/ai-tutor") ? "bg-[#F97316] text-white" : "bg-white text-slate-800 hover:bg-orange-50"}`}>
                Tutor AI
              </Link>
            )}
            <Link href="/kokushi-navi" onClick={() => setMobileMenuOpen(false)} className={`rounded-2xl px-4 py-3 text-sm font-black uppercase tracking-[0.08em] transition-all active:scale-98 ${pathname.startsWith("/kokushi-navi") ? "bg-[#F97316] text-white" : "bg-white text-slate-800 hover:bg-orange-50"}`}>
              国試ナビ
            </Link>
            <Link href="/tentang-kami" onClick={() => setMobileMenuOpen(false)} className={`rounded-2xl px-4 py-3 text-sm font-black uppercase tracking-[0.08em] transition-all active:scale-98 ${pathname === "/tentang-kami" ? "bg-[#F97316] text-white" : "bg-white text-slate-800 hover:bg-orange-50"}`}>
              Tentang Kami
            </Link>
          </nav>
          <div className="mt-4 grid grid-cols-2 gap-2">
            {isLoggedIn ? (
              <button onClick={() => { setMobileMenuOpen(false); handleLogout(); }} className="col-span-2 rounded-2xl bg-red-500 py-3 text-sm font-black text-white active:scale-95 duration-200">
                Keluar
              </button>
            ) : (
              <>
                <Link href="/login" onClick={() => setMobileMenuOpen(false)} className="rounded-2xl border border-slate-300 bg-white py-3 text-center text-sm font-black text-slate-700 active:scale-95 duration-200">
                  Masuk
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
    {isLoggedIn ? <ContextualTutorLauncher pathname={pathname} context={tutorContext} /> : null}
  </>;
}
