export const THEORY_MASTERY_THRESHOLD = 75;
export const THEORY_COMPLETION_THRESHOLD = 80;

export type TheoryLessonStatus =
  | "belum_mulai"
  | "sedang_dipelajari"
  | "selesai_materi"
  | "perlu_mengulang"
  | "dikuasai";

export type TheoryActivityStatus = "Belum mulai" | "Aktif" | "Tidak aktif" | "Selesai";
export type TheoryStudentProgressStatus =
  | "Baru mulai"
  | "Sedang berkembang"
  | "Perlu perhatian"
  | "Progres baik"
  | "Menguasai level";

export function makeTheoryLessonId(level: string, materialType: string, unit: number) {
  return `${level}:${materialType}:${unit}`;
}

export function resolveTheoryLessonStatus(input: {
  itemsViewed: number;
  totalItems: number;
  bestQuizScore?: number | null;
  hasCompletedQuiz?: boolean;
  masteryThreshold?: number;
  completionThreshold?: number;
}): TheoryLessonStatus {
  if (input.itemsViewed <= 0 || input.totalItems <= 0) return "belum_mulai";

  const completionThreshold = input.completionThreshold ?? THEORY_COMPLETION_THRESHOLD;
  const progressPercent = Math.round((input.itemsViewed / input.totalItems) * 100);
  if (progressPercent < completionThreshold) return "sedang_dipelajari";

  if (!input.hasCompletedQuiz) return "selesai_materi";

  const masteryThreshold = input.masteryThreshold ?? THEORY_MASTERY_THRESHOLD;
  return (input.bestQuizScore ?? 0) >= masteryThreshold ? "dikuasai" : "perlu_mengulang";
}

export function resolveTheoryActivityStatus(input: {
  startedLessons: number;
  completedLessons: number;
  totalLessons: number;
  lastActivityAt: Date | string | null;
}): TheoryActivityStatus {
  if (input.startedLessons <= 0) return "Belum mulai";
  if (input.totalLessons > 0 && input.completedLessons >= input.totalLessons) return "Selesai";
  if (!input.lastActivityAt) return "Tidak aktif";

  const last = new Date(input.lastActivityAt).getTime();
  const sevenDaysAgo = Date.now() - 7 * 86_400_000;
  return last >= sevenDaysAgo ? "Aktif" : "Tidak aktif";
}

export function resolveTheoryStudentProgressStatus(input: {
  overallProgress: number;
  masteryRate: number;
  averageQuizScore: number;
  failedAttempts: number;
  lastActivityAt: Date | string | null;
}): TheoryStudentProgressStatus {
  if (input.overallProgress <= 0) return "Baru mulai";
  const inactive = input.lastActivityAt ? new Date(input.lastActivityAt).getTime() < Date.now() - 7 * 86_400_000 : true;

  if (input.masteryRate >= 80 && input.averageQuizScore >= THEORY_MASTERY_THRESHOLD) return "Menguasai level";
  if (inactive || input.overallProgress < 30 || input.averageQuizScore < 60 || input.failedAttempts >= 3) {
    return "Perlu perhatian";
  }
  if (input.overallProgress >= 60 && input.averageQuizScore >= 70) return "Progres baik";
  return "Sedang berkembang";
}

export function theoryStatusLabel(status: string) {
  const labels: Record<string, string> = {
    belum_mulai: "Belum mulai",
    sedang_dipelajari: "Sedang dipelajari",
    selesai_materi: "Selesai materi",
    perlu_mengulang: "Perlu mengulang",
    dikuasai: "Dikuasai",
  };
  return labels[status] ?? status;
}

export function normalizeTheoryTypeLabel(type: string) {
  if (type === "kanji") return "Kanji";
  if (type === "javi") return "Kosakata";
  if (type === "grammar") return "Tata Bahasa";
  return type;
}
