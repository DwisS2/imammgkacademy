/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable react-hooks/set-state-in-effect */
"use client";

import React, { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { trpc } from "@/lib/trpc/client";
import {
  KAIGO_CONFIG_STORAGE_KEY,
  stripHtml,
} from "@/lib/kaigofukushi/helpers";
import type { KaigoTryoutConfig } from "@/lib/kaigofukushi/types";


type CatalogMode = "year" | "subject" | "unit";

export default function KaigofukushiTryoutPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const isGuest = status === "unauthenticated";
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [mode, setMode] = useState<CatalogMode>("year");
  const [selectionOpen, setSelectionOpen] = useState(false);
  const [selectionTitle, setSelectionTitle] = useState("");
  const [showAbandonConfirm, setShowAbandonConfirm] = useState(false);
  const [pendingConfig, setPendingConfig] = useState<KaigoTryoutConfig | null>(null);

  // Bookmark review modal states
  const [selectedQuestionForModal, setSelectedQuestionForModal] = useState<any | null>(null);
  const [isReviewModalOpen, setIsReviewModalOpen] = useState(false);
  const [bookmarkToDelete, setBookmarkToDelete] = useState<string | null>(null);
  const [showAllHistory, setShowAllHistory] = useState(false);
  const [bookmarkError, setBookmarkError] = useState<string | null>(null);

  // Load data via tRPC — enabled hanya setelah autentikasi selesai
  const { data: kaigoYears = [], isLoading: isLoadingYears } = trpc.questions.years.useQuery(
    undefined,
    { enabled: isAuthenticated }
  );
  const { data: kaigoSubjects = [], isLoading: isLoadingSubjects } = trpc.questions.subjects.useQuery(
    undefined,
    { enabled: isAuthenticated }
  );
  const { data: kaigoUnits = [] } = trpc.questions.units.useQuery(
    { subjectId: mode === "unit" ? undefined : undefined },
    { enabled: isAuthenticated }
  );
  const { data: history = [] } = trpc.progress.history.useQuery(undefined, {
    enabled: isAuthenticated,
  });
  const { data: statsOverview } = trpc.stats.overview.useQuery(undefined, {
    enabled: isAuthenticated,
  });
  const { data: statsBySubject = [] } = trpc.stats.bySubject.useQuery(undefined, {
    enabled: isAuthenticated,
  });
  const { data: statsByUnit = [] } = trpc.stats.byUnit.useQuery(undefined, {
    enabled: isAuthenticated,
  });

  // Bookmarks list query
  const { data: dbBookmarks = [], refetch: refetchBookmarks } = trpc.bookmarks.list.useQuery(undefined, {
    enabled: isAuthenticated,
  });

  const toggleBookmarkMutation = trpc.bookmarks.toggle.useMutation({
    onSuccess: () => {
      refetchBookmarks();
      setBookmarkError(null);
    },
    onError: () => {
      setBookmarkError("Gagal mengubah penanda. Coba lagi.");
    },
  });

  // Selection list query on-demand
  const [selectionFilter, setSelectionFilter] = useState<{ year?: number; subjectId?: number; unitId?: string } | null>(null);
  const { data: selectionQuestions = [], isLoading: isLoadingSelectionQuestions } = trpc.questions.listSummary.useQuery(
    selectionFilter ?? undefined,
    { enabled: isAuthenticated && selectionFilter !== null }
  );
  const [selectedQuestionIds, setSelectedQuestionIds] = useState<string[]>([]);

  // Mutation to fetch random questions on-demand
  const getRandomIdsMutation = trpc.questions.randomIds.useMutation({
    onSuccess: (ids) => {
      startTryout({
        mode: "selection",
        title: "10 Soal Acak",
        questionIds: ids,
      });
    },
  });
  const abandonSessionMutation = trpc.progress.abandonSession.useMutation();

  useEffect(() => {
    if (status === "loading") return;
    if (isGuest) return;

    // NextAuth session is the source of truth. The local flag is only a
    // legacy compatibility value and can be cleared when another device
    // replaces the active session.
    if (!session) {
      router.push("/login");
      return;
    }

    const role = (session.user as any)?.role;
    const allowedMenus = (session.user as any)?.allowedMenus || [];
    const accessExpirationDate = (session.user as any)?.accessExpirationDate;
    const isExpired = accessExpirationDate
      ? new Date() > new Date(accessExpirationDate)
      : false;

    if (role !== "admin" && (isExpired || !allowedMenus.includes("kaigofukushi-tryout"))) {
      router.push(isExpired ? "/access-denied?expired=true" : "/access-denied");
      return;
    }

    setIsAuthenticated(true);
  }, [router, session, status, isGuest]);

  const totalQuestions = useMemo(
    () => kaigoYears.reduce((sum, item) => sum + (item.count || 0), 0),
    [kaigoYears]
  );
  const totalYears = kaigoYears.length;
  const totalSubjects = kaigoSubjects.length;

  const startTryout = (config: KaigoTryoutConfig) => {
    const prevSessionId = localStorage.getItem("kaigofukushi_active_session_id");
    if (prevSessionId) {
      setPendingConfig(config);
      setShowAbandonConfirm(true);
    } else {
      localStorage.setItem(KAIGO_CONFIG_STORAGE_KEY, JSON.stringify(config));
      router.push("/kaigofukushi-tryout/quiz");
    }
  };

  const confirmAbandonSession = () => {
    const prevSessionId = localStorage.getItem("kaigofukushi_active_session_id");
    if (prevSessionId) {
      abandonSessionMutation.mutate({ sessionId: prevSessionId });
      localStorage.removeItem(`kaigofukushi_time_spent_${prevSessionId}`);
      localStorage.removeItem("kaigofukushi_active_session_id");
    }
    if (pendingConfig) {
      localStorage.setItem(KAIGO_CONFIG_STORAGE_KEY, JSON.stringify(pendingConfig));
      router.push("/kaigofukushi-tryout/quiz");
    }
    setShowAbandonConfirm(false);
    setPendingConfig(null);
  };

  const cancelAbandonSession = () => {
    setShowAbandonConfirm(false);
    setPendingConfig(null);
  };

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (isReviewModalOpen) {
        setIsReviewModalOpen(false);
        setSelectedQuestionForModal(null);
      } else if (showAbandonConfirm) {
        cancelAbandonSession();
      } else if (selectionOpen) {
        setSelectionOpen(false);
      }
    };
    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [isReviewModalOpen, showAbandonConfirm, selectionOpen]);

  const openSelection = (title: string, filter: { year?: number; subjectId?: number; unitId?: string }) => {
    setSelectionTitle(title);
    setSelectionFilter(filter);
    setSelectedQuestionIds([]);
    setSelectionOpen(true);
  };

  useEffect(() => {
    if (selectionQuestions.length > 0 && selectionOpen) {
      setSelectedQuestionIds(selectionQuestions.map((q) => q.id));
    }
  }, [selectionQuestions, selectionOpen]);

  const startSelectedQuestions = () => {
    if (selectedQuestionIds.length === 0) return;

    startTryout({
      mode: "selection",
      title: selectionTitle,
      questionIds: selectedQuestionIds,
    });
  };

  if (status === "loading") {
    return (
      <div className="min-h-screen bg-[#fffaf5] flex items-center justify-center font-sans">
        <span className="text-xs font-black uppercase tracking-widest text-[#F97316] animate-pulse">
          Memeriksa autentikasi...
        </span>
      </div>
    );
  }

  if (isGuest) {
    return (
      <div className="min-h-screen bg-[#fffaf5] flex flex-col font-sans text-slate-900 relative">
        <div className="absolute inset-0 bg-gradient-to-tr from-[#F97316]/5 to-amber-500/[0.02] pointer-events-none z-0" />
        <Navbar />
        <main className="flex-grow w-full max-w-7xl mx-auto px-3 sm:px-6 pt-20 sm:pt-24 pb-10 sm:pb-14 z-10">
          <div className="mb-4 flex items-center gap-3 rounded-2xl border border-orange-100 bg-orange-50/60 px-4 py-3">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4 text-[#F97316] shrink-0">
              <circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" />
            </svg>
            <p className="text-xs font-bold text-slate-700">
              <span className="font-black text-[#F97316]">Mode Percobaan</span> — Coba 5 soal gratis tanpa login. <Link href="/register" className="underline text-[#F97316] font-black">Daftar</Link> untuk akses penuh.
            </p>
          </div>

          <section className="relative overflow-hidden rounded-[28px] border border-orange-100/40 bg-[#fff8ef] shadow-[0_8px_30px_rgba(127,64,15,0.02)]">
            <div className="absolute inset-x-0 top-0 h-1 bg-[#F97316]" />
            <div className="grid grid-cols-1 gap-4 px-4 py-5 sm:px-7 sm:py-7 lg:grid-cols-[1fr_330px] lg:items-end">
              <div className="relative z-10 max-w-3xl">
                <div className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1.5 text-[10px] font-black uppercase tracking-[0.18em] text-[#F97316] shadow-sm ring-1 ring-orange-100/50">
                  <span className="h-2 w-2 rounded-full bg-[#F97316]" />
                  過去問
                </div>
                <h1 className="mt-4 text-[1.85rem] leading-[1.05] sm:text-5xl sm:leading-[1.02] font-black tracking-tight text-slate-950">
                  Latihan ujian kaigo yang lebih ringan dibuka setiap hari.
                </h1>
                <p className="mt-3 max-w-2xl text-[13px] sm:text-[15px] font-bold leading-6 sm:leading-7 text-slate-600">
                  Coba 5 soal gratis sekarang. Daftar untuk akses ke ribuan soal latihan kaigofukushishi.
                </p>
                <div className="mt-6 flex flex-col sm:flex-row gap-3">
                  <Link
                    href="/kaigofukushi-tryout/quiz"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#F97316] px-6 py-3.5 text-sm font-black text-white shadow-sm hover:bg-[#EA580C] active:scale-[0.98] transition-all"
                  >
                    Coba 5 Soal Gratis →
                  </Link>
                  <Link
                    href="/register"
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-orange-200 bg-white px-6 py-3.5 text-sm font-black text-[#F97316] hover:bg-orange-50 active:scale-[0.98] transition-all"
                  >
                    Daftar Sekarang
                  </Link>
                </div>
              </div>
              <div className="relative min-h-[170px] overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-orange-100/50 sm:min-h-[230px] lg:min-h-[280px]">
                <div className="absolute left-4 top-4 z-10 rounded-2xl bg-slate-950 px-3 py-2 text-white shadow-sm">
                  <p className="text-[9px] font-black uppercase tracking-widest text-orange-200">Mode belajar</p>
                  <p className="mt-1 text-xs font-black">Furigana ON/OFF</p>
                </div>
                <Image
                  src="/images/kaigo/kaigo-study-mascot.webp"
                  alt="Maskot belajar kaigofukushishi"
                  width={330}
                  height={330}
                  priority
                  className="absolute bottom-[-18px] right-[-10px] h-[210px] w-auto object-contain sm:h-[285px] lg:h-[330px]"
                />
              </div>
            </div>
          </section>
        </main>
        <Footer />
      </div>
    );
  }

  if (!isAuthenticated || isLoadingYears || isLoadingSubjects) {
    return (
      <div className="min-h-screen bg-[#fffaf5] flex items-center justify-center font-sans">
        <span className="text-xs font-black uppercase tracking-widest text-[#F97316] animate-pulse">
          {!isAuthenticated ? "Memeriksa autentikasi..." : "Memuat bank soal dari database..."}
        </span>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#fffaf5] flex flex-col font-sans text-slate-900 relative">
      {/* Subtle background overlay */}
      <div className="absolute inset-0 bg-gradient-to-tr from-[#F97316]/5 to-amber-500/[0.02] pointer-events-none z-0" />

      <Navbar />

      <main className="flex-grow w-full max-w-7xl mx-auto px-3 sm:px-6 pt-20 sm:pt-24 pb-10 sm:pb-14 z-10">
        <section className="relative overflow-hidden rounded-[28px] border border-orange-100/40 bg-[#fff8ef] shadow-[0_8px_30px_rgba(127,64,15,0.02)]">
          <div className="absolute inset-x-0 top-0 h-1 bg-[#F97316]" />
          <div className="grid grid-cols-1 gap-4 px-4 py-5 sm:px-7 sm:py-7 lg:grid-cols-[1fr_330px] lg:items-end">
            <div className="relative z-10 max-w-3xl">
              <div className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1.5 text-[10px] font-black uppercase tracking-[0.18em] text-[#F97316] shadow-sm ring-1 ring-orange-100/50">
                <span className="h-2 w-2 rounded-full bg-[#F97316]" />
                過去問
              </div>
              <h1 className="mt-4 text-[1.85rem] leading-[1.05] sm:text-5xl sm:leading-[1.02] font-black tracking-tight text-slate-950">
                Latihan ujian kaigo yang lebih ringan dibuka setiap hari.
              </h1>
              <p className="mt-3 max-w-2xl text-[13px] sm:text-[15px] font-bold leading-6 sm:leading-7 text-slate-600">
                Pilih paket tahun penuh atau fokus per bidang. Alur latihan tetap cepat:
                satu soal, cek jawaban, baca pembahasan, lanjut.
              </p>

              <div className="mt-5 grid grid-cols-3 gap-2 sm:max-w-xl">
                <Metric label="Soal" value={totalQuestions.toLocaleString("id-ID")} />
                <Metric label="Tahun" value={String(totalYears)} />
                <Metric label="Bidang" value={String(totalSubjects)} />
              </div>
            </div>

            <div className="relative min-h-[170px] overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-orange-100/50 sm:min-h-[230px] lg:min-h-[280px]">
              <div className="absolute left-4 top-4 z-10 rounded-2xl bg-slate-950 px-3 py-2 text-white shadow-sm">
                <p className="text-[9px] font-black uppercase tracking-widest text-orange-200">Mode belajar</p>
                <p className="mt-1 text-xs font-black">Furigana ON/OFF</p>
              </div>
              <Image
                src="/images/kaigo/kaigo-study-mascot.webp"
                alt="Maskot belajar kaigofukushishi"
                width={330}
                height={330}
                priority
                className="absolute bottom-[-18px] right-[-10px] h-[210px] w-auto object-contain sm:h-[285px] lg:h-[330px]"
              />
              <div className="absolute bottom-4 left-4 max-w-[160px] rounded-2xl bg-orange-50 px-3 py-2 ring-1 ring-orange-100/50">
                <p className="text-[10px] font-black uppercase tracking-wider text-[#F97316]">Target</p>
                <p className="mt-0.5 text-xs font-black leading-4 text-slate-800">Kerjakan soal rutin, bukan sekali maraton.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="mt-5 sm:mt-7 grid grid-cols-1 xl:grid-cols-[1fr_340px] gap-4 sm:gap-6 items-start">
          <div className="space-y-3 sm:space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
              <div className="text-left">
                <p className="text-[10px] font-black uppercase tracking-[0.18em] text-[#F97316]">Pilih jalur latihan</p>
                <h2 className="mt-1 text-xl font-black tracking-tight text-slate-950 sm:text-2xl">
                  {mode === "year" ? "Paket ujian per tahun" : mode === "subject" ? "Latihan fokus per bidang" : "Latihan fokus per Bab"}
                </h2>
              </div>
              <div className="inline-flex w-full sm:w-fit rounded-xl bg-white border border-orange-100/30 p-1 shadow-[0_4px_20px_-4px_rgba(127,64,15,0.02)]">
                <button
                  onClick={() => setMode("year")}
                  className={`flex-1 sm:flex-none px-4 py-2 rounded-lg text-[11px] sm:text-xs font-black uppercase tracking-wider transition-all active:scale-[0.98] cursor-pointer ${
                    mode === "year"
                      ? "bg-slate-900 text-white"
                      : "text-slate-500 hover:text-slate-900 hover:bg-orange-50/50"
                  }`}
                >
                  年度別
                </button>
                <button
                  onClick={() => setMode("subject")}
                  className={`flex-1 sm:flex-none px-4 py-2 rounded-lg text-[11px] sm:text-xs font-black uppercase tracking-wider transition-all active:scale-[0.98] cursor-pointer ${
                    mode === "subject"
                      ? "bg-slate-900 text-white"
                      : "text-slate-500 hover:text-slate-900 hover:bg-orange-50/50"
                  }`}
                >
                  科目別
                </button>
                <button
                  onClick={() => setMode("unit")}
                  className={`flex-1 sm:flex-none px-4 py-2 rounded-lg text-[11px] sm:text-xs font-black uppercase tracking-wider transition-all active:scale-[0.98] cursor-pointer ${
                    mode === "unit"
                      ? "bg-slate-900 text-white"
                      : "text-slate-500 hover:text-slate-900 hover:bg-orange-50/50"
                  }`}
                >
                  単元
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
                {mode === "year"
                  ? kaigoYears.map((item) => (
                      <CatalogRow
                        key={item.year}
                        title={`${item.examRound} (${item.year})`}
                        description="Paket soal penuh sesuai tahun ujian."
                        count={item.count}
                        secondaryCount={item.subjects}
                        secondaryLabel="bidang"
                        disabled={item.count === 0}
                        onStart={() =>
                          startTryout({
                            mode: "year",
                            title: `${item.examRound} (${item.year})`,
                            year: item.year,
                          })
                        }
                        onSelect={() => openSelection(`${item.examRound} (${item.year})`, { year: item.year })}
                      />
                    ))
                  : mode === "subject" ? kaigoSubjects.map((item) => (
                      <CatalogRow
                        key={item.id}
                        title={item.name}
                        description={`Latihan soal khusus ${item.name}.`}
                        count={item.count}
                        secondaryCount={item.years}
                        secondaryLabel="tahun"
                        disabled={item.count === 0}
                        onStart={() =>
                          startTryout({
                            mode: "subject",
                            title: item.name,
                            subjectId: item.id,
                          })
                        }
                        onSelect={() => openSelection(item.name, { subjectId: item.id })}
                      />
                    ))
                  : kaigoUnits.map((item) => {
                      const unitStats = statsByUnit.find((stat) => stat.unitId === item.id);
                      return (
                        <CatalogRow
                          key={item.id}
                          title={item.nameJa}
                          description={`${item.subjectName}${item.nameId ? ` / ${item.nameId}` : ""}${unitStats ? ` / Akurasi ${unitStats.accuracy}%` : ""}`}
                          count={item.questionCount}
                          secondaryCount={unitStats?.total ?? 0}
                          secondaryLabel="dikerjakan"
                          disabled={item.questionCount === 0}
                          onStart={() =>
                            startTryout({
                              mode: "unit",
                              title: item.nameJa,
                              subjectId: item.subjectId,
                              unitId: item.id,
                            })
                          }
                          onSelect={() => openSelection(item.nameJa, { subjectId: item.subjectId, unitId: item.id })}
                        />
                      );
                    })}
            </div>

            {/* Soal yang Ditandai (Bookmarks List) */}
            <div className="flex flex-col gap-5 mt-8 border-t border-orange-100/30 pt-6">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-black text-slate-950 tracking-tight flex items-center gap-2">
                  <svg className="w-5 h-5 text-amber-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
                  </svg>
                  Soal yang Ditandai
                </h3>
                <span className="text-xs font-bold text-slate-400">
                  {dbBookmarks.length} Soal
                </span>
              </div>

              {bookmarkError && (
                <div className="flex items-center justify-between gap-3 rounded-xl bg-red-50 border border-red-100 px-4 py-2.5">
                  <p className="text-xs font-bold text-red-600">{bookmarkError}</p>
                  <button
                    onClick={() => setBookmarkError(null)}
                    className="text-red-400 hover:text-red-600 cursor-pointer shrink-0 text-sm font-black"
                  >
                    ×
                  </button>
                </div>
              )}

              {dbBookmarks.length === 0 ? (
                <div className="bg-white/80 border border-orange-100/20 rounded-2xl p-8 flex flex-col items-center justify-center text-center gap-3 shadow-[0_8px_30px_rgba(127,64,15,0.02)]">
                  <div className="w-12 h-12 rounded-full bg-orange-50/40 border border-orange-100/20 flex items-center justify-center text-[#F97316]">
                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
                    </svg>
                  </div>
                  <h5 className="text-xs font-black text-slate-700 uppercase tracking-widest">Belum ada penanda</h5>
                  <p className="text-[11px] text-slate-400 max-w-xs font-semibold leading-relaxed">
                    Anda belum menandai soal apa pun. Bookmark soal saat mengerjakan latihan kuis untuk menyimpannya di sini.
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-4">
                  {dbBookmarks.map((item) => (
                    <div key={item.question.id} className="bg-white border border-orange-100/20 shadow-[0_8px_30px_rgba(127,64,15,0.02)] rounded-2xl p-5 flex flex-col justify-between gap-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-orange-200/60 hover:shadow-[0_12px_45px_rgba(127,64,15,0.05)]">
                      <div className="flex flex-col gap-2.5">
                        <div className="flex items-center gap-2">
                          <span className="px-2 py-0.5 bg-[#F97316]/10 text-[#F97316] rounded-md text-[9px] font-black uppercase tracking-wider">
                            {item.question.examRound}
                          </span>
                          <span className="px-2 py-0.5 bg-slate-100 text-slate-600 rounded-md text-[9px] font-black uppercase tracking-wider">
                            No. {item.question.number}
                          </span>
                          <span className="px-2 py-0.5 bg-orange-50 text-[#F97316] rounded-md text-[9px] font-black uppercase tracking-wider truncate max-w-[200px]">
                            {item.question.subjectName}
                          </span>
                        </div>
                        <p className="text-xs font-bold text-slate-700 line-clamp-3 leading-relaxed text-left">
                          {stripHtml(item.question.promptHtml)}
                        </p>
                        {item.note && (
                          <div className="p-2.5 bg-amber-50/60 rounded-xl border border-amber-100/40 text-[10px] text-amber-800 font-semibold leading-relaxed text-left">
                            <strong className="font-bold">Catatan:</strong> {item.note}
                          </div>
                        )}
                      </div>
                      <div className="flex items-center gap-3 border-t border-orange-100/20 pt-3">
                        <button
                          onClick={() => {
                            setSelectedQuestionForModal(item.question);
                            setIsReviewModalOpen(true);
                            setBookmarkToDelete(null);
                          }}
                          className="px-4 py-2 rounded-xl bg-slate-900 text-white font-extrabold text-[10px] uppercase tracking-wider hover:bg-slate-800 active:scale-[0.98] transition-all cursor-pointer"
                        >
                          Ulas Soal
                        </button>
                        {bookmarkToDelete === item.question.id ? (
                          <div className="flex items-center gap-1.5">
                            <button
                              onClick={() => {
                                toggleBookmarkMutation.mutate({ questionId: item.question.id });
                                setBookmarkToDelete(null);
                              }}
                              className="px-3 py-2 rounded-xl bg-red-500 text-white font-extrabold text-[10px] uppercase tracking-wider hover:bg-red-600 active:scale-[0.98] transition-all cursor-pointer"
                            >
                              Yakin?
                            </button>
                            <button
                              onClick={() => setBookmarkToDelete(null)}
                              className="px-3 py-2 rounded-xl border border-orange-100/60 hover:bg-orange-50/40 text-slate-600 font-extrabold text-[10px] uppercase tracking-wider active:scale-[0.98] transition-all cursor-pointer"
                            >
                              Batal
                            </button>
                          </div>
                        ) : (
                          <button
                            onClick={() => setBookmarkToDelete(item.question.id)}
                            className="px-4 py-2 rounded-xl border border-orange-100/60 hover:bg-orange-50/40 text-slate-600 font-extrabold text-[10px] uppercase tracking-wider active:scale-[0.98] transition-all cursor-pointer"
                          >
                            Hapus
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          <aside className="space-y-3 sm:space-y-4">
            <button
              onClick={() => {
                getRandomIdsMutation.mutate({ limit: 10 });
              }}
              disabled={getRandomIdsMutation.isPending}
              className="relative overflow-hidden rounded-2xl border border-orange-100/30 bg-white p-4 shadow-[0_8px_30px_rgba(127,64,15,0.03)] text-left w-full hover:border-orange-200/60 hover:shadow-[0_12px_45px_rgba(127,64,15,0.06)] hover:-translate-y-0.5 transition-all duration-300 active:scale-[0.99] cursor-pointer disabled:cursor-not-allowed disabled:opacity-50"
            >
              <div className="relative z-10 max-w-[62%]">
                <p className="text-[10px] font-black uppercase tracking-[0.18em] text-[#F97316]">Saran latihan</p>
                <h2 className="mt-2 text-lg font-black leading-6 text-slate-950">Mulai dari 10 soal pendek.</h2>
                <p className="mt-2 text-xs font-bold leading-5 text-slate-500">
                  Lebih mudah konsisten kalau sesi pertama tidak terlalu panjang.
                </p>
                <span className="mt-3 inline-flex items-center gap-1.5 rounded-lg bg-[#F97316] px-3 py-1.5 text-[10px] font-black uppercase tracking-wider text-white">
                  Mulai sekarang →
                </span>
              </div>
              <Image
                src="/images/kaigo/kaigo-study-mascot.webp"
                alt=""
                width={170}
                height={170}
                className="absolute bottom-[-18px] right-[-28px] h-[170px] w-auto object-contain"
              />
            </button>

            <div className="rounded-xl sm:rounded-2xl border border-orange-100/20 bg-white p-4 sm:p-5 shadow-[0_8px_30px_rgba(127,64,15,0.03)] text-left">
              <div className="flex items-center justify-between gap-3 border-b border-orange-100/20 pb-3">
                <h2 className="text-sm font-black text-slate-900">Statistik Belajar</h2>
              </div>
              {!statsOverview || statsOverview.total === 0 ? (
                <div className="py-6 text-left">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-orange-50 text-lg font-black text-[#F97316]">
                    —
                  </div>
                  <p className="mt-3 text-sm font-black text-slate-700">Belum ada statistik.</p>
                  <p className="mt-1 text-xs font-semibold leading-6 text-slate-400">
                    Akurasi dan progres per bidang akan muncul setelah Anda mengerjakan soal.
                  </p>
                </div>
              ) : (
                <>
                  <div className="mt-4 grid grid-cols-2 gap-2 text-center">
                    <div className="rounded-xl bg-orange-50 p-3">
                      <span className="block text-[10px] font-black uppercase tracking-widest text-[#F97316]">Akurasi</span>
                      <span className="mt-1 block text-xl font-black text-[#F97316]">{statsOverview.accuracy}%</span>
                    </div>
                    <div className="rounded-xl bg-[#fffaf5] p-3 border border-orange-100/10">
                      <span className="block text-[10px] font-black uppercase tracking-widest text-slate-500">Total Soal</span>
                      <span className="mt-1 block text-xl font-black text-slate-900">{statsOverview.total}</span>
                    </div>
                  </div>
                  {statsBySubject.length > 0 && (
                    <div className="mt-4 space-y-2">
                      <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Akurasi per Bidang</p>
                      <div className="max-h-[160px] overflow-y-auto pr-1 space-y-1.5">
                        {statsBySubject.map((subj) => (
                          <div key={subj.subjectId} className="flex justify-between items-center text-xs font-bold text-slate-700 bg-[#fffaf5]/50 rounded-lg p-2 border border-orange-100/10">
                            <span className="truncate max-w-[70%]">{subj.subjectName}</span>
                            <span className="text-[#F97316] shrink-0 font-extrabold">{subj.accuracy}% ({subj.total} soal)</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </>
              )}
            </div>

            <div className="rounded-xl sm:rounded-2xl border border-orange-100/20 bg-white p-4 sm:p-5 shadow-[0_8px_30px_rgba(127,64,15,0.03)] text-left">
              <div className="flex items-center justify-between gap-3 border-b border-orange-100/20 pb-3">
                <h2 className="text-sm font-black text-slate-900">Riwayat Ujian</h2>
                {history.length > 5 && (
                  <button
                    onClick={() => setShowAllHistory((prev) => !prev)}
                    className="text-[10px] font-black uppercase tracking-wider text-[#F97316] hover:text-[#EA580C] cursor-pointer"
                  >
                    {showAllHistory ? "Sembunyikan" : `Lihat semua (${history.length})`}
                  </button>
                )}
              </div>

              {history.length === 0 ? (
                <div className="py-6 sm:py-8 text-left">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-orange-50 text-lg font-black text-[#F97316]">
                    0
                  </div>
                  <p className="mt-3 text-sm font-black text-slate-700">Belum ada percobaan.</p>
                  <p className="mt-1 text-xs font-semibold leading-6 text-slate-400">
                    Skor dan jumlah jawaban akan muncul setelah paket selesai.
                  </p>
                </div>
              ) : (
                <div className="mt-4 space-y-3">
                  {(showAllHistory ? history : history.slice(0, 5)).map((entry) => (
                    <div key={entry.id} className="rounded-xl border border-orange-100/15 p-3 bg-white/40">
                      <div className="flex items-start justify-between gap-3">
                        <h3 className="text-xs font-black leading-5 text-slate-800">{entry.title}</h3>
                        <span className="text-lg font-black text-[#F97316]">{entry.scorePercent}%</span>
                      </div>
                      <p className="mt-1 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                        {((entry as any).correct !== undefined ? (entry as any).correct : (entry as any).correctAnswers)}/{entry.totalQuestions} benar
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="rounded-xl sm:rounded-2xl border border-white/5 bg-slate-900 p-4 sm:p-5 text-white shadow-[0_8px_30px_rgba(127,64,15,0.03)] text-left">
              <p className="text-[10px] font-black uppercase tracking-[0.2em] text-orange-300">
                Workflow
              </p>
              <ol className="mt-3 sm:mt-4 grid grid-cols-1 gap-2 text-xs font-bold leading-5 sm:leading-6 text-slate-300">
                <li className="rounded-xl bg-white/5 p-3">1. Pilih tahun atau bidang.</li>
                <li className="rounded-xl bg-white/5 p-3">2. Kerjakan satu soal per layar.</li>
                <li className="rounded-xl bg-white/5 p-3">3. Cek jawaban dan pembahasan langsung.</li>
                <li className="rounded-xl bg-white/5 p-3">4. Simpan hasil ke riwayat.</li>
              </ol>
            </div>
          </aside>
        </section>
      </main>

      {selectionOpen && (
        <div className="fixed inset-0 z-[80] flex items-end justify-center p-0 sm:items-center sm:p-4">
          <div
            onClick={() => setSelectionOpen(false)}
            className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm cursor-pointer"
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="selection-modal-title"
            className="relative flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-t-2xl bg-white shadow-[0_24px_60px_rgba(127,64,15,0.08)] border border-orange-100/20 sm:max-h-[84vh] sm:rounded-2xl animate-scaleUp"
          >
            <div className="flex items-center justify-between gap-4 border-b border-orange-100/20 px-4 py-3 sm:px-5 sm:py-4">
              <div className="text-left">
                <p className="text-[10px] font-black uppercase tracking-widest text-[#F97316]">
                  Pilih Soal
                </p>
                <h3 id="selection-modal-title" className="mt-1 text-sm sm:text-base font-black text-slate-900">{selectionTitle}</h3>
              </div>
              <button
                onClick={() => setSelectionOpen(false)}
                className="h-9 w-9 rounded-lg bg-orange-50 text-lg font-black text-[#F97316] hover:bg-orange-100/50 active:scale-95 transition-all cursor-pointer flex items-center justify-center"
              >
                &times;
              </button>
            </div>

            <div className="border-b border-orange-100/20 bg-orange-50/20 px-4 py-3 sm:px-5 flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs font-black text-slate-600">
                {selectedQuestionIds.length} dari {selectionQuestions.length} soal dipilih
              </span>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setSelectedQuestionIds(selectionQuestions.map((question) => question.id))}
                  className="text-xs font-black uppercase tracking-wider text-[#F97316] hover:text-[#EA580C] cursor-pointer"
                >
                  Pilih semua
                </button>
                {selectedQuestionIds.length > 0 && (
                  <button
                    onClick={() => setSelectedQuestionIds([])}
                    className="text-xs font-black uppercase tracking-wider text-slate-400 hover:text-slate-600 cursor-pointer"
                  >
                    Hapus semua
                  </button>
                )}
              </div>
            </div>

            <div className="overflow-y-auto p-2 sm:p-3 min-h-[250px] flex flex-col justify-center">
              {isLoadingSelectionQuestions ? (
                <div className="flex items-center justify-center py-12">
                  <span className="text-xs font-black uppercase tracking-widest text-[#F97316] animate-pulse">
                    Memuat daftar soal...
                  </span>
                </div>
              ) : selectionQuestions.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-12 text-slate-400">
                  <span className="text-xs font-bold">Tidak ada soal yang tersedia.</span>
                </div>
              ) : (
                <div className="divide-y divide-orange-100/10 rounded-xl border border-orange-100/20 bg-white">
                  {selectionQuestions.map((question) => {
                    const selected = selectedQuestionIds.includes(question.id);
                    return (
                      <button
                        key={question.id}
                        onClick={() =>
                          setSelectedQuestionIds((current) =>
                            selected ? current.filter((id) => id !== question.id) : [...current, question.id]
                          )
                        }
                        className="w-full px-3 py-3 sm:px-4 text-left transition-all hover:bg-orange-50/25 active:scale-[0.99] cursor-pointer"
                      >
                        <div className="grid grid-cols-[28px_1fr] gap-3">
                          <span
                            className={`mt-0.5 flex h-5 w-5 items-center justify-center rounded border text-[10px] font-black ${
                              selected ? "border-[#F97316] bg-[#F97316] text-white" : "border-orange-200 text-transparent bg-white"
                            }`}
                          >
                            ✓
                          </span>
                          <div>
                            <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                              No. {question.number} / {question.subjectName}
                            </p>
                            <p className="mt-1 line-clamp-2 text-xs font-bold leading-5 text-slate-700">
                              {stripHtml(question.promptHtml)}
                            </p>
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            <div className="grid grid-cols-2 gap-2 border-t border-orange-100/20 bg-white px-4 py-3 sm:flex sm:justify-end sm:gap-3 sm:px-5 sm:py-4">
              <button
                onClick={() => setSelectionOpen(false)}
                className="rounded-xl border border-orange-100/60 px-4 py-2.5 text-xs font-black uppercase tracking-wider text-slate-700 hover:bg-orange-50/40 active:scale-[0.98] transition-all cursor-pointer"
              >
                Batal
              </button>
              <button
                onClick={startSelectedQuestions}
                disabled={selectedQuestionIds.length === 0}
                className="rounded-xl bg-[#F97316] px-4 sm:px-5 py-2.5 text-xs font-black uppercase tracking-wider text-white shadow-sm hover:bg-[#EA580C] active:scale-[0.98] transition-all disabled:bg-slate-200 disabled:text-slate-400 cursor-pointer disabled:cursor-not-allowed"
              >
                Mulai {selectedQuestionIds.length} Soal
              </button>
            </div>
          </div>
        </div>
      )}

      {showAbandonConfirm && (
        <div className="fixed inset-0 z-[90] flex items-end justify-center p-0 sm:items-center sm:p-4">
          <div
            onClick={cancelAbandonSession}
            className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm cursor-pointer"
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="abandon-modal-title"
            className="relative flex w-full max-w-md flex-col overflow-hidden rounded-t-2xl bg-white p-5 shadow-[0_24px_60px_rgba(127,64,15,0.08)] border border-orange-100/20 sm:rounded-2xl animate-scaleUp"
          >
            <div className="flex flex-col gap-3 text-left">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-orange-50 text-[#F97316]">
                <svg
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2.5}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                  />
                </svg>
              </div>
              <div>
                <h3 id="abandon-modal-title" className="text-base font-black text-slate-950">Sesi Aktif Terdeteksi</h3>
                <p className="mt-2 text-xs font-bold leading-5 text-slate-500">
                  Anda memiliki sesi latihan yang sedang berjalan. Apakah Anda ingin melanjutkan sesi tersebut atau memulai latihan baru?
                </p>
                <p className="mt-1.5 text-[11px] font-bold text-amber-600">
                  * Memulai latihan baru akan menghapus progres sesi yang belum selesai.
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-2">
              <button
                onClick={confirmAbandonSession}
                className="w-full rounded-xl bg-[#F97316] py-3 text-xs font-black uppercase tracking-wider text-white shadow-sm hover:bg-[#EA580C] active:scale-[0.98] transition-all cursor-pointer text-center"
              >
                Mulai Baru
              </button>
              <button
                onClick={() => {
                  setShowAbandonConfirm(false);
                  setPendingConfig(null);
                  router.push("/kaigofukushi-tryout/quiz");
                }}
                className="w-full rounded-xl bg-slate-900 py-3 text-xs font-black uppercase tracking-wider text-white shadow-sm hover:bg-slate-800 active:scale-[0.98] transition-all cursor-pointer text-center"
              >
                Lanjutkan Sesi Lama
              </button>
              <button
                onClick={cancelAbandonSession}
                className="w-full rounded-xl border border-orange-100/60 py-3 text-xs font-black uppercase tracking-wider text-slate-700 hover:bg-orange-50/40 active:scale-[0.98] transition-all cursor-pointer text-center"
              >
                Batal
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ==================== BOOKMARK REVIEW MODAL ==================== */}
      {isReviewModalOpen && selectedQuestionForModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div
            onClick={() => {
              setIsReviewModalOpen(false);
              setSelectedQuestionForModal(null);
            }}
            className="absolute inset-0 bg-[#111827]/60 backdrop-blur-xs transition-all duration-300 animate-fadeIn cursor-pointer"
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="review-modal-title"
            className="bg-white rounded-3xl w-full max-w-2xl p-6 sm:p-8 shadow-[0_24px_60px_rgba(127,64,15,0.08)] border border-orange-100/20 relative z-10 animate-scaleUp flex flex-col gap-5"
          >
            <div className="flex items-center justify-between border-b border-orange-100/20 pb-4">
              <div className="flex flex-col gap-1.5">
                <h2 id="review-modal-title" className="text-sm font-black text-slate-900 sr-only">Ulas Soal</h2>
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 bg-[#F97316]/10 text-[#F97316] rounded-md text-[9px] font-black uppercase tracking-wider">
                    {selectedQuestionForModal.examRound}
                  </span>
                  <span className="px-2 py-0.5 bg-slate-100 text-slate-600 rounded-md text-[9px] font-black uppercase tracking-wider">
                    No. {selectedQuestionForModal.number}
                  </span>
                  <span className="px-2 py-0.5 bg-orange-50 text-[#F97316] rounded-md text-[9px] font-black uppercase tracking-wider">
                    {selectedQuestionForModal.subjectName}
                  </span>
                </div>
              </div>
              <button
                onClick={() => {
                  setIsReviewModalOpen(false);
                  setSelectedQuestionForModal(null);
                }}
                className="w-8 h-8 rounded-full bg-orange-50 hover:bg-orange-100/50 text-[#F97316] flex items-center justify-center transition-all active:scale-95 cursor-pointer"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="flex flex-col gap-4 overflow-y-auto max-h-[60vh] pr-1">
              <div className="p-4 bg-[#fffaf5]/50 rounded-2xl border border-orange-100/20">
                <div 
                  className="kaigo-rich-text text-sm sm:text-base font-bold text-slate-900 leading-relaxed text-balance text-left"
                  dangerouslySetInnerHTML={{ __html: selectedQuestionForModal.promptHtml }}
                />
              </div>

              <div className="flex flex-col gap-2 text-left">
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-wider">Pilihan Jawaban:</span>
                <div className="flex flex-col gap-2.5">
                  {(selectedQuestionForModal.choices as Array<{ id: string; label: string; html: string }>).map((choice) => {
                    const isCorrect = choice.id === selectedQuestionForModal.correctChoiceId;
                    return (
                      <div
                        key={choice.id}
                        className={`px-4 py-3.5 rounded-xl flex items-start gap-3.5 text-xs sm:text-sm font-semibold border ${
                          isCorrect
                            ? "border-emerald-200 bg-emerald-50/40 text-emerald-800 font-extrabold"
                            : "border-orange-100/10 bg-white text-slate-700 shadow-xs"
                        }`}
                      >
                        <div className={`w-6 h-6 rounded-full border flex items-center justify-center shrink-0 font-black text-[10px] ${
                          isCorrect
                            ? "border-emerald-500 bg-emerald-500 text-white"
                            : "border-orange-100 bg-[#fffaf5] text-slate-500"
                        }`}>
                          {choice.label}
                        </div>
                        <div 
                          className="kaigo-rich-text pt-0.5 text-left leading-relaxed"
                          dangerouslySetInnerHTML={{ __html: choice.html }}
                        />
                      </div>
                    );
                  })}
                </div>
              </div>

              {selectedQuestionForModal.explanationHtml && (
                <div className="border-t border-orange-100/20 pt-4 flex flex-col gap-1.5 text-left">
                  <span className="text-[10px] font-black text-[#F97316] uppercase tracking-wider">Pembahasan:</span>
                  <div 
                    className="kaigo-rich-text text-xs font-semibold text-slate-600 leading-relaxed bg-orange-50/30 p-3.5 rounded-xl border border-orange-100/30"
                    dangerouslySetInnerHTML={{ __html: selectedQuestionForModal.explanationHtml }}
                  />
                </div>
              )}
            </div>

            <div className="border-t border-orange-100/20 pt-4 flex items-center justify-between gap-3">
              <button
                onClick={() => {
                  toggleBookmarkMutation.mutate({ questionId: selectedQuestionForModal.id });
                  setIsReviewModalOpen(false);
                  setSelectedQuestionForModal(null);
                }}
                className="px-4 py-2.5 rounded-xl border border-red-100 hover:bg-red-50 active:scale-[0.98] transition-all text-red-500 font-extrabold text-xs uppercase tracking-wider cursor-pointer"
              >
                Hapus Penanda
              </button>
              <button
                onClick={() => {
                  setIsReviewModalOpen(false);
                  setSelectedQuestionForModal(null);
                }}
                className="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 active:scale-[0.98] transition-all text-white font-extrabold text-xs uppercase tracking-wider cursor-pointer"
              >
                Selesai Ulas
              </button>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg sm:rounded-xl border border-orange-100/25 bg-white px-3 py-2.5 sm:px-4 sm:py-3 shadow-[0_8px_30px_rgba(127,64,15,0.02)] text-left">
      <span className="block text-[9px] sm:text-[10px] font-black uppercase tracking-widest text-slate-400">{label}</span>
      <span className="mt-0.5 sm:mt-1 block text-xl sm:text-2xl font-black text-slate-950">{value}</span>
    </div>
  );
}

function CatalogRow({
  title,
  description,
  count,
  secondaryCount,
  secondaryLabel,
  disabled,
  onStart,
  onSelect,
}: {
  title: string;
  description: string;
  count: number;
  secondaryCount: number;
  secondaryLabel: string;
  disabled: boolean;
  onStart: () => void;
  onSelect: () => void;
}) {
  return (
    <div
      className={`group relative overflow-hidden rounded-2xl border border-orange-100/20 bg-white p-4 shadow-[0_8px_30px_rgba(127,64,15,0.03)] transition-all duration-300 hover:-translate-y-0.5 hover:border-orange-200/60 hover:shadow-[0_12px_45px_rgba(127,64,15,0.06)] ${
        disabled ? "opacity-45 hover:translate-y-0 hover:border-orange-100/20 hover:shadow-[0_8px_30px_rgba(127,64,15,0.03)]" : ""
      }`}
    >
      <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#F97316] via-[#FBBF24] to-slate-800" />
      <div className="flex items-start gap-3">
        <div className="min-w-0 text-left">
          <h3 className="text-base font-black leading-6 text-slate-950">{title}</h3>
          <p className="mt-1 text-xs font-semibold leading-5 text-slate-500">{description}</p>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-2 text-left">
        <div className="rounded-xl bg-[#fffaf5]/60 p-3 border border-orange-100/10">
          <span className="block text-[9px] font-black uppercase tracking-widest text-slate-400">Total</span>
          <span className="mt-1 block text-lg font-black text-slate-950">{count}</span>
          <span className="text-[10px] font-bold uppercase text-slate-400">soal</span>
        </div>
        <div className="rounded-xl bg-orange-50/50 p-3 border border-orange-100/10">
          <span className="block text-[9px] font-black uppercase tracking-widest text-orange-400">Cakupan</span>
          <span className="mt-1 block text-lg font-black text-slate-950">{secondaryCount}</span>
          <span className="text-[10px] font-bold uppercase text-orange-400">{secondaryLabel}</span>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-2">
        <button
          onClick={onSelect}
          disabled={disabled}
          aria-label={`Pilih soal dari ${title}`}
          className="rounded-xl border border-orange-100/60 px-3 py-3 text-[10px] font-black uppercase tracking-wider text-slate-700 hover:bg-orange-50/40 active:scale-[0.98] transition-all disabled:cursor-not-allowed cursor-pointer"
        >
          Pilih
        </button>
        <button
          onClick={onStart}
          disabled={disabled}
          aria-label={`Mulai semua soal ${title}`}
          className="rounded-xl bg-[#F97316] px-4 py-3 text-[10px] font-black uppercase tracking-wider text-white shadow-sm hover:bg-[#EA580C] active:scale-[0.98] transition-all disabled:bg-slate-200 disabled:text-slate-400 disabled:cursor-not-allowed cursor-pointer"
        >
          Mulai
        </button>
      </div>
    </div>
  );
}
