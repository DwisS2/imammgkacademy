"use client";

import React, { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleReset = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!email.trim()) {
      setError("Email wajib diisi!");
      return;
    }

    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);
      setSuccess("Tautan pemulihan kata sandi telah dikirim ke email Anda!");
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans select-none text-[#1C1C1C] relative">
      {/* Background Graphic */}
      <div className="absolute inset-0 bg-gradient-to-tr from-[#F97316]/10 to-amber-500/5 pointer-events-none z-0" />

      {/* Header */}
      <Navbar />

      {/* Main recovery Card Area */}
      <main className="flex-grow flex items-center justify-center pt-24 pb-12 px-4 z-10">
        <div className="bg-white rounded-3xl w-full max-w-md p-8 md:p-10 shadow-xl shadow-slate-200/50 flex flex-col gap-6 relative overflow-hidden">
          {/* Subtle Top Accent line */}
          <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-[#F97316] to-[#FBBF24]" />

          {/* Heading */}
          <div className="text-center">
            <h1 className="text-2xl font-black text-slate-800 tracking-tight mb-2">Lupa Kata Sandi</h1>
            <p className="text-xs font-semibold text-slate-500">
              Masukkan alamat email Anda untuk menerima tautan pemulihan kata sandi.
            </p>
          </div>

          {/* Messages */}
          {success && (
            <div className="bg-emerald-50 border border-emerald-100 rounded-xl px-4 py-3 flex items-center gap-3 text-emerald-600 text-xs font-bold animate-fadeIn">
              <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>{success}</span>
            </div>
          )}

          {error && (
            <div className="bg-red-50 border border-red-100 rounded-xl px-4 py-3 flex items-center gap-3 text-red-600 text-xs font-bold animate-fadeIn">
              <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
              <span>{error}</span>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleReset} className="flex flex-col gap-5">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="recovery_email" className="text-xs font-black text-slate-700 uppercase tracking-wider">
                Alamat Email
              </label>
              <input
                type="email"
                id="recovery_email"
                placeholder="Masukkan email terdaftar Anda"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-100 focus:border-[#F97316] focus:bg-white text-sm font-semibold transition-all outline-none"
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3.5 mt-2 rounded-xl bg-[#F97316] hover:bg-[#EA580C] text-white font-extrabold text-xs uppercase tracking-wider shadow-lg shadow-orange-500/15 transition-all duration-300 hover:scale-[1.02] active:scale-98 flex items-center justify-center cursor-pointer"
            >
              {isLoading ? (
                <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
              ) : (
                "Kirim Tautan Pemulihan"
              )}
            </button>
          </form>

          {/* Link to Login */}
          <div className="text-center text-xs font-bold text-slate-600 select-none">
            <Link href="/login" className="text-[#F97316] hover:underline">
              Kembali ke Halaman Masuk
            </Link>
          </div>
        </div>
      </main>

      {/* Footer */}
      <Footer minimal />
    </div>
  );
}
