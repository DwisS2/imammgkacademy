"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { signIn, useSession, getSession } from "next-auth/react";

export default function LoginPage() {
  const router = useRouter();
  const { data: session, status } = useSession();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // Check if already logged in
  useEffect(() => {
    if (new URLSearchParams(window.location.search).get("reason") === "session-replaced") {
      setError("Akun ini baru saja digunakan di perangkat lain. Sesi di perangkat ini sudah keluar.");
    }

    if (status === "authenticated") {
      const isAdmin = (session?.user as any)?.role === "admin";
      router.push(isAdmin ? "/admin" : "/kaigofukushi-tryout");
    }
  }, [status, session, router]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!email.trim() || !password.trim()) {
      setError("Email dan kata sandi wajib diisi!");
      return;
    }

    setIsLoading(true);

    try {
      const res = await signIn("credentials", {
        redirect: false,
        email,
        password,
      });

      if (res?.error) {
        setError("Email atau kata sandi salah!");
        setIsLoading(false);
      } else {
        // Write to localstorage for backwards compatibility with non-migrated pages
        localStorage.setItem("isLoggedIn", "true");
        localStorage.setItem("userEmail", email);
        
        // Get current session to check user role
        const currentSession = await getSession();
        const isAdmin = (currentSession?.user as any)?.role === "admin";
        
        // Use window.location.replace instead of router.push to force a full page reload.
        // This ensures NextAuth session cookies are fully recognized and synced on the target page.
        const searchParams = new URLSearchParams(window.location.search);
        const nextUrl = searchParams.get("next") || (isAdmin ? "/admin" : "/kaigofukushi-tryout");
        window.location.replace(nextUrl);
      }
    } catch (err) {
      setError("Terjadi kesalahan. Silakan coba lagi.");
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#fffaf5] flex flex-col font-sans select-none text-[#1C1C1C] relative">
      {/* Background Graphic elements */}
      <div className="absolute inset-0 bg-gradient-to-tr from-[#F97316]/5 to-amber-500/[0.02] pointer-events-none z-0" />

      {/* Header / Navbar */}
      <Navbar />

      {/* Main Login Card Area */}
      <main className="flex-grow flex items-center justify-center pt-24 pb-12 px-4 z-10">
        <div className="bg-white rounded-[32px] w-full max-w-md p-8 md:p-10 shadow-[0_15px_50px_-12px_rgba(127,64,15,0.06)] border border-orange-100/20 flex flex-col gap-6 relative overflow-hidden">
          {/* Subtle Top Accent line */}
          <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-[#F97316] to-[#FBBF24]" />

          {/* Heading */}
          <div className="text-center">
            <h1 className="text-2xl font-black text-slate-800 tracking-tight mb-2">Masuk</h1>
            <p className="text-xs font-semibold text-slate-500">
              Selamat datang! Masuk untuk melanjutkan pembelajaran Anda.
            </p>
          </div>

          {/* Error Message */}
          {error && (
            <div className="bg-red-50 border border-red-100/50 rounded-2xl px-4 py-3 flex items-center gap-3 text-red-600 text-xs font-bold animate-fadeIn">
              <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
              <span>{error}</span>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleLogin} className="flex flex-col gap-5">
            {/* Email Input */}
            <div className="flex flex-col gap-1.5">
              <label htmlFor="login_email" className="text-[10px] font-black text-slate-500 uppercase tracking-widest">
                Email / Nomor Telepon
              </label>
              <input
                type="email"
                id="login_email"
                placeholder="Masukkan email di sini"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3.5 rounded-2xl bg-slate-50/50 border border-orange-100/50 focus:border-[#F97316] focus:bg-white focus:ring-4 focus:ring-[#F97316]/5 text-sm font-semibold transition-all duration-300 outline-none"
              />
            </div>

            {/* Password Input */}
            <div className="flex flex-col gap-1.5">
              <label htmlFor="login_password" className="text-[10px] font-black text-slate-500 uppercase tracking-widest">
                Kata Sandi
              </label>
              <input
                type="password"
                id="login_password"
                placeholder="Masukkan kata sandi di sini"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3.5 rounded-2xl bg-slate-50/50 border border-orange-100/50 focus:border-[#F97316] focus:bg-white focus:ring-4 focus:ring-[#F97316]/5 text-sm font-semibold transition-all duration-300 outline-none"
              />
            </div>

            {/* Remember Me & Forgot Password */}
            <div className="flex items-center justify-between text-xs font-bold text-slate-600 select-none">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  id="__BVID__19"
                  className="rounded text-[#F97316] focus:ring-[#F97316] cursor-pointer"
                />
                <span className="text-slate-500 text-[11px]">Ingat kata sandi</span>
              </label>
              <Link href="/forgot-password" className="text-slate-400 hover:text-[#F97316] transition-colors text-[11px]">
                Lupa Kata Sandi?
              </Link>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3.5 mt-2 rounded-2xl bg-[#F97316] hover:bg-[#EA580C] text-white font-extrabold text-xs uppercase tracking-widest shadow-lg shadow-orange-500/15 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center cursor-pointer"
            >
              {isLoading ? (
                <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
              ) : (
                "Masuk"
              )}
            </button>
          </form>

          <div className="h-px bg-orange-100/20 my-1" />

          <div className="text-center text-xs font-bold text-slate-600 select-none">
            <span className="text-[11px] text-slate-400">Untuk akses login, silakan </span>
            <a
              href="https://wa.me/6285780123448?text=Halo%20Admin%20KaigoLearn%2C%20saya%20butuh%20bantuan%20untuk%20akses%20login%20akun%20saya."
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#F97316] hover:text-[#EA580C] hover:underline transition-colors text-[11px] font-extrabold"
            >
              Hubungi WA Admin
            </a>
          </div>
        </div>
      </main>

      {/* Footer */}
      <Footer minimal />
    </div>
  );
}
