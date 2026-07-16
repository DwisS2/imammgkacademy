"use client";

import { useSession } from "next-auth/react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { trpc } from "@/lib/trpc/client";
import { getColor } from "@/lib/kokushi-navi/colors";
import {
  resolveSubjectCta,
  resolveSubjectStatusLabel,
  type KokushiSubjectStatus,
} from "@/lib/kokushi-navi/student-ui";

function SkeletonCard() {
  return (
    <div className="bg-white rounded-3xl p-5 border border-slate-100 animate-pulse space-y-4">
      <div className="h-12 w-12 rounded-2xl bg-slate-100" />
      <div className="space-y-2">
        <div className="h-4 bg-slate-100 rounded-lg w-3/4" />
        <div className="h-3 bg-slate-100 rounded-md w-full" />
        <div className="h-3 bg-slate-100 rounded-md w-2/3" />
      </div>
      <div className="h-3 bg-slate-100 rounded-md w-1/3" />
    </div>
  );
}

type SessionUserAccess = {
  role?: string | null;
  allowedMenus?: string[];
};

export default function KokushiNaviPage() {
  const { data: session, status } = useSession();
  const isGuest = status === "unauthenticated";

  const sessionUser = session?.user as SessionUserAccess | undefined;
  const allowedMenus = sessionUser?.allowedMenus ?? [];
  const role = sessionUser?.role;
  const hasAccess = role === "admin" || allowedMenus.includes("kokushi-navi");

  const { data: authSubjects = [], isLoading: isLoadingAuth } = trpc.kokushi.listSubjects.useQuery(undefined, {
    enabled: status === "authenticated" && hasAccess,
    staleTime: 5 * 60 * 1000,
  });

  const { data: guestSubjects = [], isLoading: isLoadingGuest } = trpc.kokushi.guestListSubjects.useQuery(undefined, {
    enabled: isGuest,
    staleTime: 5 * 60 * 1000,
  });
  const { data: continueReading } = trpc.kokushi.getContinueReading.useQuery(undefined, {
    enabled: status === "authenticated" && hasAccess,
    staleTime: 60 * 1000,
  });

  const subjects = isGuest ? guestSubjects : authSubjects;
  const isLoading = isGuest ? isLoadingGuest : isLoadingAuth;

  if (status === "loading") {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="h-1.5 w-32 bg-slate-100 rounded-full overflow-hidden">
          <div className="loading-progress h-full rounded-full bg-[#F97316]" />
        </div>
      </div>
    );
  }

  if (status === "authenticated" && !hasAccess) {
    return (
      <>
        <Navbar />
        <div className="min-h-[70vh] flex flex-col items-center justify-center gap-5 px-4 text-center pt-[84px]">
          <div className="h-20 w-20 rounded-3xl bg-slate-100 flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-9 w-9 text-slate-400">
              <rect x="3" y="11" width="18" height="11" rx="2" ry="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" />
            </svg>
          </div>
          <div className="space-y-1.5">
            <h2 className="text-xl font-black text-slate-900">Akses belum diaktifkan</h2>
            <p className="text-sm text-slate-500 font-semibold max-w-xs leading-relaxed">
              Fitur 国試ナビ belum tersedia untuk akun Anda. Hubungi instruktur untuk mengaktifkan akses.
            </p>
          </div>
        </div>
        <Footer />
      </>
    );
  }

  const totalPdfs = subjects.reduce((acc, s) => acc + s.pdfCount, 0);

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-[#fffaf5] bg-[url('/bghero.webp')] bg-cover bg-right-bottom bg-no-repeat pt-[84px] pb-20">

        {/* ── Hero ─────────────────────────────────────────────────── */}
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">

            <div className="space-y-5">
              <div className="inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-[#F97316] bg-orange-50 border border-orange-100 rounded-full px-3 py-1.5 shadow-sm">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="h-3 w-3">
                  <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
                </svg>
                国試ナビ — Materi Belajar
              </div>

              <div>
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 leading-[1.15] tracking-tight">
                  Kuasai Semua Bidang<br />
                  <span className="text-[#F97316]">介護福祉士国家試験</span>
                </h1>
                <p className="mt-3 text-sm sm:text-base text-slate-500 font-semibold max-w-lg leading-relaxed">
                  Materi ringkas & terstruktur untuk semua bidang ujian nasional. Baca kapan saja, langsung di browser.
                </p>
              </div>

              <div className="flex flex-wrap gap-3 pt-1">
                <div className="flex items-center gap-3 bg-white/90 backdrop-blur-sm rounded-2xl px-4 py-3 border border-orange-100/30 shadow-sm">
                  <div className="h-9 w-9 rounded-xl bg-orange-50 flex items-center justify-center text-[#F97316] shrink-0">
                    <svg className="h-4.5 w-4.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-base font-black text-slate-900 leading-none">{subjects.length}</div>
                    <div className="text-[10px] text-slate-400 font-bold mt-0.5">Bidang Ujian</div>
                  </div>
                </div>

                <div className="flex items-center gap-3 bg-white/90 backdrop-blur-sm rounded-2xl px-4 py-3 border border-orange-100/30 shadow-sm">
                  <div className="h-9 w-9 rounded-xl bg-orange-50 flex items-center justify-center text-[#F97316] shrink-0">
                    <svg className="h-4.5 w-4.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-base font-black text-slate-900 leading-none">{totalPdfs}</div>
                    <div className="text-[10px] text-slate-400 font-bold mt-0.5">Dokumen Materi</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:shrink-0 bg-white rounded-3xl p-5 border border-orange-100/30 shadow-[0_12px_40px_rgba(249,115,22,0.04)] max-w-xs w-full">
              <div className="flex items-start gap-3">
                <div className="h-10 w-10 rounded-xl bg-blue-50 flex items-center justify-center shrink-0 mt-0.5">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5 text-blue-500">
                    <circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" />
                  </svg>
                </div>
                <div>
                  <p className="text-xs font-black text-slate-800">Cara Baca Materi</p>
                  <p className="text-[11px] text-slate-500 font-semibold mt-1 leading-relaxed">
                    Pilih bidang ujian → pilih dokumen → baca langsung di halaman ini. Dokumen tidak bisa diunduh.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ── Subject Grid ─────────────────────────────────────────── */}
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {!isGuest && continueReading && (
            <section className="mb-8" aria-labelledby="continue-reading-heading">
              <div className="mb-3 flex items-center justify-between gap-4">
                <h2 id="continue-reading-heading" className="text-base font-black text-slate-800">
                  Lanjutkan Belajar
                </h2>
                {continueReading.lastActivityAt && (
                  <span className="text-[10px] font-bold text-slate-400">
                    {new Intl.DateTimeFormat("id-ID", { dateStyle: "medium" }).format(new Date(continueReading.lastActivityAt))}
                  </span>
                )}
              </div>
              <Link
                href={`/kokushi-navi/${continueReading.subjectId}/${continueReading.id}`}
                className="group flex flex-col gap-4 rounded-2xl bg-slate-900 p-5 text-white shadow-[0_12px_30px_rgba(15,23,42,0.12)] transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-[0_16px_36px_rgba(15,23,42,0.16)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] focus-visible:ring-offset-2 sm:flex-row sm:items-center"
              >
                <div className="min-w-0 flex-1">
                  <p className="text-[10px] font-bold text-orange-300">{continueReading.subjectNameId}</p>
                  <h3 className="mt-1 truncate text-sm font-black">{continueReading.title}</h3>
                  <p className="mt-0.5 truncate text-[11px] font-semibold text-white/50">{continueReading.titleId}</p>
                  <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/10" role="progressbar" aria-label={`Progres ${continueReading.titleId}`} aria-valuemin={0} aria-valuemax={100} aria-valuenow={continueReading.progressPercent}>
                    <div className="h-full rounded-full bg-[#F97316]" style={{ width: `${continueReading.progressPercent}%` }} />
                  </div>
                  <p className="mt-2 text-[10px] font-bold text-white/50">
                    Halaman {continueReading.lastPage} dari {continueReading.totalPages} · {continueReading.progressPercent}% terbaca
                  </p>
                </div>
                <span className="inline-flex min-h-10 shrink-0 items-center justify-center rounded-xl bg-[#F97316] px-4 text-xs font-black text-white transition-colors group-hover:bg-orange-600">
                  Lanjutkan
                </span>
              </Link>
            </section>
          )}
          {isGuest && (
            <div className="mb-6 flex items-center gap-3 rounded-2xl border border-orange-100 bg-orange-50/60 px-4 py-3">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4 text-[#F97316] shrink-0">
                <circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" />
              </svg>
              <p className="text-xs font-bold text-slate-700 leading-relaxed">
                <span className="font-black text-[#F97316]">Mode Percobaan</span> — Klik bidang untuk melihat daftar dokumen. <a href="/register" className="underline text-[#F97316] font-black">Daftar</a> untuk membuka dokumen.
              </p>
            </div>
          )}
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-base font-black text-slate-700">Pilih Bidang Ujian</h2>
            {!isLoading && <span className="text-[11px] font-bold text-slate-400">{subjects.length} bidang</span>}
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)}
            </div>
          ) : subjects.length === 0 ? (
            <div className="text-center py-24 bg-white rounded-3xl border border-slate-100/50">
              <p className="text-base font-black text-slate-800">Materi segera hadir</p>
              <p className="text-sm text-slate-400 font-semibold mt-1">Instruktur sedang menyiapkan materi. Pantau terus!</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {subjects.map((subject, idx) => {
                const color = getColor(subject.colorKey);
                const learningStatus = ("learningStatus" in subject ? subject.learningStatus : "not_started") as KokushiSubjectStatus;
                const totalDocuments = Number("totalDocuments" in subject ? subject.totalDocuments : subject.pdfCount);
                const completedDocuments = Number("completedDocuments" in subject ? subject.completedDocuments : 0);
                const progressPercent = Number("progressPercent" in subject ? subject.progressPercent : 0);
                return (
                  <Link
                    key={subject.id}
                    href={`/kokushi-navi/${subject.id}`}
                    className="group relative bg-white rounded-3xl p-5 border border-slate-100/70 hover:border-orange-100 hover:shadow-[0_8px_30px_rgba(249,115,22,0.06)] transition-[border-color,box-shadow,transform] duration-200 flex flex-col gap-4 overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] focus-visible:ring-offset-2"
                  >
                    <div className="absolute top-4 right-4 text-[10px] font-black text-slate-300 tabular-nums">
                      {String(idx + 1).padStart(2, "0")}
                    </div>

                    <div className={`h-12 w-12 rounded-2xl ${color.bg} flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:-translate-y-0.5`}>
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={`h-6 w-6 ${color.text}`}>
                        <path d={subject.iconPath} />
                      </svg>
                    </div>

                    <div className="flex-grow space-y-1.5 pr-6">
                      <h3 className={`text-sm font-black text-slate-900 group-hover:${color.text} transition-colors leading-snug`}>
                        {subject.name}
                      </h3>
                      <p className="text-[11px] font-bold text-slate-500 leading-snug">{subject.nameId}</p>
                      <p className="text-[11px] text-slate-400 font-semibold leading-relaxed line-clamp-2">
                        {subject.description}
                      </p>
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t border-slate-50">
                      <div className="flex items-center gap-1.5">
                        <svg className="h-3.5 w-3.5 text-slate-300" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" />
                        </svg>
                        <span className="text-[11px] font-black text-slate-400">{subject.pdfCount} Dokumen</span>
                      </div>
                      {!isGuest && <span className={`text-[10px] font-black ${color.text}`}>{resolveSubjectStatusLabel(learningStatus)}</span>}
                    </div>
                    {!isGuest && (
                      <div className="space-y-2">
                        <div className="h-1.5 overflow-hidden rounded-full bg-slate-100" role="progressbar" aria-label={`Progres bidang ${subject.nameId}`} aria-valuemin={0} aria-valuemax={100} aria-valuenow={progressPercent}>
                          <div className="h-full rounded-full bg-[#F97316]" style={{ width: `${progressPercent}%` }} />
                        </div>
                        <div className="flex items-center justify-between gap-3 text-[10px] font-bold">
                          <span className="text-slate-400">{completedDocuments} dari {totalDocuments} materi selesai</span>
                          <span className="shrink-0 text-slate-700">{resolveSubjectCta(learningStatus)} →</span>
                        </div>
                      </div>
                    )}
                  </Link>
                );
              })}
            </div>
          )}
        </div>
      </div>

      <Footer />
    </>
  );
}
