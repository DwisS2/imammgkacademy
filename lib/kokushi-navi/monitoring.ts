export const PDF_PROGRESS_CONFIG = {
  completionViewedPercent: 85,
  inactivityDays: 7,
  heartbeatSeconds: 25,
  idleTimeoutSeconds: 90,
  maxCreditedHeartbeatSeconds: 35,
  shortDocumentMinimumSeconds: 10,
  minActiveSecondsBase: 30,
  minActiveSecondsPerPage: 6,
  longDocumentMinimumSeconds: 120,
  maxReasonablePages: 2000,
  maxReasonableActiveSeconds: 8 * 60 * 60,
} as const;

export type PdfProgressStatus = "not_started" | "in_progress" | "completed" | "inactive";
export type PdfTrackingEvent = "open" | "page_view" | "heartbeat" | "complete";
export type PdfActivityStatus = "Belum mulai" | "Aktif" | "Tidak aktif" | "Selesai";
export type PdfStudentProgressStatus =
  | "Belum mulai"
  | "Baru mulai"
  | "Sedang berkembang"
  | "Tertinggal"
  | "Progres baik"
  | "Selesai seluruh materi";

export function clampPage(page: number, totalPages: number) {
  if (!Number.isFinite(page)) return 1;
  const max = Math.max(1, Math.min(totalPages, PDF_PROGRESS_CONFIG.maxReasonablePages));
  return Math.max(1, Math.min(Math.floor(page), max));
}

export function clampTotalPages(totalPages: number | null | undefined) {
  if (!totalPages || !Number.isFinite(totalPages) || totalPages < 1) return 0;
  return Math.min(Math.floor(totalPages), PDF_PROGRESS_CONFIG.maxReasonablePages);
}

export function clampActiveSeconds(value: number) {
  if (!Number.isFinite(value) || value < 0) return 0;
  return Math.min(Math.floor(value), PDF_PROGRESS_CONFIG.maxCreditedHeartbeatSeconds);
}

export function calculateServerCreditedSeconds(input: {
  now: Date;
  lastCreditedAt?: Date | string | null;
  isVisible: boolean;
  isIdle: boolean;
  isDuplicateEvent?: boolean;
}) {
  if (!input.isVisible || input.isIdle || input.isDuplicateEvent) {
    return { creditedSeconds: 0, nextLastCreditedAt: input.now };
  }

  if (!input.lastCreditedAt) {
    return { creditedSeconds: 0, nextLastCreditedAt: input.now };
  }

  const lastCreditedAt = new Date(input.lastCreditedAt);
  const deltaSeconds = Math.floor((input.now.getTime() - lastCreditedAt.getTime()) / 1000);
  if (!Number.isFinite(deltaSeconds) || deltaSeconds <= 0) {
    return { creditedSeconds: 0, nextLastCreditedAt: input.now };
  }

  return {
    creditedSeconds: Math.min(deltaSeconds, PDF_PROGRESS_CONFIG.maxCreditedHeartbeatSeconds),
    nextLastCreditedAt: input.now,
  };
}

export function pdfProgressPercent(viewedPagesCount: number, totalPages: number) {
  if (totalPages <= 0) return 0;
  return Math.min(100, Math.max(0, Math.round((viewedPagesCount / totalPages) * 100)));
}

export function getMinimumReadingSeconds(totalPages: number) {
  if (totalPages <= 0) return PDF_PROGRESS_CONFIG.minActiveSecondsBase;
  if (totalPages <= 2) return PDF_PROGRESS_CONFIG.shortDocumentMinimumSeconds;
  if (totalPages <= 5) return PDF_PROGRESS_CONFIG.minActiveSecondsBase;
  if (totalPages >= 100) {
    return Math.min(
      PDF_PROGRESS_CONFIG.maxReasonableActiveSeconds,
      Math.max(PDF_PROGRESS_CONFIG.longDocumentMinimumSeconds, totalPages * PDF_PROGRESS_CONFIG.minActiveSecondsPerPage),
    );
  }
  return Math.max(
    PDF_PROGRESS_CONFIG.minActiveSecondsBase,
    Math.min(20 * 60, totalPages * PDF_PROGRESS_CONFIG.minActiveSecondsPerPage),
  );
}

export const minimumActiveSecondsForPdf = getMinimumReadingSeconds;

export function shouldCompletePdf(input: {
  viewedPagesCount: number;
  totalPages: number;
  reachedEnd: boolean;
  activeReadingSeconds: number;
}) {
  if (input.totalPages <= 0) return false;
  const viewedPercent = pdfProgressPercent(input.viewedPagesCount, input.totalPages);
  return (
    viewedPercent >= PDF_PROGRESS_CONFIG.completionViewedPercent &&
    input.reachedEnd &&
    input.activeReadingSeconds >= minimumActiveSecondsForPdf(input.totalPages)
  );
}

export function resolvePdfActivityStatus(input: {
  firstOpenedAt?: Date | string | null;
  lastActivityAt?: Date | string | null;
  completedAt?: Date | string | null;
  now?: Date;
}) {
  if (input.completedAt) return "Selesai" satisfies PdfActivityStatus;
  if (!input.firstOpenedAt && !input.lastActivityAt) return "Belum mulai" satisfies PdfActivityStatus;

  const now = input.now ?? new Date();
  const lastActivity = input.lastActivityAt ? new Date(input.lastActivityAt) : null;
  if (lastActivity && now.getTime() - lastActivity.getTime() > PDF_PROGRESS_CONFIG.inactivityDays * 86_400_000) {
    return "Tidak aktif" satisfies PdfActivityStatus;
  }
  return "Aktif" satisfies PdfActivityStatus;
}

export function resolvePdfProgressStatus(input: {
  progressPercent: number;
  completedDocuments: number;
  totalDocuments: number;
  lastActivityAt?: Date | string | null;
  now?: Date;
}) {
  if (input.totalDocuments > 0 && input.completedDocuments >= input.totalDocuments) {
    return "Selesai seluruh materi" satisfies PdfStudentProgressStatus;
  }
  if (input.progressPercent <= 0) return "Belum mulai" satisfies PdfStudentProgressStatus;

  const activity = resolvePdfActivityStatus({
    firstOpenedAt: input.progressPercent > 0 ? input.now ?? new Date() : null,
    lastActivityAt: input.lastActivityAt,
    now: input.now,
  });
  if (activity === "Tidak aktif" && input.progressPercent < 30) return "Tertinggal" satisfies PdfStudentProgressStatus;
  if (input.progressPercent < 30) return "Baru mulai" satisfies PdfStudentProgressStatus;
  if (input.progressPercent >= 60 && activity === "Aktif") return "Progres baik" satisfies PdfStudentProgressStatus;
  return "Sedang berkembang" satisfies PdfStudentProgressStatus;
}
