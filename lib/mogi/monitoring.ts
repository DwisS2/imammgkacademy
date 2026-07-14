export type MogiActivityStatus = "Belum mulai" | "Sedang mengerjakan" | "Aktif" | "Tidak aktif" | "Selesai";
export type MogiPerformanceStatus = "Belum dinilai" | "Perlu perhatian" | "Berkembang" | "Progres baik" | "Siap ujian";

export type MogiStatusInput = {
  totalSessions: number;
  inProgressSessions: number;
  completedSessions: number;
  abandonedSessions: number;
  totalAnswered: number;
  accuracy: number;
  bestScore: number;
  lastScore: number;
  lastActivityAt: Date | string | null;
  now?: Date;
};

export const mogiStatusRules = {
  activeDays: 7,
  attentionAccuracy: 60,
  attentionAbandonedSessions: 2,
  attentionInactiveDays: 14,
  decliningScoreMargin: 10,
  goodAccuracy: 70,
  readyAccuracy: 75,
  readyCompletedSessions: 3,
};

export function daysSinceMogiActivity(lastActivityAt: Date | string | null, now = new Date()) {
  if (!lastActivityAt) return null;
  const date = typeof lastActivityAt === "string" ? new Date(lastActivityAt) : lastActivityAt;
  return Math.floor((now.getTime() - date.getTime()) / 86_400_000);
}

export function resolveMogiActivityStatus(input: MogiStatusInput): MogiActivityStatus {
  const inactiveDays = daysSinceMogiActivity(input.lastActivityAt, input.now);
  if (input.totalSessions === 0 && input.totalAnswered === 0) return "Belum mulai";
  if (input.inProgressSessions > 0) return "Sedang mengerjakan";
  if (inactiveDays !== null && inactiveDays <= mogiStatusRules.activeDays) return "Aktif";
  if (input.completedSessions > 0) return "Selesai";
  return "Tidak aktif";
}

export function resolveMogiPerformanceStatus(input: MogiStatusInput): MogiPerformanceStatus {
  if (input.totalAnswered === 0) return "Belum dinilai";

  const inactiveDays = daysSinceMogiActivity(input.lastActivityAt, input.now);
  const scoreDeclined =
    input.bestScore > 0 && input.lastScore > 0 && input.bestScore - input.lastScore >= mogiStatusRules.decliningScoreMargin;

  if (
    input.accuracy < mogiStatusRules.attentionAccuracy ||
    input.abandonedSessions >= mogiStatusRules.attentionAbandonedSessions ||
    scoreDeclined ||
    (inactiveDays !== null && inactiveDays > mogiStatusRules.attentionInactiveDays)
  ) {
    return "Perlu perhatian";
  }

  if (input.completedSessions >= mogiStatusRules.readyCompletedSessions && input.accuracy >= mogiStatusRules.readyAccuracy) {
    return "Siap ujian";
  }

  if (input.completedSessions > 0 && input.accuracy >= mogiStatusRules.goodAccuracy) return "Progres baik";
  return "Berkembang";
}

export function formatMogiDuration(seconds: number) {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  return `${hours}j ${minutes}m`;
}
