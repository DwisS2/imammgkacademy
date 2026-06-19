"use client";

import React, { useState } from "react";
import { usePathname } from "next/navigation";
import { useSession, signOut } from "next-auth/react";
import Link from "next/link";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { data: session, status } = useSession();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const userInitial = session?.user?.name
    ? session.user.name.charAt(0).toUpperCase()
    : "A";

  const menuSections = [
    {
      title: "過去問 (BANK SOAL)",
      items: [
        {
          href: "/admin/kaigofukushi",
          label: "Kaigofukushi",
          icon: (isActive: boolean) => (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className={`h-4 w-4 ${isActive ? "text-[#F97316]" : "text-slate-400"}`}
            >
              <ellipse cx="12" cy="5" rx="9" ry="3" />
              <path d="M3 5V19A9 3 0 0 0 21 19V5" />
              <path d="M3 12A9 3 0 0 0 21 12" />
            </svg>
          ),
        },
        {
          href: "/admin/jlpt",
          label: "JLPT",
          icon: (isActive: boolean) => (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className={`h-4 w-4 ${isActive ? "text-[#F97316]" : "text-slate-400"}`}
            >
              <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
              <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
              <line x1="9" y1="9" x2="15" y2="9" />
              <line x1="9" y1="13" x2="15" y2="13" />
            </svg>
          ),
        },
      ],
    },
    {
      title: "模擬試験 (TRYOUT)",
      items: [
        {
          href: "/admin/mogi",
          label: "Bank Soal Mogi",
          icon: (isActive: boolean) => (
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={`h-4 w-4 ${isActive ? "text-[#F97316]" : "text-slate-400"}`}>
              <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2" />
              <rect x="9" y="3" width="6" height="4" rx="1" />
              <path d="M9 12h6M9 16h4" />
            </svg>
          ),
        },
      ],
    },
    {
      title: "動画 (VIDEO)",
      items: [
        {
          href: "/admin/video",
          label: "Video Belajar",
          icon: (isActive: boolean) => (
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={`h-4 w-4 ${isActive ? "text-[#F97316]" : "text-slate-400"}`}>
              <polygon points="23 7 16 12 23 17 23 7" />
              <rect x="1" y="5" width="15" height="14" rx="2" ry="2" />
            </svg>
          ),
        },
      ],
    },
    {
      title: "管理 (MANAJEMEN)",
      items: [
        {
          href: "/admin/users",
          label: "Kelola Murid",
          icon: (isActive: boolean) => (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className={`h-4 w-4 ${isActive ? "text-[#F97316]" : "text-slate-400"}`}
            >
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
              <circle cx="9" cy="7" r="4" />
              <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
              <path d="M16 3.13a4 4 0 0 1 0 7.75" />
            </svg>
          ),
        },
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-[#f5f7f8] flex flex-col lg:flex-row font-sans text-slate-900">
      {/* Mobile Header */}
      <header className="lg:hidden flex items-center justify-between px-4 py-3 bg-white shadow-sm z-50 shrink-0">
        <div className="flex flex-col">
          <span className="text-[9px] font-black uppercase tracking-[0.2em] text-[#F97316]">
            Imam MGK Academy
          </span>
          <span className="text-xs font-black text-slate-900">Admin Portal</span>
        </div>
        <div className="flex items-center gap-2">
          <Link
            href="/"
            className="text-[10px] font-bold text-slate-500 hover:text-[#F97316] px-2 py-1 rounded bg-slate-50 transition-colors"
          >
            Situs ↗
          </Link>
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-1.5 rounded-lg bg-slate-50 text-slate-600 hover:bg-slate-100 transition-all cursor-pointer"
            aria-label="Toggle Menu"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth="2"
              stroke="currentColor"
              className="w-5 h-5"
            >
              {isMobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </header>

      {/* Mobile Menu Dropdown */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-slate-100 px-4 py-3 shadow-md z-40 space-y-4 animate-fadeIn">
          {menuSections.map((section, idx) => (
            <div key={idx} className="space-y-1.5">
              <p className="text-[9px] font-black uppercase tracking-[0.25em] text-slate-400 px-2">
                {section.title}
              </p>
              <div className="space-y-1">
                {section.items.map((item) => {
                  const isActive = pathname === item.href || pathname.startsWith(item.href + "/");
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider transition-all ${isActive
                        ? "bg-orange-50 text-[#F97316]"
                        : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
                        }`}
                    >
                      {item.icon(isActive)}
                      {item.label}
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}

          <div className="h-px bg-slate-100" />

          {/* Mobile Profile & Logout */}
          {status !== "loading" && (
            <div className="flex items-center justify-between px-2 py-1">
              <div className="flex items-center gap-3">
                <div className="h-8 w-8 rounded-full bg-orange-100 flex items-center justify-center text-[#F97316] text-xs font-black">
                  {userInitial}
                </div>
                <div>
                  <span className="block text-xs font-extrabold text-slate-800">
                    {session?.user?.name || "Admin"}
                  </span>
                  <span className="block text-[9px] font-bold text-slate-400 uppercase tracking-wider">
                    {(session?.user as any)?.role || "Administrator"}
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <Link
                  href="/ganti-password"
                  onClick={() => setIsMobileMenuOpen(false)}
                  title="Ganti Password"
                  className="text-slate-400 hover:text-[#F97316] p-1.5 rounded-lg hover:bg-slate-50 transition-all cursor-pointer"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-4 w-4"
                  >
                    <path d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4" />
                  </svg>
                </Link>
                <button
                  onClick={() => signOut({ callbackUrl: "/login" })}
                  className="text-slate-400 hover:text-rose-600 p-1.5 rounded-lg hover:bg-slate-50 transition-all cursor-pointer"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-4 w-4"
                  >
                    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                    <polyline points="16 17 21 12 16 7" />
                    <line x1="21" y1="12" x2="9" y2="12" />
                  </svg>
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex w-64 bg-white text-slate-800 flex-col shrink-0 shadow-sm border-r border-slate-100">
        {/* Sidebar Header */}
        <div className="p-6 flex items-center justify-between">
          <div className="flex flex-col">
            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-[#F97316]">
              Imam MGK Academy
            </span>
            <div className="flex items-center gap-2 mt-1">
              <span className="text-sm font-black tracking-tight text-slate-900">Admin Portal</span>
            </div>
          </div>
          <Link
            href="/"
            className="text-[10px] font-bold text-slate-500 hover:text-[#F97316] px-2 py-1 rounded bg-slate-50 hover:bg-slate-100 transition-colors"
          >
            Situs ↗
          </Link>
        </div>

        {/* Divider */}
        <div className="h-px bg-slate-100 mx-6" />

        {/* Sidebar Menu */}
        <nav className="flex-grow p-4 mt-4 space-y-6">
          {menuSections.map((section, idx) => (
            <div key={idx} className="space-y-1.5">
              <p className="px-3 py-1.5 text-[9px] font-black uppercase tracking-[0.25em] text-slate-400">
                {section.title}
              </p>
              <div className="space-y-1">
                {section.items.map((item) => {
                  const isActive = pathname === item.href || pathname.startsWith(item.href + "/");
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider transition-all ${isActive
                        ? "bg-orange-50 text-[#F97316] border-l-2 border-[#F97316] pl-[10px]"
                        : "text-slate-600 hover:text-slate-900 hover:bg-slate-50/60"
                        }`}
                    >
                      {item.icon(isActive)}
                      {item.label}
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        {/* Sidebar Footer (Profile / Logout) */}
        <div className="p-4 border-t border-slate-100 bg-slate-50/40">
          {status === "loading" ? (
            <div className="h-10 flex items-center justify-center">
              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider animate-pulse">
                Memuat profil...
              </span>
            </div>
          ) : (
            <div className="flex items-center gap-3 px-2 py-1.5">
              <div className="h-8 w-8 rounded-full bg-orange-100 flex items-center justify-center text-[#F97316] text-xs font-black">
                {userInitial}
              </div>
              <div className="flex-grow min-w-0">
                <span className="block text-xs font-extrabold text-slate-800 truncate">
                  {session?.user?.name || "Admin"}
                </span>
                <span className="block text-[9px] font-bold text-slate-400 uppercase tracking-wider">
                  {(session?.user as any)?.role || "Administrator"}
                </span>
              </div>
              <div className="flex items-center gap-1 shrink-0">
                <Link
                  href="/ganti-password"
                  title="Ganti Password"
                  className="text-slate-400 hover:text-[#F97316] p-1.5 rounded-lg hover:bg-slate-100 transition-all cursor-pointer"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-4 w-4"
                  >
                    <path d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4" />
                  </svg>
                </Link>
                <button
                  onClick={() => signOut({ callbackUrl: "/login" })}
                  title="Keluar Panel"
                  className="text-slate-400 hover:text-rose-600 p-1.5 rounded-lg hover:bg-slate-100 transition-all cursor-pointer"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-4 w-4"
                  >
                    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                    <polyline points="16 17 21 12 16 7" />
                    <line x1="21" y1="12" x2="9" y2="12" />
                  </svg>
                </button>
              </div>
            </div>
          )}
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-grow p-4 sm:p-8 lg:max-h-screen lg:overflow-y-auto">
        {children}
      </main>
    </div>
  );
}
