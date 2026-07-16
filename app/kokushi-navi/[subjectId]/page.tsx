"use client";

import { use, useState } from "react";
import { useSession } from "next-auth/react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { trpc } from "@/lib/trpc/client";
import { getColor } from "@/lib/kokushi-navi/colors";
import GuestLimitModal from "@/components/GuestLimitModal";
import {
  resolveDocumentCta,
  resolveDocumentStatusLabel,
  resolveProgressLabel,
  type KokushiDocumentStatus,
} from "@/lib/kokushi-navi/student-ui";

type SessionUserAccess = {
  role?: string | null;
  allowedMenus?: string[];
};

export default function KokushiSubjectPage({
  params,
}: {
  params: Promise<{ subjectId: string }>;
}) {
  const { subjectId } = use(params);
  const { data: session, status } = useSession();
  const [showGuestModal, setShowGuestModal] = useState(false);
  const isGuest = status === "unauthenticated";

  const sessionUser = session?.user as SessionUserAccess | undefined;
  const allowedMenus = sessionUser?.allowedMenus ?? [];
  const role = sessionUser?.role;
  const hasAccess = role === "admin" || allowedMenus.includes("kokushi-navi");

  const { data: authData, isLoading: isLoadingAuth } = trpc.kokushi.getSubject.useQuery(
    { subjectId },
    { enabled: status === "authenticated" && hasAccess, staleTime: 5 * 60 * 1000 }
  );

  const { data: guestData, isLoading: isLoadingGuest } = trpc.kokushi.guestGetSubject.useQuery(
    { subjectId },
    { enabled: isGuest, staleTime: 5 * 60 * 1000 }
  );

  const data = isGuest ? guestData : authData;
  const isLoading = isGuest ? isLoadingGuest : isLoadingAuth;

  if (status === "loading" || isLoading) {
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
        <Navbar transparentOnTop={true} />
        <div className="min-h-[70vh] flex flex-col items-center justify-center gap-5 px-4 text-center pt-[84px]">
          <div className="h-20 w-20 rounded-3xl bg-slate-100 flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-9 w-9 text-slate-400">
              <rect x="3" y="11" width="18" height="11" rx="2" ry="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" />
            </svg>
          </div>
          <div className="space-y-1.5">
            <h2 className="text-xl font-black text-slate-900">Akses belum diaktifkan</h2>
            <p className="text-sm text-slate-500 font-semibold max-w-xs leading-relaxed">
              Fitur 国試ナビ belum tersedia untuk akun Anda.
            </p>
          </div>
        </div>
        <Footer />
      </>
    );
  }

  if (!data) {
    return (
      <>
        <Navbar transparentOnTop={true} />
        <div className="min-h-[60vh] flex items-center justify-center pt-[84px]">
          <p className="text-slate-500 font-semibold text-sm">Bidang tidak ditemukan.</p>
        </div>
        <Footer />
      </>
    );
  }

  const color = getColor(data.colorKey);

  return (
    <>
      <Navbar transparentOnTop={true} />

      <div className="min-h-screen bg-[#fffaf5] bg-[url('/bghero.webp')] bg-cover bg-right-bottom bg-no-repeat pt-[84px] pb-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-[11px] font-bold text-slate-400 mb-8 flex-wrap">
            <Link href="/kokushi-navi" className="hover:text-[#F97316] transition-colors">国試ナビ</Link>
            <span className="text-slate-300">/</span>
            <span className="text-slate-600 font-black">{data.name}</span>
          </nav>

          {/* Subject header */}
          <div className="mb-8">
            <div className={`inline-flex items-center gap-2.5 ${color.bg} ${color.text} rounded-2xl px-4 py-2.5 mb-5`}>
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5 shrink-0">
                <path d={data.iconPath} />
              </svg>
              <span className="text-xs font-black">{data.nameId}</span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 mb-2 leading-snug">{data.name}</h1>
            {data.description && (
              <p className="text-sm text-slate-500 font-semibold leading-relaxed max-w-2xl">{data.description}</p>
            )}
          </div>

          {/* Section label */}
          <div className="mb-4">
            <h2 className="text-[11px] font-black uppercase tracking-widest text-slate-400">
              Daftar Dokumen — {data.pdfs.length} materi
            </h2>
          </div>

          {/* Guest trial banner */}
          {isGuest && (
            <div className="mb-4 flex items-center gap-3 rounded-2xl border border-orange-100 bg-orange-50/60 px-4 py-3">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4 text-[#F97316] shrink-0">
                <circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" />
              </svg>
              <p className="text-xs font-bold text-slate-700 leading-relaxed">
                <span className="font-black text-[#F97316]">Mode Percobaan</span> — Lihat daftar dokumen di bawah. <a href="/register" className="underline text-[#F97316] font-black">Daftar</a> untuk membuka dokumen.
              </p>
            </div>
          )}

          {/* PDF list */}
          {data.pdfs.length === 0 ? (
            <div className="text-center py-20 bg-white rounded-3xl border border-slate-100/50">
              <p className="text-base font-black text-slate-800">Materi segera hadir</p>
              <p className="text-sm text-slate-400 font-semibold mt-1">Instruktur sedang menyiapkan dokumen.</p>
            </div>
          ) : (
            <div className="space-y-3">
              {data.pdfs.map((pdf, idx) => {
                const learningStatus = ("learningStatus" in pdf ? pdf.learningStatus : "not_started") as KokushiDocumentStatus;
                const progressPercent = Number("progressPercent" in pdf ? pdf.progressPercent : 0);
                const lastPage = Number("lastPage" in pdf ? pdf.lastPage : 0);
                const totalPages = Number("totalPages" in pdf ? pdf.totalPages : pdf.pageCount ?? 0);
                const pdfItemContent = (
                  <>
                    <div className={`shrink-0 h-10 w-10 rounded-xl ${color.bg} flex items-center justify-center`}>
                      <span className={`text-xs font-black tabular-nums ${color.text}`}>
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                    </div>

                    <div className="flex-grow min-w-0">
                      <h3 className="text-sm font-black text-slate-900 group-hover:text-[#F97316] transition-colors leading-snug">
                        {pdf.title}
                      </h3>
                      <p className="text-[11px] font-bold text-slate-500 mt-0.5">{pdf.titleId}</p>
                      {pdf.description && (
                        <p className="text-[11px] text-slate-400 font-semibold mt-1 leading-relaxed line-clamp-1">
                          {pdf.description}
                        </p>
                      )}
                      {!isGuest && (
                        <div className="mt-2 space-y-1.5">
                          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[10px] font-bold">
                            <span className={learningStatus === "completed" ? "text-emerald-600" : learningStatus === "in_progress" ? "text-[#F97316]" : "text-slate-400"}>
                              {resolveDocumentStatusLabel(learningStatus)}
                            </span>
                            <span className="text-slate-300">·</span>
                            <span className="text-slate-400">
                              {resolveProgressLabel({ status: learningStatus, progressPercent, lastPage, totalPages })}
                            </span>
                          </div>
                          <div className="h-1 overflow-hidden rounded-full bg-slate-100" role="progressbar" aria-label={`Progres ${pdf.titleId}`} aria-valuemin={0} aria-valuemax={100} aria-valuenow={progressPercent}>
                            <div className={`h-full rounded-full ${learningStatus === "completed" ? "bg-emerald-500" : "bg-[#F97316]"}`} style={{ width: `${progressPercent}%` }} />
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="shrink-0 flex flex-col items-end gap-2">
                      {totalPages > 0 && (
                        <div className="flex items-center gap-1.5 text-[10px] font-black text-slate-300">
                          <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                            <path d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                          </svg>
                          {totalPages} hal
                        </div>
                      )}
                      {isGuest ? (
                        <div className="flex items-center gap-1.5 bg-slate-100 text-slate-400 rounded-lg px-2.5 py-1.5 text-[10px] font-black">
                          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="h-3 w-3">
                            <rect x="3" y="11" width="18" height="11" rx="2" ry="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" />
                          </svg>
                          Daftar dulu
                        </div>
                      ) : pdf.hasFile ? (
                        <div className={`flex items-center gap-1.5 ${color.bg} ${color.text} rounded-lg px-2.5 py-1.5 text-[10px] font-black`}>
                          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="h-3 w-3">
                            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" /><circle cx="12" cy="12" r="3" />
                          </svg>
                          {resolveDocumentCta(learningStatus)}
                        </div>
                      ) : (
                        <div className="flex items-center gap-1.5 bg-slate-50 text-slate-300 rounded-lg px-2.5 py-1.5 text-[10px] font-black">
                          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="h-3 w-3">
                            <circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" />
                          </svg>
                          Segera hadir
                        </div>
                      )}
                    </div>
                  </>
                );

                return isGuest ? (
                  <button
                    key={pdf.id}
                    onClick={() => setShowGuestModal(true)}
                    className="group w-full flex items-center gap-4 bg-white rounded-2xl p-4 sm:p-5 border border-slate-100/70 hover:border-orange-100 hover:shadow-[0_6px_24px_rgba(249,115,22,0.05)] transition-all duration-300 text-left"
                  >
                    {pdfItemContent}
                  </button>
                ) : (
                  <Link
                    key={pdf.id}
                    href={`/kokushi-navi/${subjectId}/${pdf.id}`}
                    className="group flex items-center gap-4 bg-white rounded-2xl p-4 sm:p-5 border border-slate-100/70 hover:border-orange-100 hover:shadow-[0_6px_24px_rgba(249,115,22,0.05)] transition-all duration-300"
                  >
                    {pdfItemContent}
                  </Link>
                );
              })}
            </div>
          )}

          <div className="mt-10 pt-8 border-t border-slate-100">
            <Link
              href="/kokushi-navi"
              className="inline-flex items-center gap-2 text-sm font-black text-slate-400 hover:text-[#F97316] transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="h-4 w-4">
                <polyline points="15 18 9 12 15 6" />
              </svg>
              Kembali ke 国試ナビ
            </Link>
          </div>
        </div>
      </div>

      <GuestLimitModal isOpen={showGuestModal} onClose={() => setShowGuestModal(false)} featureName="dokumen PDF" />
      <Footer />
    </>
  );
}
