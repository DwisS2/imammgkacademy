"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { trpc } from "@/lib/trpc/client";
import GuestLimitModal from "@/components/GuestLimitModal";


export default function MogiCatalogPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const isGuest = status === "unauthenticated";
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const { data: exams = [], isLoading: examsLoading } = trpc.mogi.getExams.useQuery(undefined, {
    enabled: isAuthenticated,
  });

  const { data: examProgress = [] } = trpc.mogi.getMyExamProgress.useQuery(undefined, {
    enabled: isAuthenticated,
  });

  const { data: activeSections = [] } = trpc.mogi.getActiveSections.useQuery(undefined, {
    enabled: isAuthenticated,
  });

  useEffect(() => {
    if (status === "loading") return;
    if (isGuest) return;
    // NextAuth session is the source of truth; localStorage may be absent
    // after the legacy session flag is cleared.
    if (!session) { router.push("/login"); return; }

    const role = (session.user as { role?: string })?.role;
    const allowedMenus = (session.user as { allowedMenus?: string[] })?.allowedMenus || [];
    const accessExpirationDate = (session.user as { accessExpirationDate?: string })?.accessExpirationDate;
    const isExpired = accessExpirationDate ? new Date() > new Date(accessExpirationDate) : false;

    if (role !== "admin" && (isExpired || !allowedMenus.includes("kaigofukushi-mogi"))) {
      router.push(isExpired ? "/access-denied?expired=true" : "/access-denied"); return;
    }

    setIsAuthenticated(true);
  }, [router, session, status]);

  if (isGuest) {
    return (
      <>
        <Navbar />
        <div className="min-h-screen bg-[#fffaf5] flex flex-col items-center justify-center pt-[84px] pb-16 px-4">
          <GuestLimitModal isOpen={true} featureName="模擬試験 (Ujian Simulasi)" />
        </div>
        <Footer />
      </>
    );
  }

  if (!isAuthenticated || examsLoading) {
    return (
      <div className="min-h-screen bg-[#fffaf5] flex items-center justify-center">
        <span className="text-xs font-black uppercase tracking-widest text-[#F97316] animate-pulse">
          {!isAuthenticated ? "Memeriksa autentikasi..." : "Memuat data ujian..."}
        </span>
      </div>
    );
  }

  // Build progress map from DB sessions
  const progressMap = new Map(examProgress.map((p) => [p.examId, p]));
  const featuredExam = exams.find((e) => e.isActive);

  return (
    <div className="min-h-screen bg-[#fffaf5] flex flex-col">
      <Navbar />

      {/* ── HERO ──────────────────────────────────────────────────────────────── */}
      <section className="bg-[#0c1827] pt-[72px] overflow-hidden">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">

            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-[#F97316]/40 bg-[#F97316]/10 px-3 py-1 text-[10px] font-black uppercase tracking-[0.18em] text-[#FDBA74]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#F97316]" />
                介護福祉士 国家試験対策
              </div>
              <h1 className="mt-5 text-4xl font-black leading-none text-white sm:text-5xl lg:text-6xl">模擬試験</h1>
              <p className="mt-2 text-lg font-bold text-[#F97316]">Ujian Simulasi Nasional</p>
              <p className="mt-4 max-w-md text-sm font-semibold leading-relaxed text-white/55">
                Kerjakan {featuredExam?.totalQuestions ?? 125} soal dalam format ujian resmi. Submit sekaligus, lalu lihat analisis
                lengkap per bidang — termasuk pembahasan dan kata kunci 国家試験.
              </p>
              <div className="mt-7 flex items-center gap-6">
                <div>
                  <p className="text-[9px] font-black uppercase tracking-widest text-white/30">Total Soal</p>
                  <p className="mt-0.5 text-3xl font-black leading-none text-white">{featuredExam?.totalQuestions ?? "—"}</p>
                </div>
                <div>
                  <p className="text-[9px] font-black uppercase tracking-widest text-white/30">Lulus ≥</p>
                  <p className="mt-0.5 text-3xl font-black leading-none text-[#F97316]">{featuredExam?.passingScore ?? "—"}</p>
                </div>
                <div className="h-8 w-px bg-white/10 mx-2" />
                <div>
                  <p className="text-[9px] font-black uppercase tracking-widest text-white/30">Sumber</p>
                  <p className="mt-0.5 text-sm font-black text-white/60">{featuredExam?.source ?? "中央法規"}</p>
                </div>
              </div>
              {exams.find((e) => e.isActive) && (
                <Link
                  href={`/kaigofukushi-tryout/mogi/${exams.find((e) => e.isActive)!.id}`}
                  className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#F97316] px-7 py-3.5 text-sm font-black text-white shadow-[0_8px_24px_rgba(249,115,22,0.4)] transition-all hover:-translate-y-0.5 hover:bg-[#EA580C] active:scale-95"
                >
                  Mulai Tryout Sekarang
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                  </svg>
                </Link>
              )}
            </div>

            {/* Hero visualization card */}
            <div className="relative hidden lg:block">
              <div className="absolute -top-12 -right-12 w-48 h-48 rounded-full bg-[#F97316]/10 blur-3xl pointer-events-none" />
              <div className="absolute -bottom-8 -left-8 w-32 h-32 rounded-full bg-orange-600/8 blur-2xl pointer-events-none" />
              <div className="relative rounded-2xl bg-white/5 border border-white/10 overflow-hidden">
                <div className="flex items-center justify-between gap-3 px-5 py-4 border-b border-white/8">
                  <div>
                    <p className="text-[9px] font-black uppercase tracking-[0.18em] text-[#F97316]">{featuredExam?.round ?? "模擬試験"}</p>
                    <p className="mt-0.5 text-sm font-black text-white">{featuredExam?.totalQuestions ?? 125} Soal</p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 border border-emerald-500/25 px-2.5 py-1 text-[9px] font-black uppercase tracking-wider text-emerald-400">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    Tersedia
                  </span>
                </div>
                <div className="px-5 py-4 space-y-2.5">
                  {(() => {
                    const heroMax = activeSections.reduce((m, s) => Math.max(m, s.questionCount), 1);
                    return activeSections.map((sec, i) => (
                      <div key={sec.id} className="flex items-center gap-3">
                        <p className="w-36 shrink-0 text-[10px] font-semibold text-white/45 truncate">{sec.label}</p>
                        <div className="flex-1 h-2 rounded-full bg-white/5 overflow-hidden">
                          <div className="h-full rounded-full" style={{ width: `${(sec.questionCount / heroMax) * 100}%`, background: i < 3 ? "rgba(249,115,22,0.85)" : i < 7 ? "rgba(249,115,22,0.55)" : "rgba(249,115,22,0.30)" }} />
                        </div>
                        <span className="w-8 shrink-0 text-right text-[9px] font-black text-white/30">{sec.questionCount}</span>
                      </div>
                    ));
                  })()}
                </div>
                <div className="px-5 py-3 border-t border-white/8 bg-white/3 flex items-center justify-between">
                  <p className="text-[9px] font-semibold text-white/30">Standar lulus: {featuredExam?.passingScore ?? 75} / {featuredExam?.totalQuestions ?? 125} soal</p>
                  <div className="flex items-center gap-1.5">
                    <div className="h-1.5 w-1.5 rounded-full bg-[#F97316]" />
                    <p className="text-[9px] font-black text-white/40">{featuredExam?.source ?? "中央法規"}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="h-8 bg-gradient-to-b from-transparent to-[#fffaf5]" />
      </section>

      {/* ── CATALOG ───────────────────────────────────────────────────────────── */}
      <main className="flex-grow mx-auto w-full max-w-7xl px-5 sm:px-6 lg:px-8 pt-6 pb-14">
        <div className="mb-6">
          <p className="text-[10px] font-black uppercase tracking-[0.18em] text-[#F97316]">Pilih Paket</p>
          <h2 className="mt-1 text-xl font-black text-slate-950 sm:text-2xl">Ujian yang tersedia</h2>
        </div>

        {exams.length === 0 ? (
          <div className="rounded-2xl border border-orange-100/30 bg-white p-10 text-center">
            <p className="text-sm font-black text-slate-400 uppercase tracking-widest">Belum ada ujian tersedia</p>
            <p className="mt-2 text-xs font-semibold text-slate-400">Admin perlu mengaktifkan paket ujian terlebih dahulu.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {exams.map((exam) => {
              const progress = progressMap.get(exam.id);
              const isActive = progress?.status === "active";
              const isCompleted = progress?.status === "completed";
              const answered = progress?.answered ?? 0;
              const correct = progress?.correct ?? 0;
              const isPassed = correct >= exam.passingScore;

              return (
                <div
                  key={exam.id}
                  className="group relative overflow-hidden rounded-2xl border border-orange-100/30 bg-white shadow-[0_8px_30px_rgba(127,64,15,0.04)] transition-all duration-300 hover:-translate-y-0.5 hover:border-orange-200/60 hover:shadow-[0_16px_48px_rgba(127,64,15,0.08)]"
                >
                  <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#F97316] via-amber-400 to-[#0c1827]" />

                  <div className="p-5 pt-6">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <div className="inline-flex items-center gap-1.5 rounded-full bg-[#0c1827] px-2.5 py-1 text-[9px] font-black uppercase tracking-[0.15em] text-orange-300">
                          {exam.round}
                        </div>
                        <h3 className="mt-2 text-base font-black leading-snug text-slate-950">
                          {exam.title.replace(" 模擬試験", "")}<br />
                          <span className="text-[#F97316]">模擬試験</span>
                        </h3>
                      </div>
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-orange-50 ring-1 ring-orange-100">
                        <svg className="h-5 w-5 text-[#F97316]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                        </svg>
                      </div>
                    </div>
                    <p className="mt-1 text-[10px] font-bold text-slate-400 uppercase tracking-wider">{exam.source}</p>

                    <div className="mt-4 grid grid-cols-3 gap-2">
                      <div className="rounded-xl bg-[#fffaf5] p-2.5 border border-orange-100/20 text-center">
                        <span className="block text-[8px] font-black uppercase tracking-widest text-slate-400">Soal</span>
                        <span className="mt-0.5 block text-lg font-black text-slate-900">{exam.totalQuestions}</span>
                      </div>
                      <div className="rounded-xl bg-[#fffaf5] p-2.5 border border-orange-100/20 text-center">
                        <span className="block text-[8px] font-black uppercase tracking-widest text-slate-400">Lulus ≥</span>
                        <span className="mt-0.5 block text-lg font-black text-[#F97316]">{exam.passingScore}</span>
                      </div>
                      <div className="rounded-xl bg-[#fffaf5] p-2.5 border border-orange-100/20 text-center">
                        <span className="block text-[8px] font-black uppercase tracking-widest text-slate-400">Sumber</span>
                        <span className="mt-0.5 block text-[10px] font-black text-slate-600 truncate">{exam.source}</span>
                      </div>
                    </div>

                    {/* Progress from DB session */}
                    {isActive && (
                      <div className="mt-3 rounded-xl bg-amber-50 border border-amber-100/60 px-3 py-2">
                        <div className="flex items-center justify-between gap-2 mb-1.5">
                          <span className="text-[10px] font-black text-amber-700">Sedang dikerjakan</span>
                          <span className="text-[10px] font-black text-amber-600">{answered}/{exam.totalQuestions}</span>
                        </div>
                        <div className="h-1.5 w-full rounded-full bg-amber-100 overflow-hidden">
                          <div className="h-full rounded-full bg-amber-400" style={{ width: `${(answered / exam.totalQuestions) * 100}%` }} />
                        </div>
                      </div>
                    )}

                    {isCompleted && (
                      <div className={`mt-3 rounded-xl px-3 py-2 border ${isPassed ? "bg-emerald-50 border-emerald-100/60" : "bg-red-50 border-red-100/60"}`}>
                        <div className="flex items-center justify-between gap-2">
                          <span className={`text-[10px] font-black ${isPassed ? "text-emerald-700" : "text-red-700"}`}>
                            {isPassed ? "Lulus ✓" : "Belum lulus"}
                          </span>
                          <span className={`text-base font-black ${isPassed ? "text-emerald-600" : "text-red-600"}`}>
                            {correct}/{exam.totalQuestions}
                          </span>
                        </div>
                      </div>
                    )}

                    <div className="mt-4">
                      <Link
                        href={`/kaigofukushi-tryout/mogi/${exam.id}`}
                        className="flex items-center justify-center gap-2 rounded-xl bg-[#F97316] py-3 text-xs font-black uppercase tracking-wider text-white shadow-sm transition-all hover:bg-[#EA580C] active:scale-[0.98]"
                      >
                        {isActive ? "Lanjutkan" : isCompleted ? "Lihat Hasil / Ulangi" : "Mulai Tryout"}
                        <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                        </svg>
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* How it works */}
        <div className="mt-8 rounded-2xl bg-[#0c1827] p-5 sm:p-6">
          <p className="text-[10px] font-black uppercase tracking-[0.2em] text-orange-300">Cara Kerja</p>
          <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {[
              { step: "01", title: "Pilih Paket", desc: "Pilih tahun ujian yang ingin disimulasikan." },
              { step: "02", title: "Kerjakan Semua Soal", desc: "Satu soal per layar. Navigasi bebas, bisa skip." },
              { step: "03", title: "Submit", desc: "Kumpulkan semua jawaban sekaligus di akhir." },
              { step: "04", title: "Analisis", desc: "Lihat skor, breakdown per seksi, dan pembahasan." },
            ].map((item) => (
              <div key={item.step} className="flex gap-3">
                <span className="text-2xl font-black text-[#F97316]/30 leading-none shrink-0">{item.step}</span>
                <div>
                  <p className="text-xs font-black text-white">{item.title}</p>
                  <p className="mt-1 text-[11px] font-semibold leading-relaxed text-white/45">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
