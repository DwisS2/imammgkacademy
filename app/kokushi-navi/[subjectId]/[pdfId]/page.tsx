"use client";

import { use, useRef, useState } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { trpc } from "@/lib/trpc/client";
import { getColor } from "@/lib/kokushi-navi/colors";

const KokushiPdfViewer = dynamic(() => import("@/components/KokushiPdfViewer"), {
  ssr: false,
  loading: () => (
    <div className="flex-grow flex items-center justify-center bg-[#1a1a2e]">
      <div className="flex flex-col items-center gap-4">
        <div className="h-10 w-10 rounded-full border-2 border-[#F97316]/30 border-t-[#F97316] animate-spin" />
        <p className="text-xs font-bold text-white/30">Memuat viewer…</p>
      </div>
    </div>
  ),
});

type SessionUserAccess = {
  role?: string | null;
  allowedMenus?: string[];
};

export default function KokushiPdfViewerPage({
  params,
}: {
  params: Promise<{ subjectId: string; pdfId: string }>;
}) {
  const { subjectId, pdfId } = use(params);
  const { data: session, status } = useSession();
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [actualPageCount, setActualPageCount] = useState<number | null>(null);
  const sidebarButtonRef = useRef<HTMLButtonElement>(null);

  const closeSidebar = () => {
    setSidebarOpen(false);
    requestAnimationFrame(() => sidebarButtonRef.current?.focus());
  };

  useEffect(() => {
    if (status === "unauthenticated") router.replace("/login");
  }, [status, router]);

  const sessionUser = session?.user as SessionUserAccess | undefined;
  const allowedMenus: string[] = sessionUser?.allowedMenus ?? [];
  const role = sessionUser?.role;
  const hasAccess = role === "admin" || allowedMenus.includes("kokushi-navi");

  const { data: subjectData, isLoading: subjectLoading } = trpc.kokushi.getSubject.useQuery(
    { subjectId },
    { enabled: status === "authenticated" && hasAccess }
  );
  const { data: progress } = trpc.kokushi.getProgress.useQuery(
    { pdfId },
    { enabled: status === "authenticated" && hasAccess }
  );

  const subject = subjectData;
  const allPdfs = subjectData?.pdfs ?? [];
  const pdf = allPdfs.find((p) => p.id === pdfId);
  const currentIndex = allPdfs.findIndex((p) => p.id === pdfId);
  const prevPdf = currentIndex > 0 ? allPdfs[currentIndex - 1] : null;
  const nextPdf = currentIndex < allPdfs.length - 1 ? allPdfs[currentIndex + 1] : null;

  const color = getColor(subject?.colorKey ?? "orange");

  if (status === "loading" || subjectLoading) {
    return (
      <div className="h-screen flex items-center justify-center bg-[#1a1a2e]">
        <div className="h-1.5 w-32 bg-white/10 rounded-full overflow-hidden">
          <div className="loading-progress h-full rounded-full bg-[#F97316]" />
        </div>
      </div>
    );
  }

  if (!hasAccess || !subject || !pdf) {
    return (
      <div className="h-screen flex items-center justify-center bg-[#1a1a2e]">
        <div className="text-center space-y-3">
          <p className="text-white/50 font-bold text-sm">
            {!hasAccess ? "Akses tidak diizinkan." : "Dokumen tidak ditemukan."}
          </p>
          <Link href="/kokushi-navi" className="text-[#F97316] text-xs font-black hover:underline">
            ← Kembali ke 国試ナビ
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen flex flex-col overflow-hidden bg-[#17213a]">

      {/* ── Top Header ───────────────────────────────────────────── */}
      <header className="shrink-0 flex items-center gap-3 px-4 py-3 pt-[max(0.75rem,env(safe-area-inset-top))] bg-[#101a31] border-b border-white/5 z-20">

        {/* Back */}
        <Link
          href={`/kokushi-navi/${subjectId}`}
          className="shrink-0 flex items-center gap-1.5 text-white/50 hover:text-white transition-colors group"
          aria-label="Kembali"
        >
          <div className="h-11 w-11 rounded-lg bg-white/5 group-hover:bg-white/10 flex items-center justify-center transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="h-3.5 w-3.5">
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </div>
          <span className="text-[11px] font-black hidden sm:block">Kembali</span>
        </Link>

        <div className="w-px h-5 bg-white/10 shrink-0" />

        {/* Breadcrumb */}
        <div className="flex items-center gap-1.5 min-w-0 flex-1">
          <div className={`shrink-0 h-5 w-5 rounded-md ${color.bg} flex items-center justify-center`}>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className={`h-3 w-3 ${color.text}`}
            >
              <path d={subject.iconPath} />
            </svg>
          </div>
          <span className="text-[10px] font-bold text-white/30 truncate hidden sm:block">
            {subject.name}
          </span>
          <span className="text-white/15 text-[10px] hidden sm:block">/</span>
          <span className="text-[11px] font-black text-white/70 truncate">{pdf.title}</span>
        </div>

        {/* Right: page count + no-download badge + sidebar toggle */}
        <div className="shrink-0 flex items-center gap-2">
          {(actualPageCount ?? pdf.pageCount) && (
            <div className="hidden sm:flex items-center gap-1.5 text-[10px] font-black text-white/30">
              <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              {actualPageCount ?? pdf.pageCount} hal
            </div>
          )}

          <div title="Materi dilindungi dan hanya tersedia melalui reader KaigoLearn." className="flex items-center gap-1 rounded-lg bg-white/5 px-2 py-1 text-[9px] font-bold text-white/45">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="h-3 w-3">
              <line x1="1" y1="1" x2="23" y2="23" /><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" /><polyline points="17 8 12 3 7 8" /><line x1="12" y1="3" x2="12" y2="15" />
            </svg>
            <span className="hidden sm:inline">Hanya dapat dibaca di aplikasi</span>
          </div>

          <button
            ref={sidebarButtonRef}
            onClick={() => setSidebarOpen((p) => !p)}
            className="lg:hidden h-11 w-11 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center text-white/50 hover:text-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316]"
            aria-label="Daftar dokumen"
            aria-expanded={sidebarOpen}
            aria-controls="kokushi-document-drawer"
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4">
              <line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          </button>
        </div>
      </header>

      {/* ── Main Layout ──────────────────────────────────────────── */}
      <div className="flex-grow flex overflow-hidden relative">

        {/* Sidebar — document list */}
        <aside
          id="kokushi-document-drawer"
          className={`
            absolute lg:relative z-30 top-0 bottom-0 left-0
            w-72 shrink-0 flex flex-col bg-[#101a31] border-r border-white/5
            transition-transform duration-300 overscroll-contain
            ${sidebarOpen ? "!translate-x-0" : "-translate-x-full lg:translate-x-0"}
          `}
        >
          <div className="shrink-0 flex items-center justify-between px-4 py-3 border-b border-white/5">
            <div className="space-y-0.5">
              <p className="text-[10px] font-black uppercase tracking-widest text-white/30">Dokumen Lainnya</p>
              <p className="text-xs font-black text-white/60">{subject.name}</p>
            </div>
            <button
              onClick={closeSidebar}
              className="lg:hidden h-11 w-11 rounded-md bg-white/5 hover:bg-white/10 flex items-center justify-center text-white/40 hover:text-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316]"
              aria-label="Tutup daftar dokumen"
            >
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="h-3.5 w-3.5">
                <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          </div>

          <nav className="flex-grow overflow-y-auto py-2">
            {allPdfs.map((p, idx) => {
              const isActive = p.id === pdfId;
              return (
                <Link
                  key={p.id}
                  href={`/kokushi-navi/${subjectId}/${p.id}`}
                  onClick={() => setSidebarOpen(false)}
                  aria-current={isActive ? "page" : undefined}
                  className={`flex items-start gap-3 px-4 py-3 transition-all duration-150 ${
                    isActive
                      ? "bg-[#F97316]/10 border-l-2 border-[#F97316]"
                      : "hover:bg-white/5 border-l-2 border-transparent"
                  }`}
                >
                  <span className={`shrink-0 text-[10px] font-black tabular-nums mt-0.5 ${isActive ? "text-[#F97316]" : "text-white/20"}`}>
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <div className="flex-grow min-w-0">
                    <p className={`text-[11px] font-black leading-snug ${isActive ? "text-white" : "text-white/50"}`}>
                      {p.title}
                    </p>
                    <p className={`text-[10px] font-semibold mt-0.5 ${isActive ? "text-white/40" : "text-white/25"}`}>
                      {p.titleId}
                    </p>
                  </div>
                  {isActive && <div className="shrink-0 h-1.5 w-1.5 rounded-full bg-[#F97316] mt-1.5" />}
                </Link>
              );
            })}
          </nav>

          <div className="shrink-0 border-t border-white/5 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] flex gap-2">
            {prevPdf ? (
              <Link
                href={`/kokushi-navi/${subjectId}/${prevPdf.id}`}
                className="flex-1 flex items-center justify-center gap-1.5 h-11 rounded-xl bg-white/5 hover:bg-white/10 text-[10px] font-black text-white/40 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316]"
              >
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="h-3 w-3">
                  <polyline points="15 18 9 12 15 6" />
                </svg>
                Sebelumnya
              </Link>
            ) : (
              <div className="flex-1" />
            )}
            {nextPdf && (
              <Link
                href={`/kokushi-navi/${subjectId}/${nextPdf.id}`}
                className="flex-1 flex items-center justify-center gap-1.5 h-11 rounded-xl bg-[#F97316]/20 hover:bg-[#F97316]/30 text-[10px] font-black text-[#F97316] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316]"
              >
                Berikutnya
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="h-3 w-3">
                  <polyline points="9 18 15 12 9 6" />
                </svg>
              </Link>
            )}
          </div>
        </aside>

        {sidebarOpen && (
          <button
            type="button"
            className="lg:hidden absolute inset-0 z-[5] bg-black/50"
            onClick={closeSidebar}
            aria-label="Tutup daftar dokumen"
          />
        )}

        {/* PDF viewer */}
        <div className="flex-grow flex flex-col overflow-hidden">
          {pdf.hasFile ? (
            <KokushiPdfViewer
              fileUrl={`/api/kokushi-navi/pdf/${pdfId}`}
              title={pdf.title}
              pdfId={pdfId}
              initialPage={progress?.lastPage ?? 1}
              initialProgressPercent={progress?.progressPercent ?? 0}
              initialCompletedAt={progress?.completedAt ?? null}
              initialViewedPagesCount={progress?.viewedPagesCount ?? 0}
              initialReachedEnd={progress?.reachedEnd ?? false}
              subjectHref={`/kokushi-navi/${subjectId}`}
              nextDocument={nextPdf ? {
                href: `/kokushi-navi/${subjectId}/${nextPdf.id}`,
                title: nextPdf.title,
              } : null}
              onPageCountResolved={setActualPageCount}
            />
          ) : (
            <div className="flex-grow flex flex-col items-center justify-center gap-5 bg-[#1a1a2e] px-6 text-center">
              <div className="h-16 w-16 rounded-2xl bg-white/5 flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-8 w-8 text-white/20">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                  <polyline points="14 2 14 8 20 8" />
                  <line x1="12" y1="12" x2="12" y2="16" />
                  <line x1="12" y1="10" x2="12.01" y2="10" />
                </svg>
              </div>
              <div className="space-y-1.5">
                <p className="text-sm font-black text-white/50">Materi belum tersedia</p>
                <p className="text-[11px] font-semibold text-white/25 max-w-xs leading-relaxed">
                  Instruktur belum mengunggah file untuk dokumen ini. Cek kembali nanti.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
