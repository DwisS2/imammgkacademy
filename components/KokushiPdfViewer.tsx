"use client";

import { useState, useCallback, useEffect, useRef } from "react";
import { Document, Page, pdfjs } from "react-pdf";
import { trpc } from "@/lib/trpc/client";
import { PDF_PROGRESS_CONFIG } from "@/lib/kokushi-navi/monitoring";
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
};

export default function KokushiPdfViewer({
  fileUrl,
  title,
  pdfId,
  initialPage = 1,
  initialProgressPercent = 0,
  initialCompletedAt = null,
}: Props) {
  const [numPages, setNumPages] = useState<number>(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [userScale, setUserScale] = useState(1.0);
  const [containerWidth, setContainerWidth] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [pageInput, setPageInput] = useState("1");

  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const observerRef = useRef<IntersectionObserver | null>(null);
  const mutation = trpc.kokushi.trackPdfProgress.useMutation();
  const tabIdRef = useRef("");
  const lastActivityAtRef = useRef(0);
  const lastHeartbeatAtRef = useRef(0);
  const lastTrackedPageRef = useRef(0);
  const openedRef = useRef(false);
  const resumedRef = useRef(false);
  const currentPageRef = useRef(1);
  const sequenceRef = useRef(0);
  // Track latest intersection ratio per page across observer batches
  const ratiosRef = useRef<Map<number, number>>(new Map());

  useEffect(() => {
    const now = Date.now();
    tabIdRef.current = `pdf-tab-${now}-${crypto.randomUUID?.() ?? Math.random().toString(36).slice(2)}`;
    lastActivityAtRef.current = now;
    lastHeartbeatAtRef.current = now;
  }, []);

  const progressLabel = initialCompletedAt
    ? "Selesai"
    : initialProgressPercent > 0
      ? `${initialProgressPercent}% terbaca`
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

  const sendTracking = useCallback((eventType: "open" | "page_view" | "heartbeat" | "complete", activeSeconds = 0) => {
    if (numPages <= 0) return;
    const sequence = sequenceRef.current + 1;
    sequenceRef.current = sequence;
    const sessionId = tabIdRef.current || "pdf-tab-pending";
    mutation.mutate({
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
    });
  }, [mutation, numPages, pdfId]);

  function onDocumentLoadSuccess({ numPages }: { numPages: number }) {
    setNumPages(numPages);
    setIsLoading(false);
    const resumePage = Math.max(1, Math.min(initialPage, numPages));
    setCurrentPage(resumePage);
    setPageInput(String(resumePage));
  }

  function goToPage(page: number) {
    const clamped = Math.max(1, Math.min(page, numPages));
    setCurrentPage(clamped);
    currentPageRef.current = clamped;
    setPageInput(String(clamped));
    document.getElementById(`pdf-page-${clamped}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
    lastActivityAtRef.current = Date.now();
  }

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

    for (let i = 1; i <= numPages; i++) {
      const el = document.getElementById(`pdf-page-${i}`);
      if (el) observerRef.current.observe(el);
    }

    return () => observerRef.current?.disconnect();
  }, [numPages]);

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
    if (numPages <= 0 || resumedRef.current) return;
    const page = Math.max(1, Math.min(initialPage, numPages));
    resumedRef.current = true;
    requestAnimationFrame(() => {
      document.getElementById(`pdf-page-${page}`)?.scrollIntoView({ behavior: "auto", block: "start" });
    });
  }, [initialPage, numPages]);

  useEffect(() => {
    if (numPages <= 0 || currentPage === lastTrackedPageRef.current) return;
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

  return (
    <div className="flex flex-col h-full bg-[#1a1a2e]">

      {/* ── Toolbar ──────────────────────────────────────────────── */}
      <div className="shrink-0 flex items-center justify-between gap-3 px-4 py-3 bg-[#16213e] border-b border-white/5">

        {/* Left: page navigation */}
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => goToPage(currentPage - 1)}
            disabled={currentPage <= 1}
            className="h-7 w-7 rounded-lg bg-white/5 hover:bg-white/10 disabled:opacity-30 flex items-center justify-center text-white/70 hover:text-white transition-all duration-150 cursor-pointer disabled:cursor-not-allowed"
            aria-label="Halaman sebelumnya"
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="h-3.5 w-3.5">
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>

          <div className="flex items-center gap-1.5 bg-white/5 rounded-lg px-2.5 py-1">
            <input
              type="text"
              value={pageInput}
              onChange={(e) => setPageInput(e.target.value)}
              onKeyDown={handlePageInputKeyDown}
              onBlur={() => {
                const n = parseInt(pageInput, 10);
                if (!isNaN(n)) goToPage(n);
                else setPageInput(String(currentPage));
              }}
              className="w-8 bg-transparent text-center text-[11px] font-black text-white focus:outline-none"
              aria-label="Nomor halaman"
            />
            <span className="text-[11px] text-white/30 font-bold">/ {numPages || "—"}</span>
          </div>

          <button
            onClick={() => goToPage(currentPage + 1)}
            disabled={currentPage >= numPages}
            className="h-7 w-7 rounded-lg bg-white/5 hover:bg-white/10 disabled:opacity-30 flex items-center justify-center text-white/70 hover:text-white transition-all duration-150 cursor-pointer disabled:cursor-not-allowed"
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
        </div>

        {/* Right: zoom controls */}
        <div className="flex items-center gap-1.5">
          <button
            onClick={handleZoomOut}
            disabled={userScale <= 0.3}
            className="h-7 w-7 rounded-lg bg-white/5 hover:bg-white/10 disabled:opacity-30 flex items-center justify-center text-white/70 hover:text-white transition-all duration-150 cursor-pointer disabled:cursor-not-allowed"
            aria-label="Perkecil"
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="h-3.5 w-3.5">
              <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" /><line x1="8" y1="11" x2="14" y2="11" />
            </svg>
          </button>

          <button
            onClick={handleZoomReset}
            className="h-7 px-2.5 rounded-lg bg-white/5 hover:bg-white/10 text-[10px] font-black text-white/60 hover:text-white transition-all duration-150 cursor-pointer tabular-nums min-w-[44px] text-center"
            aria-label="Reset zoom"
          >
            {Math.round(userScale * 100)}%
          </button>

          <button
            onClick={handleZoomIn}
            disabled={userScale >= 3}
            className="h-7 w-7 rounded-lg bg-white/5 hover:bg-white/10 disabled:opacity-30 flex items-center justify-center text-white/70 hover:text-white transition-all duration-150 cursor-pointer disabled:cursor-not-allowed"
            aria-label="Perbesar"
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="h-3.5 w-3.5">
              <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" /><line x1="11" y1="8" x2="11" y2="14" /><line x1="8" y1="11" x2="14" y2="11" />
            </svg>
          </button>
        </div>
      </div>

      {/* ── PDF Canvas ───────────────────────────────────────────── */}
      <div ref={scrollContainerRef} className="flex-grow overflow-y-auto overflow-x-auto bg-[#1a1a2e]">
        <div className="flex flex-col items-center gap-4 py-6 px-4">

          {isLoading && (
            <div className="flex flex-col items-center justify-center py-20 gap-4">
              <div className="h-10 w-10 rounded-full border-2 border-[#F97316]/30 border-t-[#F97316] animate-spin" />
              <p className="text-xs font-bold text-white/30">Memuat dokumen…</p>
            </div>
          )}

          <Document
            file={fileUrl}
            onLoadSuccess={onDocumentLoadSuccess}
            onLoadError={(err) => {
              console.error("PDF load error:", err);
              setIsLoading(false);
            }}
            loading={null}
            className="flex flex-col items-center gap-4"
          >
            {Array.from({ length: numPages }, (_, i) => {
              const page = i + 1;
              const isNear = Math.abs(page - currentPage) <= 2;
              // Placeholder height uses A4 ratio (1.414) so scroll estimation is accurate
              const placeholderHeight = pageWidth > 0 ? pageWidth * 1.414 : 800;
              return (
                <div
                  key={page}
                  id={`pdf-page-${page}`}
                  className="shadow-[0_4px_32px_rgba(0,0,0,0.4)] rounded-sm overflow-hidden"
                  style={
                    isNear && pageWidth > 0
                      ? undefined
                      : { minHeight: placeholderHeight, width: pageWidth || "100%", background: "#1a1a2e" }
                  }
                >
                  {isNear && pageWidth > 0 && (
                    <Page
                      pageNumber={page}
                      width={pageWidth}
                      renderTextLayer={true}
                      renderAnnotationLayer={true}
                      onRenderSuccess={() => {
                        if (i === 0) setIsLoading(false);
                      }}
                    />
                  )}
                </div>
              );
            })}
          </Document>
        </div>
      </div>

      {/* ── Bottom progress bar ──────────────────────────────────── */}
      {numPages > 0 && (
        <div className="shrink-0 px-4 py-2 bg-[#16213e] border-t border-white/5">
          <div className="h-1 w-full bg-white/10 rounded-full overflow-hidden">
            <div
              className="h-full bg-[#F97316] rounded-full transition-all duration-300"
              style={{ width: `${(currentPage / numPages) * 100}%` }}
            />
          </div>
          <p className="text-center text-[9px] font-bold text-white/20 mt-1">
            Halaman {currentPage} dari {numPages}
          </p>
        </div>
      )}
    </div>
  );
}
