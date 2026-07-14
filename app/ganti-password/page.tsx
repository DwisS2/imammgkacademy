"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useSession } from "next-auth/react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { trpc } from "@/lib/trpc/client";

export default function ChangePasswordPage() {
  const router = useRouter();
  const { data: session, status } = useSession();
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Form states
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  
  // UI states
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // Authenticate user
  useEffect(() => {
    if (status === "loading") return;

    const isLoggedIn = localStorage.getItem("isLoggedIn");
    if (isLoggedIn !== "true" || !session) {
      router.push("/login");
      return;
    }

    setIsAuthenticated(true);
  }, [router, session, status]);

  // tRPC Mutation
  const changePasswordMutation = trpc.auth.changePassword.useMutation({
    onSuccess: (data) => {
      setSuccess(data.message || "Kata sandi Anda berhasil diperbarui!");
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
      setIsLoading(false);
      
      // Auto redirect back to home/tryout after 2 seconds
      setTimeout(() => {
        const role = (session?.user as any)?.role;
        if (role === "admin") {
          router.push("/admin/kaigofukushi");
        } else {
          router.push("/kaigofukushi-tryout");
        }
      }, 2000);
    },
    onError: (err) => {
      setError(err.message || "Gagal memperbarui kata sandi. Silakan coba lagi.");
      setIsLoading(false);
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!currentPassword) {
      setError("Kata sandi saat ini wajib diisi!");
      return;
    }
    if (newPassword.length < 6) {
      setError("Kata sandi baru minimal harus 6 karakter!");
      return;
    }
    if (newPassword !== confirmPassword) {
      setError("Konfirmasi kata sandi baru tidak cocok!");
      return;
    }

    setIsLoading(true);
    changePasswordMutation.mutate({
      currentPassword,
      newPassword,
    });
  };

  const role = (session?.user as any)?.role;
  const cancelHref = role === "admin" ? "/admin/kaigofukushi" : "/kaigofukushi-tryout";

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#fffaf5] flex items-center justify-center font-sans select-none">
        <span className="text-xs font-black uppercase tracking-widest text-[#F97316] animate-pulse">
          Memeriksa Autentikasi...
        </span>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#fffaf5] flex flex-col font-sans select-none text-[#1C1C1C] relative">
      {/* Soft gradient glow background */}
      <div className="absolute inset-0 bg-gradient-to-br from-orange-500/[0.03] via-transparent to-amber-500/[0.02] pointer-events-none z-0" />

      {/* Sticky Navbar */}
      <Navbar />

      {/* Main Content Area */}
      <main className="flex-grow flex items-center justify-center pt-28 pb-16 px-4 sm:px-6 lg:px-8 z-10">
        <div className="w-full max-w-4xl grid grid-cols-1 lg:grid-cols-[1fr_1.2fr] items-center gap-10 lg:gap-16">
          
          {/* Left Column: New Fox Mascot Graphic (Clean, borderless, floating) */}
          <div className="flex flex-col items-center justify-center relative order-last lg:order-first">
            {/* Subtle glowing circular background */}
            <div className="absolute w-64 h-64 sm:w-80 sm:h-80 rounded-full bg-orange-100/40 blur-3xl pointer-events-none" />
            
            <div className="relative w-48 h-48 sm:w-64 sm:h-64 lg:w-80 lg:h-80 flex items-center justify-center">
              <img
                src="/images/mascot/password-fox-mascot.webp"
                alt="Maskot Rubah Ganti Sandi"
                className="w-full h-auto object-contain max-h-[300px] drop-shadow-xl animate-none"
              />
            </div>
            
            <div className="mt-4 text-center max-w-xs relative z-10">
              <p className="text-xs font-black uppercase tracking-[0.15em] text-[#F97316] mb-1">Keamanan Akun</p>
              <p className="text-[11px] font-bold text-slate-400 leading-relaxed">
                Jaga kerahasiaan kata sandi Anda dan perbarui secara berkala demi keamanan data belajar Anda.
              </p>
            </div>
          </div>

          {/* Right Column: Change Password Card Form */}
          <div className="flex flex-col gap-6">
            <div className="bg-white rounded-[32px] p-6 sm:p-10 shadow-[0_15px_50px_-12px_rgba(127,64,15,0.06)] border border-orange-100/20 relative overflow-hidden">
              {/* Top accent gradient line */}
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-[#F97316] to-[#FBBF24]" />
              
              <div className="mb-6 text-center lg:text-left">
                <h1 className="text-2xl font-black text-slate-800 tracking-tight">Ganti Kata Sandi</h1>
                <p className="text-xs font-semibold text-slate-400 mt-1">
                  Perbarui kata sandi akun Anda dengan aman di sini.
                </p>
              </div>

              {/* Alert Messages */}
              {error && (
                <div className="mb-5 bg-red-50 border border-red-100/50 rounded-2xl px-4 py-3 flex items-center gap-3 text-red-600 text-xs font-bold animate-fadeIn">
                  <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                  <span>{error}</span>
                </div>
              )}

              {success && (
                <div className="mb-5 bg-emerald-50 border border-emerald-100/50 rounded-2xl px-4 py-3 flex items-center gap-3 text-emerald-600 text-xs font-bold animate-fadeIn">
                  <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span>{success}</span>
                </div>
              )}

              {/* Form */}
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                {/* Current Password */}
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="current_password" className="text-[10px] font-black text-slate-500 uppercase tracking-widest">
                    Kata Sandi Saat Ini
                  </label>
                  <input
                    type="password"
                    id="current_password"
                    placeholder="Masukkan kata sandi lama Anda"
                    value={currentPassword}
                    onChange={(e) => setCurrentPassword(e.target.value)}
                    className="w-full px-4 py-3.5 rounded-2xl bg-slate-50/50 border border-orange-100/50 focus:border-[#F97316] focus:bg-white focus:ring-4 focus:ring-[#F97316]/5 text-sm font-semibold transition-all duration-300 outline-none"
                    autoComplete="current-password"
                  />
                </div>

                {/* New Password */}
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="new_password" className="text-[10px] font-black text-slate-500 uppercase tracking-widest">
                    Kata Sandi Baru
                  </label>
                  <input
                    type="password"
                    id="new_password"
                    placeholder="Minimal 6 karakter"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    className="w-full px-4 py-3.5 rounded-2xl bg-slate-50/50 border border-orange-100/50 focus:border-[#F97316] focus:bg-white focus:ring-4 focus:ring-[#F97316]/5 text-sm font-semibold transition-all duration-300 outline-none"
                    autoComplete="new-password"
                  />
                </div>

                {/* Confirm New Password */}
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="confirm_password" className="text-[10px] font-black text-slate-500 uppercase tracking-widest">
                    Konfirmasi Kata Sandi Baru
                  </label>
                  <input
                    type="password"
                    id="confirm_password"
                    placeholder="Ulangi kata sandi baru"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="w-full px-4 py-3.5 rounded-2xl bg-slate-50/50 border border-orange-100/50 focus:border-[#F97316] focus:bg-white focus:ring-4 focus:ring-[#F97316]/5 text-sm font-semibold transition-all duration-300 outline-none"
                    autoComplete="new-password"
                  />
                </div>

                {/* Submit & Back buttons */}
                <div className="flex flex-col sm:flex-row gap-3 mt-4">
                  <button
                    type="submit"
                    disabled={isLoading}
                    className="flex-grow py-3.5 rounded-2xl bg-[#F97316] hover:bg-[#EA580C] text-white font-extrabold text-xs uppercase tracking-widest shadow-lg shadow-orange-500/15 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2 cursor-pointer"
                  >
                    {isLoading ? (
                      <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                      </svg>
                    ) : (
                      <>
                        <span>Simpan Perubahan</span>
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                      </>
                    )}
                  </button>

                  <Link
                    href={cancelHref}
                    className="px-6 py-3.5 rounded-2xl border border-orange-100/30 bg-white hover:bg-slate-50/50 text-slate-600 font-extrabold text-xs uppercase tracking-widest transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] text-center flex items-center justify-center cursor-pointer"
                  >
                    Batal
                  </Link>
                </div>
              </form>
            </div>
          </div>

        </div>
      </main>

      {/* Footer */}
      <Footer minimal />
    </div>
  );
}
