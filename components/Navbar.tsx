"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useSession, signOut } from "next-auth/react";

interface NavbarProps {
  transparentOnTop?: boolean;
}

export default function Navbar({ transparentOnTop = false }: NavbarProps) {
  const router = useRouter();
  const pathname = usePathname();
  const { data: session, status } = useSession();
  const [isScrolled, setIsScrolled] = useState(!transparentOnTop);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const profileRef = useRef<HTMLDivElement>(null);

  const isLoggedIn = status === "authenticated";
  const userEmail = session?.user?.email || "";

  useEffect(() => {
    if (!transparentOnTop) {
      setIsScrolled(true);
      return;
    }

    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, [transparentOnTop]);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (profileRef.current && !profileRef.current.contains(event.target as Node)) {
        setIsProfileOpen(false);
      }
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

  const userRole = (session?.user as any)?.role;
  const allowedMenus = (session?.user as any)?.allowedMenus || [];
  const accessExpirationDate = (session?.user as any)?.accessExpirationDate;
  const isExpired = accessExpirationDate
    ? new Date() > new Date(accessExpirationDate)
    : false;

  const getRemainingDays = (dateString: string) => {
    try {
      const today = new Date();
      const todayMidnight = new Date(today.getFullYear(), today.getMonth(), today.getDate());
      const exp = new Date(dateString);
      const expMidnight = new Date(exp.getFullYear(), exp.getMonth(), exp.getDate());
      const diffTime = expMidnight.getTime() - todayMidnight.getTime();
      const diffDays = Math.round(diffTime / (1000 * 60 * 60 * 24));
      return diffDays;
    } catch {
      return -1;
    }
  };

  const remainingDays = accessExpirationDate ? getRemainingDays(accessExpirationDate) : -1;
  const showGraceWarning = isLoggedIn && userRole !== "admin" && remainingDays >= 0 && remainingDays <= 7;

  const formatDate = (dateString: string) => {
    try {
      const d = new Date(dateString);
      return d.toLocaleDateString("id-ID", {
        day: "numeric",
        month: "short",
        year: "numeric",
      });
    } catch {
      return dateString;
    }
  };

  const rawLinks = [
    { label: "Tentang Kami", href: "/tentang-kami", match: "/tentang-kami" },
    { label: "Teori JLPT", href: "/theory", match: "/theory", key: "theory" },
    { label: "Latihan JLPT", href: "/practice-test", match: "/practice-test", key: "practice-test" },
    { label: "過去問", href: "/kaigofukushi-tryout", match: "/kaigofukushi-tryout", key: "kaigofukushi-tryout" },
  ];

  const navLinks = rawLinks.filter((link) => {
    if (!link.key) return true;
    if (userRole === "admin") return true;
    if (isExpired) return false;
    if (session) {
      return allowedMenus.includes(link.key);
    }
    return true;
  });

  const solid = isScrolled || !transparentOnTop;

  return (
    <header
      className={`fixed left-0 top-0 z-50 w-full transition-all duration-300 ${solid
        ? "border-b border-orange-100/20 bg-[#fffaf5]/95 shadow-[0_10px_35px_rgba(15,23,42,0.06)] backdrop-blur-xl"
        : "border-b border-white/5 bg-white/10 backdrop-blur-xl"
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
            href="https://wa.me/6285797733331?text=Halo%20imammgkacademy.com%2C%20saya%20ingin%20memperpanjang%20masa%20aktif%20akses%20belajar%20saya."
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
      <div
        className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8"
        style={{ height: "72px" }}
      >
        <Link
          href="/"
          className="group flex items-center gap-3 rounded-2xl active:scale-[0.98] transition-transform duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] focus-visible:ring-offset-2"
          aria-label="Imam MGK Academy home"
        >
          <span className="relative flex h-10 w-10 items-center justify-center rounded-2xl bg-[#F97316] text-white shadow-[0_12px_28px_rgba(249,115,22,0.2)]">
            <span className="text-lg font-black leading-none">学</span>
            <span className="absolute -right-1 -top-1 h-3 w-3 rounded-full border-2 border-[#fffaf5] bg-[#FBBF24]" />
          </span>
          <span className="flex flex-col leading-none">
            <span className={`text-[1.7rem] font-black tracking-[-0.03em] ${solid ? "text-[#111827]" : "text-white"}`}>
              <span className="text-[#F97316]">imam</span>mgk
              <span className={solid ? "text-[#172033]" : "text-white/90"}>academy</span>
            </span>
            <span className={`mt-1 hidden text-[9px] font-extrabold uppercase tracking-[0.22em] sm:block ${solid ? "text-slate-500" : "text-white/65"}`}>
              JLPT and career preparation
            </span>
          </span>
        </Link>

        <nav
          className={`hidden items-center gap-1 rounded-full p-1.5 text-[11px] font-black uppercase tracking-[0.12em] md:flex ${solid
            ? "border border-orange-100/30 bg-white/80 text-slate-700 shadow-inner shadow-orange-50/50"
            : "border border-white/10 bg-white/5 text-white/90"
            }`}
          aria-label="Primary navigation"
        >
          {navLinks.map((link) => {
            const active = link.match === "/" ? pathname === "/" : pathname === link.match || pathname.startsWith(`${link.match}/`);

            return (
              <Link
                key={link.label}
                href={link.href}
                className={`rounded-full px-4 py-2.5 transition-all duration-200 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] ${active
                  ? "bg-[#F97316] text-white shadow-[0_10px_22px_rgba(249,115,22,0.18)]"
                  : solid
                    ? "hover:bg-orange-50 hover:text-[#EA580C]"
                    : "hover:bg-white/15 hover:text-white"
                  }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          {isLoggedIn ? (
            <div className="relative flex items-center gap-3" ref={profileRef}>
              <button
                className={`relative flex h-10 w-10 items-center justify-center rounded-2xl border transition-all duration-200 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] ${solid
                  ? "border-orange-100/30 bg-white text-slate-500 hover:border-[#F97316]/20 hover:text-[#F97316]"
                  : "border-white/10 bg-white/5 text-white/75 hover:bg-white/15 hover:text-white"
                  }`}
                aria-label="Notifications"
              >
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                </svg>
              </button>

              <button
                onClick={() => setIsProfileOpen(!isProfileOpen)}
                className="flex h-11 items-center gap-2 rounded-full border border-orange-200/40 bg-white px-2 py-1 pr-3 shadow-[0_2px_12px_rgba(127,64,15,0.03)] transition-all duration-200 active:scale-95 hover:border-[#F97316]/30 hover:shadow-[0_4px_16px_rgba(127,64,15,0.06)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316]"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-orange-100 text-sm font-black text-[#F97316]">
                  {userEmail ? userEmail.charAt(0).toUpperCase() : "A"}
                </span>
                <span className="max-w-28 truncate text-xs font-black text-slate-700">
                  Akun
                </span>
              </button>

              {isProfileOpen && (
                <div className="absolute right-0 top-[120%] z-50 w-60 rounded-3xl border border-orange-100/30 bg-white p-2 text-xs font-bold text-slate-700 shadow-[0_20px_50px_rgba(15,23,42,0.1)] animate-fadeIn">
                  <div className="rounded-2xl bg-orange-50 px-4 py-3 text-left">
                    <span className="text-[10px] font-black uppercase tracking-[0.16em] text-[#F97316]">
                      Akun aktif
                    </span>
                    <span className="mt-1 block truncate font-black text-slate-900">{userEmail}</span>
                    {userRole !== "admin" && accessExpirationDate && (
                      <span className={`mt-1.5 block text-[9px] font-extrabold uppercase tracking-wider ${isExpired ? "text-red-500 animate-pulse" : "text-slate-500"}`}>
                        {isExpired ? "Akses Kedaluwarsa" : `Akses s.d. ${formatDate(accessExpirationDate)}`}
                      </span>
                    )}
                  </div>
                  <Link
                    href="/ganti-password"
                    onClick={() => setIsProfileOpen(false)}
                    className="mt-1 block rounded-2xl px-4 py-2.5 text-left transition-colors active:scale-98 hover:bg-slate-50 text-slate-700"
                  >
                    Ganti Password
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="mt-1 w-full rounded-2xl px-4 py-2.5 text-left font-black text-red-500 transition-colors active:scale-98 hover:bg-red-50"
                  >
                    Keluar
                  </button>
                </div>
              )}
            </div>
          ) : (
            <Link
              href="/login"
              className="rounded-2xl bg-[#F97316] px-5 py-3 text-xs font-black uppercase tracking-[0.08em] text-white shadow-[0_14px_30px_rgba(249,115,22,0.18)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#EA580C] hover:shadow-[0_14px_30px_rgba(249,115,22,0.28)] active:translate-y-0 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] focus-visible:ring-offset-2"
            >
              Masuk
            </Link>
          )}

          <div
            className="relative h-7 w-10 overflow-hidden rounded-xl bg-white shadow-sm"
            aria-label="Bahasa Indonesia"
            role="img"
          >
            <div className="h-1/2 w-full bg-red-600" />
            <div className="h-1/2 w-full bg-white" />
          </div>
        </div>

        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className={`flex h-11 w-11 items-center justify-center rounded-2xl border transition-all duration-200 md:hidden active:scale-95 ${solid
            ? "border-orange-100/30 bg-white text-slate-700 shadow-sm"
            : "border-white/10 bg-white/5 text-white"
            } focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316]`}
          aria-label="Toggle Menu"
        >
          {mobileMenuOpen ? (
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4 7h16M8 12h12M12 17h8" />
            </svg>
          )}
        </button>
      </div>

      {mobileMenuOpen && (
        <div className="border-t border-orange-100/20 bg-[#fffaf5]/98 px-4 py-4 shadow-[0_20px_40px_rgba(15,23,42,0.1)] backdrop-blur-xl md:hidden">
          <nav className="grid gap-2" aria-label="Mobile navigation">
            {navLinks.map((link) => {
              const active = link.match === "/" ? pathname === "/" : pathname === link.match || pathname.startsWith(`${link.match}/`);

              return (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`rounded-2xl px-4 py-3 text-sm font-black uppercase tracking-[0.08em] transition-all active:scale-98 ${active
                    ? "bg-[#F97316] text-white"
                    : "bg-white text-slate-800 hover:bg-orange-50 hover:text-[#EA580C]"
                    }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="mt-4 flex items-center gap-3">
            {isLoggedIn ? (
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  handleLogout();
                }}
                className="w-full rounded-2xl bg-red-500 py-3 text-sm font-black text-white active:scale-95 duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
              >
                Keluar
              </button>
            ) : (
              <Link
                href="/login"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full rounded-2xl bg-[#F97316] py-3 text-center text-sm font-black text-white active:scale-95 duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316]"
              >
                Masuk
              </Link>
            )}
            <div className="h-8 w-12 overflow-hidden rounded-xl bg-white shadow-sm" aria-hidden="true">
              <div className="h-1/2 w-full bg-red-600" />
              <div className="h-1/2 w-full bg-white" />
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
