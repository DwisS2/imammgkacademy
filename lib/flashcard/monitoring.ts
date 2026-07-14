export type FlashcardActivityStatus = "Belum mulai" | "Aktif" | "Tidak aktif" | "Selesai";
export type FlashcardStudentProgressStatus =
  | "Baru mulai"
  | "Sedang berkembang"
  | "Perlu perhatian"
  | "Progres baik"
  | "Menguasai materi";

export function resolveFlashcardActivityStatus(input: {
  totalProgress: number;
  masteredCards: number;
  totalCards: number;
  lastReviewedAt: Date | string | null;
}): FlashcardActivityStatus {
  if (input.totalProgress <= 0) return "Belum mulai";
  if (input.totalCards > 0 && input.masteredCards >= input.totalCards) return "Selesai";
  if (!input.lastReviewedAt) return "Tidak aktif";

  const last = new Date(input.lastReviewedAt).getTime();
  const sevenDaysAgo = Date.now() - 7 * 86_400_000;
  return last >= sevenDaysAgo ? "Aktif" : "Tidak aktif";
}

export function resolveFlashcardStudentProgressStatus(input: {
  masteryPercent: number;
  correctRate: number;
  learningCards: number;
  incorrectCount: number;
  reviewCount: number;
  lastReviewedAt: Date | string | null;
}): FlashcardStudentProgressStatus {
  if (input.reviewCount <= 0) return "Baru mulai";
  const inactive = input.lastReviewedAt ? new Date(input.lastReviewedAt).getTime() < Date.now() - 7 * 86_400_000 : true;
  const incorrectRate = input.reviewCount > 0 ? Math.round((input.incorrectCount / input.reviewCount) * 100) : 0;

  if (input.masteryPercent >= 85 && input.correctRate >= 80) return "Menguasai materi";
  if (inactive || input.masteryPercent < 30 || incorrectRate >= 40) return "Perlu perhatian";
  if (input.masteryPercent >= 60 && input.correctRate >= 70) return "Progres baik";
  if (input.learningCards > 0) return "Sedang berkembang";
  return "Baru mulai";
}
