export type KokushiDocumentStatus = "not_started" | "in_progress" | "completed";
export type KokushiSubjectStatus = "not_started" | "in_progress" | "completed";

export function resolveDocumentStatus(input: {
  started?: boolean;
  progressPercent?: number | null;
  completedAt?: Date | string | null;
}): KokushiDocumentStatus {
  if (input.completedAt) return "completed";
  if (input.started || (input.progressPercent ?? 0) > 0) return "in_progress";
  return "not_started";
}

export function resolveSubjectStatus(input: {
  totalDocuments: number;
  startedDocuments: number;
  completedDocuments: number;
}): KokushiSubjectStatus {
  if (input.totalDocuments > 0 && input.completedDocuments >= input.totalDocuments) return "completed";
  if (input.startedDocuments > 0) return "in_progress";
  return "not_started";
}

export function resolveDocumentCta(status: KokushiDocumentStatus) {
  if (status === "completed") return "Baca Ulang";
  if (status === "in_progress") return "Lanjutkan";
  return "Mulai Membaca";
}

export function resolveSubjectCta(status: KokushiSubjectStatus) {
  if (status === "completed") return "Lihat Kembali";
  if (status === "in_progress") return "Lanjutkan";
  return "Mulai Belajar";
}

export function resolveDocumentStatusLabel(status: KokushiDocumentStatus) {
  if (status === "completed") return "Selesai";
  if (status === "in_progress") return "Sedang Dibaca";
  return "Belum Dimulai";
}

export function resolveSubjectStatusLabel(status: KokushiSubjectStatus) {
  if (status === "completed") return "Selesai";
  if (status === "in_progress") return "Sedang Dipelajari";
  return "Belum Dimulai";
}

export function resolveProgressLabel(input: {
  status: KokushiDocumentStatus;
  progressPercent: number;
  lastPage: number;
  totalPages: number;
}) {
  if (input.status === "completed") return "Materi selesai";
  if (input.status === "not_started") return "Belum pernah dibuka";
  if (input.totalPages > 0) {
    return `Halaman ${Math.max(1, input.lastPage)} dari ${input.totalPages}`;
  }
  return `${Math.max(0, input.progressPercent)}% terbaca`;
}
