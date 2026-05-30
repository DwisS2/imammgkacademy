"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

interface NavbarProps {
  transparentOnTop?: boolean;
}

export default function Navbar({ transparentOnTop = false }: NavbarProps) {
  const router = useRouter();
  const [isScrolled, setIsScrolled] = useState(!transparentOnTop);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userEmail, setUserEmail] = useState("");
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const profileRef = useRef<HTMLDivElement>(null);

  // Dynamic scroll listener for header transition
  useEffect(() => {
    if (!transparentOnTop) {
      setIsScrolled(true);
      return;
    }

    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); // Initial check

    return () => window.removeEventListener("scroll", handleScroll);
  }, [transparentOnTop]);

  // Load auth state from localStorage to avoid SSR hydration mismatches
  useEffect(() => {
    const logged = localStorage.getItem("isLoggedIn");
    const email = localStorage.getItem("userEmail");
    if (logged === "true") {
      setIsLoggedIn(true);
      if (email) {
        setUserEmail(email);
      }
    }
  }, []);

  // Handle outside click to close profile dropdown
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
    setIsLoggedIn(false);
    setUserEmail("");
    setIsProfileOpen(false);
    router.push("/login");
  };

  const navLinks = [
    { label: "Tentang Kami", href: "/" },
    { label: "Kursus", href: "/#kursus" },
    { label: "Latihan JLPT", href: "/practice-test" },
    { label: "Tryout Kaigofukushi", href: "/kaigofukushi-tryout" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 backdrop-blur-xl ${isScrolled
        ? "bg-white/85 shadow-md py-3 border-b border-slate-100/50"
        : "bg-white/10 border-b border-white/10 py-4"
        }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between">
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-1 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] focus-visible:ring-offset-2 rounded-lg"
        >
          <span
            className={`text-2xl sm:text-3xl font-extrabold flex items-center gap-1.5 transition-colors ${isScrolled ? "text-[#F97316]" : "text-white"
              }`}
          >
            <span>
              imammgk
              <span className={isScrolled ? "text-[#111827]" : "text-white/85"}>
                academy
              </span>
            </span>
          </span>
        </Link>

        {/* Navigation Links - Desktop */}
        <nav
          className={`hidden md:flex items-center gap-8 font-extrabold text-[11px] tracking-wider uppercase transition-colors ${isScrolled ? "text-[#1C1C1C]" : "text-white/90"
            }`}
        >
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className={`hover:text-[#F97316] transition-colors rounded-md p-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] ${!isScrolled ? "hover:text-white" : ""
                }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Action Button & Language - Desktop */}
        <div className="hidden md:flex items-center gap-4">
          {isLoggedIn ? (
            <div className="flex items-center gap-4 relative" ref={profileRef}>
              {/* Notification Bell */}
              <button className="p-2 text-slate-400 hover:text-[#F97316] transition-colors rounded-full relative cursor-pointer">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
                  />
                </svg>
                <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-red-500" />
              </button>

              {/* Profile Avatar */}
              <button
                onClick={() => setIsProfileOpen(!isProfileOpen)}
                className="w-9 h-9 rounded-full bg-[#F97316]/15 hover:bg-[#F97316]/25 border border-[#F97316]/40 flex items-center justify-center overflow-hidden transition-colors cursor-pointer"
              >
                <img
                  src="https://rikijepang.com/_nuxt/img/whatsapp.09e31cf.png"
                  alt="Profile Avatar"
                  className="w-7 h-7 object-contain"
                />
              </button>

              {/* Profile Dropdown Menu */}
              {isProfileOpen && (
                <div className="absolute right-0 top-[110%] w-52 bg-white border border-slate-100/80 rounded-2xl shadow-xl z-50 py-2 text-xs font-bold text-slate-700 animate-fadeIn">
                  <div className="px-4 py-2 border-b border-slate-100 flex flex-col gap-0.5 text-left">
                    <span className="text-[10px] text-slate-400 font-extrabold uppercase tracking-wider">
                      Akun Aktif
                    </span>
                    <span className="truncate text-slate-800 font-black">{userEmail}</span>
                  </div>
                  <Link
                    href="#"
                    className="w-full px-4 py-2.5 hover:bg-slate-50 text-left block transition-colors"
                  >
                    Informasi pribadi
                  </Link>
                  <Link
                    href="#"
                    className="w-full px-4 py-2.5 hover:bg-slate-50 text-left block transition-colors"
                  >
                    Riwayat Tes
                  </Link>
                  <Link
                    href="#"
                    className="w-full px-4 py-2.5 hover:bg-slate-50 text-left block transition-colors"
                  >
                    Kursus saya
                  </Link>
                  <Link
                    href="#"
                    className="w-full px-4 py-2.5 hover:bg-slate-50 text-left block transition-colors"
                  >
                    Kelas saya
                  </Link>
                  <hr className="border-slate-100 my-1" />
                  <button
                    onClick={handleLogout}
                    className="w-full px-4 py-2.5 text-red-500 hover:bg-red-50 text-left block transition-colors cursor-pointer"
                  >
                    Keluar
                  </button>
                </div>
              )}
            </div>
          ) : (
            <Link
              href="/login"
              className={`px-5 py-2 rounded-lg font-bold text-xs transition-all shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] focus-visible:ring-offset-2 ${isScrolled
                ? "bg-[#F97316] hover:bg-[#EA580C] text-white"
                : "bg-white/10 hover:bg-white text-white hover:text-slate-900 border border-white/25 backdrop-blur-md"
                }`}
            >
              Masuk
            </Link>
          )}

          {/* Indonesian Flag Icon */}
          <div
            className="w-5 h-3.5 border border-slate-200/50 relative overflow-hidden rounded-xs shrink-0 shadow-xs"
            aria-hidden="true"
          >
            <div className="w-full h-1/2 bg-red-600"></div>
            <div className="w-full h-1/2 bg-white"></div>
          </div>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className={`md:hidden p-2 transition-colors rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] ${isScrolled ? "text-slate-600 hover:text-[#F97316]" : "text-white hover:text-white/80"
            }`}
          aria-label="Toggle Menu"
        >
          {mobileMenuOpen ? (
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4 6h16M4 12h16m-7 6h7" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile Navigation Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-slate-100 py-4 px-6 flex flex-col gap-4 shadow-lg text-left">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="font-extrabold text-xs tracking-wider text-[#1C1C1C] uppercase rounded-md p-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316]"
            >
              {link.label}
            </Link>
          ))}

          <hr className="border-slate-100 my-1" />

          {isLoggedIn ? (
            <div className="flex flex-col gap-3">
              <div className="px-1 text-[10px] text-slate-400 font-extrabold uppercase tracking-wider">
                Akun Aktif: <span className="text-slate-700 font-black">{userEmail}</span>
              </div>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  handleLogout();
                }}
                className="w-full py-2.5 rounded-lg font-bold text-xs bg-red-500 text-white text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
              >
                Keluar
              </button>
            </div>
          ) : (
            <div className="flex items-center justify-between gap-4">
              <Link
                href="/login"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full py-2 rounded-lg font-bold text-xs bg-[#F97316] text-white text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316]"
              >
                Masuk
              </Link>
              {/* Indonesian Flag Icon */}
              <div
                className="w-7 h-5 border border-slate-200 relative overflow-hidden rounded-xs shrink-0 shadow-xs"
                aria-hidden="true"
              >
                <div className="w-full h-1/2 bg-red-600"></div>
                <div className="w-full h-1/2 bg-white"></div>
              </div>
            </div>
          )}
        </div>
      )}
    </header>
  );
}
