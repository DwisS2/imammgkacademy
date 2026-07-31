import type { MockExamAttemptStatus, MockExamMode } from "@/db/schema/jlpt_mock_exams";

export const JLPT_ACCESS_MENU = "practice-test";
export const JLPT_ACTIVE_DAYS_DEFAULT = 30;
export const JLPT_STALE_PRACTICE_DAYS = 30;

export type AdminJlptAttemptStatus = MockExamAttemptStatus | "expired";
export type AdminJlptActivityFilter = "all" | "active" | "inactive" | "not_started" | "needs_attention";

type AttemptStatusInput = {
  status: MockExamAttemptStatus;
  mode: MockExamMode;
  lastActivityAt: Date | string;
  now?: Date;
};

export function isExpiredJlptAttempt(input: AttemptStatusInput) {
  if (input.status !== "active" || input.mode !== "practice") return false;
  const now = input.now ?? new Date();
  const lastActivity = typeof input.lastActivityAt === "string"
    ? new Date(input.lastActivityAt)
    : input.lastActivityAt;
  return now.getTime() - lastActivity.getTime() >= JLPT_STALE_PRACTICE_DAYS * 86_400_000;
}

export function resolveAdminJlptAttemptStatus(input: AttemptStatusInput): AdminJlptAttemptStatus {
  return isExpiredJlptAttempt(input) ? "expired" : input.status;
}

export function attemptStatusLabel(status: AdminJlptAttemptStatus) {
  if (status === "completed") return "Selesai";
  if (status === "active") return "Sedang dikerjakan";
  if (status === "expired") return "Kedaluwarsa";
  return "Ditinggalkan";
}

export function attemptModeLabel(mode: MockExamMode) {
  return mode === "exam" ? "Simulasi ujian" : "Latihan";
}

export function durationBetween(
  startedAt: Date | string,
  completedAt: Date | string | null,
  lastActivityAt: Date | string,
) {
  const start = new Date(startedAt).getTime();
  const end = new Date(completedAt ?? lastActivityAt).getTime();
  return Math.max(0, Math.floor((end - start) / 1000));
}

export function scoreOrNull(status: AdminJlptAttemptStatus, scorePercent: number) {
  return status === "completed" ? scorePercent : null;
}

export function answerCounts(input: { totalQuestions: number; answered: number; correct: number }) {
  const answered = Math.min(Math.max(0, input.answered), Math.max(0, input.totalQuestions));
  const correct = Math.min(Math.max(0, input.correct), answered);
  return {
    answered,
    correct,
    wrong: answered - correct,
    blank: Math.max(0, input.totalQuestions - answered),
  };
}

export function jlptAccessStatus(input: {
  allowedMenus: string[];
  accessExpirationDate: Date | string | null;
  now?: Date;
}) {
  if (!input.allowedMenus.includes(JLPT_ACCESS_MENU)) return "Tidak memiliki akses" as const;
  if (input.accessExpirationDate && new Date(input.accessExpirationDate) < (input.now ?? new Date())) {
    return "Akses kedaluwarsa" as const;
  }
  return "Aktif" as const;
}

export function sectionLabel(sectionCode: string, sectionName?: string | null) {
  if (sectionName?.trim()) return sectionName;
  if (sectionCode === "vocabulary") return "Pengetahuan Bahasa";
  if (sectionCode === "grammar_reading" || sectionCode === "language_reading") return "Membaca";
  if (sectionCode === "listening") return "Menyimak";
  return sectionCode;
}

