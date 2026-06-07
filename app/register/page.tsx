"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { trpc } from "@/lib/trpc/client";
import { useSession } from "next-auth/react";

export default function RegisterPage() {
  const router = useRouter();
  const { status } = useSession();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [gender, setGender] = useState("Seks");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // Public registration is disabled, redirect to login
  useEffect(() => {
    router.replace("/login");
  }, [router]);

  const registerMutation = trpc.auth.register.useMutation({
    onSuccess: () => {
      setSuccess("Pendaftaran berhasil! Mengalihkan ke halaman masuk...");
      setTimeout(() => {
        router.push("/login");
      }, 1500);
    },
    onError: (err) => {
      setError(err.message || "Pendaftaran gagal. Silakan coba lagi.");
      setIsLoading(false);
    },
  });

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!name.trim()) return setError("Nama lengkap wajib diisi!");
    if (gender === "Seks") return setError("Silakan pilih jenis kelamin Anda!");
    if (!email.trim()) return setError("Email wajib diisi!");
    if (!phone.trim()) return setError("Nomor telepon wajib diisi!");
    if (!password) return setError("Kata sandi wajib diisi!");
    if (password !== confirmPassword) return setError("Konfirmasi kata sandi tidak cocok!");

    setIsLoading(true);
    registerMutation.mutate({
      name,
      email,
      phone,
      gender,
      password,
    });
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans select-none text-[#1C1C1C] relative">
      {/* Background Graphic elements */}
      <div className="absolute inset-0 bg-gradient-to-tr from-[#F97316]/10 to-amber-500/5 pointer-events-none z-0" />

      {/* Header / Navbar */}
      <Navbar />

      {/* Main Register Card Area */}
      <main className="flex-grow flex items-center justify-center pt-24 pb-12 px-4 z-10">
        <div className="bg-white rounded-3xl w-full max-w-md p-8 md:p-10 shadow-xl shadow-slate-200/50 flex flex-col gap-5 relative overflow-hidden">
          {/* Subtle Top Accent line */}
          <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-[#F97316] to-[#FBBF24]" />

          {/* Heading */}
          <div className="text-center">
            <h1 className="text-2xl font-black text-slate-800 tracking-tight mb-1">Daftar akun</h1>
            <p className="text-xs font-semibold text-slate-500">
              Lengkapi formulir di bawah ini untuk bergabung.
            </p>
          </div>

          {/* Success Message */}
          {success && (
            <div className="bg-emerald-50 border border-emerald-100 rounded-xl px-4 py-3 flex items-center gap-3 text-emerald-600 text-xs font-bold animate-fadeIn">
              <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>{success}</span>
            </div>
          )}

          {/* Error Message */}
          {error && (
            <div className="bg-red-50 border border-red-100 rounded-xl px-4 py-3 flex items-center gap-3 text-red-600 text-xs font-bold animate-fadeIn">
              <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
              <span>{error}</span>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleRegister} className="flex flex-col gap-4">
            {/* Name Input */}
            <div className="flex flex-col gap-1">
              <label htmlFor="login_user" className="text-[10px] font-black text-slate-700 uppercase tracking-wider">
                Nama Lengkap*
              </label>
              <input
                type="text"
                id="login_user"
                placeholder="Masukkan nama di sini"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-100 focus:border-[#F97316] focus:bg-white text-sm font-semibold transition-all outline-none"
              />
            </div>

            {/* Gender Selection (Custom Dropdown matching original BVID 18) */}
            <div className="flex flex-col gap-1 relative">
              <label className="text-[10px] font-black text-slate-700 uppercase tracking-wider">
                Seks*
              </label>
              <button
                type="button"
                id="__BVID__18__BV_toggle_"
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-100 hover:bg-slate-100/50 text-sm font-semibold transition-all flex items-center justify-between text-left focus:border-[#F97316] outline-none cursor-pointer"
              >
                <span>{gender}</span>
                <svg className={`w-4 h-4 text-slate-400 transition-transform ${isDropdownOpen ? "rotate-180" : ""}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {isDropdownOpen && (
                <div className="absolute top-[102%] left-0 right-0 bg-white border border-slate-100 rounded-xl shadow-lg z-20 overflow-hidden py-1 animate-fadeIn">
                  <button
                    type="button"
                    onClick={() => { setGender("Laki-Laki"); setIsDropdownOpen(false); }}
                    className="w-full px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 text-left transition-colors"
                  >
                    Laki-Laki
                  </button>
                  <button
                    type="button"
                    onClick={() => { setGender("Perempuan"); setIsDropdownOpen(false); }}
                    className="w-full px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 text-left transition-colors"
                  >
                    Perempuan
                  </button>
                </div>
              )}
            </div>

            {/* Email Input */}
            <div className="flex flex-col gap-1">
              <label htmlFor="login_email" className="text-[10px] font-black text-slate-700 uppercase tracking-wider">
                Email*
              </label>
              <input
                type="email"
                id="login_email"
                placeholder="Masukkan email di sini"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-100 focus:border-[#F97316] focus:bg-white text-sm font-semibold transition-all outline-none"
              />
            </div>

            {/* Phone Input */}
            <div className="flex flex-col gap-1">
              <label htmlFor="login_phone" className="text-[10px] font-black text-slate-700 uppercase tracking-wider">
                Nomor Telepon*
              </label>
              <input
                type="tel"
                id="login_phone"
                placeholder="Masukkan nomor telepon di sini"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-100 focus:border-[#F97316] focus:bg-white text-sm font-semibold transition-all outline-none"
              />
            </div>

            {/* Password Input */}
            <div className="flex flex-col gap-1">
              <label htmlFor="login_password" className="text-[10px] font-black text-slate-700 uppercase tracking-wider">
                Kata Sandi**
              </label>
              <input
                type="password"
                id="login_password"
                placeholder="Masukkan kata sandi di sini"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-100 focus:border-[#F97316] focus:bg-white text-sm font-semibold transition-all outline-none"
              />
            </div>

            {/* Confirm Password Input */}
            <div className="flex flex-col gap-1">
              <label htmlFor="login_confirm_password" className="text-[10px] font-black text-slate-700 uppercase tracking-wider">
                Masukkan Kembali Kata Sandi*
              </label>
              <input
                type="password"
                id="login_confirm_password"
                placeholder="Masukkan kembali kata sandi*"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-100 focus:border-[#F97316] focus:bg-white text-sm font-semibold transition-all outline-none"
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
                "Daftar"
              )}
            </button>
          </form>

          {/* Divider */}
          <div className="relative flex items-center justify-center my-1 select-none">
            <hr className="w-full border-slate-100" />
            <span className="absolute bg-white px-3 text-[10px] font-extrabold text-slate-400 uppercase tracking-widest">
              Atau
            </span>
          </div>

          {/* Link to Login */}
          <div className="text-center text-xs font-bold text-slate-600 select-none">
            <span>Sudah punya akun? </span>
            <Link href="/login" className="text-[#F97316] hover:underline">
              Masuk
            </Link>
          </div>
        </div>
      </main>

      {/* Footer */}
      <Footer minimal />
    </div>
  );
}
