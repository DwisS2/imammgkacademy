"use client";

import { useState, useCallback, useEffect, useMemo, useRef } from "react";
import { Document, Page, pdfjs } from "react-pdf";
import { trpc } from "@/lib/trpc/client";
import { PDF_PROGRESS_CONFIG } from "@/lib/kokushi-navi/monitoring";
import { resolvePdfRenderWindow } from "@/lib/kokushi-navi/viewer-window";
import Link from "next/link";
import "react-pdf/dist/Page/AnnotationLayer.css";
import "react-pdf/dist/Page/TextLayer.css";

pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  "pdfjs-dist/build/pdf.worker.min.mjs",
  import.meta.url
).toString();

type Props = {
  fileUrl: string;
  title: string;
  pdfId: string;
  initialPage?: number;
  initialProgressPercent?: number;
  initialCompletedAt?: Date | string | null;
  initialViewedPagesCount?: number;
  initialReachedEnd?: boolean;
  subjectHref: string;
  nextDocument?: { href: string; title: string } | null;
  onPageCountResolved?: (totalPages: number) => void;
};

type SaveStatus = "saving" | "saved" | "retrying" | "failed";

export default function KokushiPdfViewer({
  fileUrl,
  title,
  pdfId,
  initialPage = 1,
  initialProgressPercent = 0,
  initialCompletedAt = null,
  initialViewedPagesCount = 0,
  initialReachedEnd = false,
  subjectHref,
  nextDocument = null,
  onPageCountResolved,
}: Props) {
  const [numPages, setNumPages] = useState<number>(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [userScale, setUserScale] = useState(1.0);
  const [containerWidth, setContainerWidth] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [pageInput, setPageInput] = useState("1");
  const [documentKey, setDocumentKey] = useState(0);
  const [loadError, setLoadError] = useState(false);
  const [showResumePrompt, setShowResumePrompt] = useState(false);
  const [saveStatus, setSaveStatus] = useState<SaveStatus>("saved");
  const [liveProgress, setLiveProgress] = useState({
    status: initialCompletedAt ? "completed" : initialProgressPercent > 0 ? "in_progress" : "not_started",
    progressPercent: initialCompletedAt ? 100 : initialProgressPercent,
    viewedPagesCount: initialViewedPagesCount,
    reachedEnd: initialReachedEnd,
    completedAt: initialCompletedAt,
  });

  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const pageInputRef = useRef<HTMLInputElement>(null);
  const resumePrimaryRef = useRef<HTMLButtonElement>(null);
  const observerRef = useRef<IntersectionObserver | null>(null);
  const mutation = trpc.kokushi.trackPdfProgress.useMutation();
  const reportPageCount = trpc.kokushi.reportPdfPageCount.useMutation();
  const utils = trpc.useUtils();
  const tabIdRef = useRef("");
  const lastActivityAtRef = useRef(0);
  const lastHeartbeatAtRef = useRef(0);
  const lastTrackedPageRef = useRef(0);
  const openedRef = useRef(false);
  const currentPageRef = useRef(1);
  const sequenceRef = useRef(0);
  const saveAttemptRef = useRef(0);
  const userNavigatedRef = useRef(false);
  const resumeDecisionPendingRef = useRef(false);
  // Track latest intersection ratio per page across observer batches
  const ratiosRef = useRef<Map<number, number>>(new Map());

  useEffect(() => {
    const now = Date.now();
    tabIdRef.current = `pdf-tab-${now}-${crypto.randomUUID?.() ?? Math.random().toString(36).slice(2)}`;
    lastActivityAtRef.current = now;
    lastHeartbeatAtRef.current = now;
  }, []);

  const progressLabel = liveProgress.completedAt
    ? "Selesai"
    : liveProgress.progressPercent > 0
      ? `${liveProgress.progressPercent}% terbaca`
      : "Belum mulai";

  // Measure container width so PDF always fits the viewport at 100% zoom
  useEffect(() => {
    const el = scrollContainerRef.current;
    if (!el) return;
    const ro = new ResizeObserver((entries) => {
      for (const entry of entries) setContainerWidth(entry.contentRect.width);
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // pageWidth = available width × user zoom; 32px padding accounts for py/px gutters
  const pageWidth = containerWidth > 0 ? Math.max(80, (containerWidth - 32) * userScale) : 0;
  const estimatedPageHeight = pageWidth > 0 ? pageWidth * 1.414 : 800;
  const pageStride = estimatedPageHeight + 16;
  const renderWindow = resolvePdfRenderWindow({ totalPages: numPages, currentPage });
  const renderedPageNumbers = useMemo(
    () => Array.from(
      { length: Math.max(0, renderWindow.endPage - renderWindow.startPage + 1) },
      (_, index) => renderWindow.startPage + index,
    ),
    [renderWindow.endPage, renderWindow.startPage],
  );

  const sendTracking = useCallback(async (eventType: "open" | "page_view" | "heartbeat" | "complete", activeSeconds = 0) => {
    if (numPages <= 0) return;
    const sequence = sequenceRef.current + 1;
    sequenceRef.current = sequence;
    const sessionId = tabIdRef.current || "pdf-tab-pending";
    const payload = {
      pdfId,
      eventType,
      page: currentPageRef.current,
      totalPages: numPages,
      activeSeconds,
      isVisible: document.visibilityState === "visible",
      isIdle: Date.now() - lastActivityAtRef.current > PDF_PROGRESS_CONFIG.idleTimeoutSeconds * 1000,
      sessionId,
      sequence,
      eventId: `${sessionId}:${sequence}`,
      clientTimestamp: new Date().toISOString(),
    } as const;
    const attempt = saveAttemptRef.current + 1;
    saveAttemptRef.current = attempt;
    setSaveStatus("saving");
    try {
      const result = await mutation.mutateAsync(payload);
      setLiveProgress({
        status: result.progress.status,
        progressPercent: result.progress.progressPercent,
        viewedPagesCount: result.progress.viewedPagesCount,
        reachedEnd: result.progress.reachedEnd,
        completedAt: result.progress.completedAt,
      });
      if (saveAttemptRef.current === attempt) setSaveStatus("saved");
    } catch {
      if (saveAttemptRef.current !== attempt) return;
      setSaveStatus("retrying");
      await new Promise((resolve) => window.setTimeout(resolve, 700));
      try {
        const result = await mutation.mutateAsync({
          ...payload,
          eventId: `${payload.eventId}:retry`,
        });
        setLiveProgress({
          status: result.progress.status,
          progressPercent: result.progress.progressPercent,
          viewedPagesCount: result.progress.viewedPagesCount,
          reachedEnd: result.progress.reachedEnd,
          completedAt: result.progress.completedAt,
        });
        if (saveAttemptRef.current === attempt) setSaveStatus("saved");
      } catch {
        if (saveAttemptRef.current === attempt) setSaveStatus("failed");
      }
    }
  }, [mutation, numPages, pdfId]);

  async function onDocumentLoadSuccess({ numPages }: { numPages: number }) {
    setLoadError(false);
    try {
      await reportPageCount.mutateAsync({ pdfId, actualTotalPages: numPages });
      await Promise.all([
        utils.kokushi.getSubject.invalidate(),
        utils.kokushi.getProgress.invalidate({ pdfId }),
        utils.kokushi.listSubjects.invalidate(),
        utils.kokushi.getContinueReading.invalidate(),
      ]);
    } catch (error) {
      console.error("PDF page count reconciliation failed:", error);
    }
    setNumPages(numPages);
    onPageCountResolved?.(numPages);
    setIsLoading(false);
    setCurrentPage(1);
    currentPageRef.current = 1;
    setPageInput("1");
    resumeDecisionPendingRef.current = initialPage > 1;
    setShowResumePrompt(initialPage > 1);
  }

  const goToPage = useCallback((page: number, userInitiated = true) => {
    const clamped = Math.max(1, Math.min(page, numPages));
    if (userInitiated) {
      userNavigatedRef.current = true;
      setShowResumePrompt(false);
    }
    setCurrentPage(clamped);
    currentPageRef.current = clamped;
    setPageInput(String(clamped));
    if (renderWindow.virtualized) {
      requestAnimationFrame(() => {
        scrollContainerRef.current?.scrollTo({ top: (clamped - 1) * pageStride, behavior: "smooth" });
      });
    } else {
      document.getElementById(`pdf-page-${clamped}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    lastActivityAtRef.current = Date.now();
  }, [numPages, pageStride, renderWindow.virtualized]);

  // Set up IntersectionObserver to track which page is most visible while scrolling
  useEffect(() => {
    if (numPages === 0) return;
    const root = scrollContainerRef.current;
    if (!root) return;

    observerRef.current?.disconnect();
    ratiosRef.current.clear();

    observerRef.current = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const page = parseInt(entry.target.id.replace("pdf-page-", ""), 10);
          ratiosRef.current.set(page, entry.intersectionRatio);
        }
        let maxRatio = 0;
        let maxPage = 1;
        ratiosRef.current.forEach((ratio, page) => {
          if (ratio > maxRatio) { maxRatio = ratio; maxPage = page; }
        });
        if (maxRatio > 0) {
          setCurrentPage(maxPage);
          currentPageRef.current = maxPage;
          setPageInput(String(maxPage));
        }
      },
      { root, threshold: [0, 0.25, 0.5, 0.75, 1.0] }
    );

    for (const pageNumber of renderedPageNumbers) {
      const el = document.getElementById(`pdf-page-${pageNumber}`);
      if (el) observerRef.current.observe(el);
    }

    return () => observerRef.current?.disconnect();
  }, [currentPage, numPages, pageWidth, renderedPageNumbers]);

  useEffect(() => {
    if (!showResumePrompt) return;
    resumePrimaryRef.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      resumeDecisionPendingRef.current = false;
      setShowResumePrompt(false);
      goToPage(1, false);
      requestAnimationFrame(() => pageInputRef.current?.focus());
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [goToPage, showResumePrompt]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (showResumePrompt || event.target instanceof HTMLInputElement || event.target instanceof HTMLButtonElement) return;
      if (event.key === "ArrowRight" || event.key === "PageDown") {
        event.preventDefault();
        goToPage(currentPageRef.current + 1);
      }
      if (event.key === "ArrowLeft" || event.key === "PageUp") {
        event.preventDefault();
        goToPage(currentPageRef.current - 1);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [goToPage, numPages, showResumePrompt]);

  useEffect(() => {
    const markActive = () => {
      lastActivityAtRef.current = Date.now();
    };
    const root = scrollContainerRef.current;
    window.addEventListener("mousemove", markActive, { passive: true });
    window.addEventListener("keydown", markActive);
    window.addEventListener("focus", markActive);
    root?.addEventListener("scroll", markActive, { passive: true });
    return () => {
      window.removeEventListener("mousemove", markActive);
      window.removeEventListener("keydown", markActive);
      window.removeEventListener("focus", markActive);
      root?.removeEventListener("scroll", markActive);
    };
  }, []);

  useEffect(() => {
    if (numPages <= 0 || openedRef.current) return;
    openedRef.current = true;
    currentPageRef.current = Math.max(1, Math.min(initialPage, numPages));
    sendTracking("open", 0);
  }, [initialPage, numPages, sendTracking]);

  useEffect(() => {
    if (numPages <= 0 || resumeDecisionPendingRef.current || currentPage === lastTrackedPageRef.current) return;
    lastTrackedPageRef.current = currentPage;
    currentPageRef.current = currentPage;
    sendTracking(currentPage >= numPages ? "complete" : "page_view", 0);
  }, [currentPage, numPages, sendTracking]);

  useEffect(() => {
    if (numPages <= 0) return;
    const leaseKey = `kokushi-pdf-active-tab:${pdfId}`;
    const interval = window.setInterval(() => {
      const now = Date.now();
      const isVisible = document.visibilityState === "visible";
      const isIdle = now - lastActivityAtRef.current > PDF_PROGRESS_CONFIG.idleTimeoutSeconds * 1000;
      const rawLease = localStorage.getItem(leaseKey);
      let activeTab = "";
      let expiresAt = 0;
      if (rawLease) {
        try {
          const parsed = JSON.parse(rawLease) as { tabId?: string; expiresAt?: number };
          activeTab = parsed.tabId ?? "";
          expiresAt = parsed.expiresAt ?? 0;
        } catch {
          activeTab = "";
        }
      }
      if (isVisible && !isIdle && (!activeTab || activeTab === tabIdRef.current || expiresAt < now)) {
        localStorage.setItem(leaseKey, JSON.stringify({ tabId: tabIdRef.current, expiresAt: now + PDF_PROGRESS_CONFIG.heartbeatSeconds * 1500 }));
        const elapsed = Math.floor((now - lastHeartbeatAtRef.current) / 1000);
        const credited = Math.min(Math.max(elapsed, 0), PDF_PROGRESS_CONFIG.maxCreditedHeartbeatSeconds);
        if (credited > 0) sendTracking("heartbeat", credited);
      }
      lastHeartbeatAtRef.current = now;
    }, PDF_PROGRESS_CONFIG.heartbeatSeconds * 1000);

    const flush = () => {
      const now = Date.now();
      if (document.visibilityState === "visible" && now - lastActivityAtRef.current <= PDF_PROGRESS_CONFIG.idleTimeoutSeconds * 1000) {
        const credited = Math.min(Math.floor((now - lastHeartbeatAtRef.current) / 1000), PDF_PROGRESS_CONFIG.maxCreditedHeartbeatSeconds);
        if (credited > 0) sendTracking("heartbeat", credited);
      }
    };
    window.addEventListener("pagehide", flush);
    document.addEventListener("visibilitychange", flush);
    return () => {
      window.clearInterval(interval);
      window.removeEventListener("pagehide", flush);
      document.removeEventListener("visibilitychange", flush);
    };
  }, [numPages, pdfId, sendTracking]);

  const handleZoomIn = useCallback(() => setUserScale((s: number) => Math.min(s + 0.2, 3)), []);
  const handleZoomOut = useCallback(() => setUserScale((s: number) => Math.max(s - 0.2, 0.3)), []);
  const handleZoomReset = useCallback(() => setUserScale(1.0), []);

  function handlePageInputKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter") {
      const n = parseInt(pageInput, 10);
      if (!isNaN(n)) goToPage(n);
    }
  }

  const saveLabel = {
    saving: "Menyimpan…",
    saved: "Progres tersimpan",
    retrying: "Koneksi terputus, akan dicoba ulang",
    failed: "Progres belum tersimpan",
  }[saveStatus];

  const retryDocument = () => {
    setLoadError(false);
    setIsLoading(true);
    setNumPages(0);
    setDocumentKey((key) => key + 1);
  };

  return (
    <div className="flex flex-col h-full bg-[#1a1a2e]">

      {/* ── Toolbar ──────────────────────────────────────────────── */}
      <div className="shrink-0 flex items-center justify-between gap-3 px-4 py-3 bg-[#16213e] border-b border-white/5">

        {/* Left: page navigation */}
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => goToPage(currentPage - 1)}
            disabled={currentPage <= 1}
            className="h-11 w-11 rounded-lg bg-white/5 hover:bg-white/10 disabled:opacity-30 flex items-center justify-center text-white/70 hover:text-white transition-colors duration-150 cursor-pointer disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316]"
            aria-label="Halaman sebelumnya"
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="h-3.5 w-3.5">
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>

          <div className="flex items-center gap-1.5 bg-white/5 rounded-lg px-2.5 py-1">
            <input
              ref={pageInputRef}
              type="text"
              value={pageInput}
              onChange={(e) => setPageInput(e.target.value)}
              onKeyDown={handlePageInputKeyDown}
              onBlur={() => {
                const n = parseInt(pageInput, 10);
                if (!isNaN(n)) goToPage(n);
                else setPageInput(String(currentPage));
              }}
              className="h-8 w-9 rounded-md bg-transparent text-center text-[11px] font-black text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316]"
              aria-label="Nomor halaman"
            />
            <span className="text-[11px] text-white/30 font-bold">/ {numPages || "—"}</span>
          </div>

          <button
            onClick={() => goToPage(currentPage + 1)}
            disabled={currentPage >= numPages}
            className="h-11 w-11 rounded-lg bg-white/5 hover:bg-white/10 disabled:opacity-30 flex items-center justify-center text-white/70 hover:text-white transition-colors duration-150 cursor-pointer disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316]"
            aria-label="Halaman berikutnya"
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="h-3.5 w-3.5">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>
        </div>

        {/* Center: title */}
        <div className="hidden sm:block flex-1 min-w-0 px-4">
          <p className="text-[11px] font-black text-white/50 truncate text-center">{title}</p>
          <p className="text-[9px] font-bold text-white/25 truncate text-center">{progressLabel}</p>
          <p className={`mt-0.5 truncate text-center text-[9px] font-bold ${saveStatus === "failed" ? "text-red-300" : saveStatus === "retrying" ? "text-amber-300" : "text-white/30"}`} aria-live="polite">
            {saveLabel}
          </p>
        </div>

        {/* Right: zoom controls */}
        <div className="flex items-center gap-1.5">
          <button
            onClick={handleZoomOut}
            disabled={userScale <= 0.3}
            className="h-11 w-11 rounded-lg bg-white/5 hover:bg-white/10 disabled:opacity-30 flex items-center justify-center text-white/70 hover:text-white transition-colors duration-150 cursor-pointer disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316]"
            aria-label="Perkecil"
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="h-3.5 w-3.5">
              <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" /><line x1="8" y1="11" x2="14" y2="11" />
            </svg>
          </button>

          <button
            onClick={handleZoomReset}
            className="h-11 px-2.5 rounded-lg bg-white/5 hover:bg-white/10 text-[10px] font-black text-white/60 hover:text-white transition-colors duration-150 cursor-pointer tabular-nums min-w-[48px] text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316]"
            aria-label="Reset zoom"
          >
            {Math.round(userScale * 100)}%
          </button>

          <button
            onClick={handleZoomIn}
            disabled={userScale >= 3}
            className="h-11 w-11 rounded-lg bg-white/5 hover:bg-white/10 disabled:opacity-30 flex items-center justify-center text-white/70 hover:text-white transition-colors duration-150 cursor-pointer disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316]"
            aria-label="Perbesar"
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="h-3.5 w-3.5">
              <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" /><line x1="11" y1="8" x2="11" y2="14" /><line x1="8" y1="11" x2="14" y2="11" />
            </svg>
          </button>
        </div>
      </div>

      {/* ── PDF Canvas ───────────────────────────────────────────── */}
      <div ref={scrollContainerRef} className="relative flex-grow overflow-y-auto overflow-x-auto bg-[#17213a]">
        <div className="flex flex-col items-center gap-4 py-6 px-4">

          {isLoading && (
            <div className="flex flex-col items-center justify-center py-20 gap-4">
              <div className="h-10 w-10 rounded-full border-2 border-[#F97316]/30 border-t-[#F97316] animate-spin" />
              <p className="text-xs font-bold text-white/30">Memuat dokumen…</p>
            </div>
          )}

          <Document
            key={documentKey}
            file={fileUrl}
            onLoadSuccess={onDocumentLoadSuccess}
            onLoadError={(err) => {
              console.error("PDF load error:", err);
              setIsLoading(false);
              setLoadError(true);
            }}
            loading={null}
            className="flex flex-col items-center gap-4"
          >
            {renderWindow.virtualized && renderWindow.startPage > 1 && (
              <div aria-hidden="true" style={{ height: (renderWindow.startPage - 1) * pageStride }} />
            )}
            {renderedPageNumbers.map((page) => {
              const isNear = Math.abs(page - currentPage) <= 2;
              return (
                <div
                  key={page}
                  id={`pdf-page-${page}`}
                  className="shadow-[0_4px_32px_rgba(0,0,0,0.4)] rounded-sm overflow-hidden"
                  style={
                    isNear && pageWidth > 0
                      ? undefined
                      : { minHeight: estimatedPageHeight, width: pageWidth || "100%", background: "#17213a" }
                  }
                >
                  {isNear && pageWidth > 0 && (
                    <Page
                      pageNumber={page}
                      width={pageWidth}
                      renderTextLayer={true}
                      renderAnnotationLayer={true}
                      onRenderSuccess={() => {
                        if (page === renderWindow.startPage) setIsLoading(false);
                      }}
                    />
                  )}
                </div>
              );
            })}
            {renderWindow.virtualized && renderWindow.endPage < numPages && (
              <div aria-hidden="true" style={{ height: (numPages - renderWindow.endPage) * pageStride }} />
            )}
          </Document>

          {loadError && (
            <div className="absolute inset-0 z-20 flex items-center justify-center bg-[#17213a] px-6">
              <div className="w-full max-w-sm text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white/5 text-white/40">
                  <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-7 w-7">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                    <path d="M14 2v6h6M9 15h6M12 12v6" />
                  </svg>
                </div>
                <h2 className="mt-4 text-base font-black text-white">Dokumen gagal dimuat</h2>
                <p className="mt-2 text-xs font-semibold leading-relaxed text-white/45">
                  Periksa koneksi lalu coba lagi. Progres yang sudah tersimpan tidak akan hilang.
                </p>
                <div className="mt-5 flex flex-col gap-2 sm:flex-row sm:justify-center">
                  <button onClick={retryDocument} className="min-h-11 rounded-xl bg-[#F97316] px-4 text-xs font-black text-white hover:bg-orange-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316]">
                    Coba Lagi
                  </button>
                  <Link href={subjectHref} className="inline-flex min-h-11 items-center justify-center rounded-xl bg-white/10 px-4 text-xs font-black text-white/70 hover:bg-white/15 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70">
                    Kembali ke Daftar
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>

        {showResumePrompt && !loadError && (
          <div className="absolute inset-0 z-20 flex items-center justify-center bg-[#0b1224]/65 px-4 backdrop-blur-sm">
            <div role="dialog" aria-modal="true" aria-labelledby="resume-title" className="w-full max-w-sm rounded-2xl border border-white/10 bg-[#16213e] p-5 shadow-2xl">
              <p className="text-[10px] font-black uppercase tracking-widest text-orange-300">Lanjutkan Membaca</p>
              <h2 id="resume-title" className="mt-2 text-lg font-black text-white">
                Lanjutkan dari halaman {Math.min(initialPage, numPages)}?
              </h2>
              <p className="mt-2 text-xs font-semibold leading-relaxed text-white/45">
                Progres sebelumnya tetap tersimpan pada pilihan mana pun.
              </p>
              <div className="mt-5 flex flex-col gap-2 sm:flex-row">
                <button
                  ref={resumePrimaryRef}
                  onClick={() => {
                    resumeDecisionPendingRef.current = false;
                    if (!userNavigatedRef.current) goToPage(initialPage, false);
                    setShowResumePrompt(false);
                    requestAnimationFrame(() => pageInputRef.current?.focus());
                  }}
                  className="min-h-11 flex-1 rounded-xl bg-[#F97316] px-4 text-xs font-black text-white hover:bg-orange-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316]"
                >
                  Lanjutkan
                </button>
                <button
                  onClick={() => {
                    resumeDecisionPendingRef.current = false;
                    if (!userNavigatedRef.current) goToPage(1, false);
                    setShowResumePrompt(false);
                    sendTracking("page_view", 0);
                    requestAnimationFrame(() => pageInputRef.current?.focus());
                  }}
                  className="min-h-11 flex-1 rounded-xl bg-white/10 px-4 text-xs font-black text-white/70 hover:bg-white/15 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
                >
                  Mulai dari Awal
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* ── Bottom progress bar ──────────────────────────────────── */}
      {numPages > 0 && (
        <div className="shrink-0 px-4 py-2 bg-[#16213e] border-t border-white/5">
          <div
            className="h-1 w-full bg-white/10 rounded-full overflow-hidden"
            role="progressbar"
            aria-label="Progres membaca dokumen"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={liveProgress.progressPercent}
          >
            <div
              className={`h-full rounded-full transition-[width] duration-300 ${liveProgress.completedAt ? "bg-emerald-400" : "bg-[#F97316]"}`}
              style={{ width: `${liveProgress.progressPercent}%` }}
            />
          </div>
          <div className="mt-1 flex items-center justify-between gap-3 text-[9px] font-bold text-white/30">
            <span>Halaman {currentPage} dari {numPages}</span>
            <span>{liveProgress.viewedPagesCount} halaman tercatat · {liveProgress.progressPercent}%</span>
          </div>
          <p className={`mt-1 text-center text-[9px] font-bold sm:hidden ${saveStatus === "failed" ? "text-red-300" : saveStatus === "retrying" ? "text-amber-300" : "text-white/30"}`} aria-live="polite">
            {saveLabel}
          </p>
          <p className="mt-1 text-center text-[9px] font-semibold text-white/25">
            Baca minimal {PDF_PROGRESS_CONFIG.completionViewedPercent}% halaman dan capai bagian akhir agar materi selesai.
          </p>
          {liveProgress.reachedEnd && !liveProgress.completedAt && (
            <p className="mt-1 text-center text-[10px] font-bold text-amber-300">
              Beberapa halaman belum tercatat dibaca. Lengkapi bagian yang terlewat.
            </p>
          )}
          {liveProgress.completedAt && (
            <div className="mt-2 flex flex-col items-center justify-between gap-2 rounded-xl bg-emerald-400/10 px-3 py-2 sm:flex-row">
              <span className="text-[10px] font-black text-emerald-300">Selesai</span>
              {nextDocument ? (
                <Link href={nextDocument.href} className="inline-flex min-h-9 items-center justify-center rounded-lg bg-[#F97316] px-3 text-[10px] font-black text-white hover:bg-orange-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316]">
                  Lanjut ke Materi Berikutnya
                </Link>
              ) : (
                <span className="text-[10px] font-bold text-white/45">Semua materi pada Bidang ini sudah selesai</span>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
