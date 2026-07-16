import { clampVideoSeconds } from "./monitoring";

export type StudentVideoProgressSnapshot = {
  isCompleted?: boolean | null;
  progressPercent?: number | null;
  lastPositionSeconds?: number | null;
  watchedSeconds?: number | null;
};

export type StudentVideoCtaState = {
  label: "Mulai Belajar" | "Lanjutkan" | "Tonton Ulang";
  status: "Belum Dimulai" | "Sedang Dipelajari" | "Selesai";
  progressPercent: number;
};

export function resolveStudentVideoCtaState(progress?: StudentVideoProgressSnapshot | null): StudentVideoCtaState {
  if (progress?.isCompleted) {
    return { label: "Tonton Ulang", status: "Selesai", progressPercent: 100 };
  }

  const percent = Math.max(0, Math.min(100, Math.round(progress?.progressPercent ?? 0)));
  const hasStarted = Boolean(
    progress &&
    ((progress.lastPositionSeconds ?? 0) > 0 ||
      (progress.watchedSeconds ?? 0) > 0 ||
      percent > 0)
  );

  if (hasStarted) {
    return { label: "Lanjutkan", status: "Sedang Dipelajari", progressPercent: percent };
  }

  return { label: "Mulai Belajar", status: "Belum Dimulai", progressPercent: 0 };
}

export function formatContinuePosition(totalSeconds: number) {
  const seconds = clampVideoSeconds(totalSeconds);
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = seconds % 60;
  if (h > 0) return `${h}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  return `${m}:${String(s).padStart(2, "0")}`;
}

export function hasUnreadStudentReply(input: {
  adminRepliedAt?: Date | string | null;
  replyUpdatedAt?: Date | string | null;
  studentReplyReadAt?: Date | string | null;
}) {
  const replyAt = input.replyUpdatedAt ?? input.adminRepliedAt;
  if (!replyAt) return false;
  if (!input.studentReplyReadAt) return true;
  return new Date(replyAt).getTime() > new Date(input.studentReplyReadAt).getTime();
}
