export const VIDEO_PROGRESS_CONFIG = {
  completionPercent: 90,
  endedMinimumWatchedPercent: 60,
  inactivityDays: 7,
  heartbeatSeconds: 15,
  youtubeApiTimeoutMs: 8000,
  maxCreditedHeartbeatSeconds: 45,
  maxReasonableDurationSeconds: 24 * 60 * 60,
} as const;

export type VideoProgressStatus = "not_started" | "in_progress" | "completed" | "inactive";
export type VideoActivityStatus = "Belum mulai" | "Aktif" | "Tidak aktif" | "Selesai";
export type VideoStudentProgressStatus =
  | "Belum mulai"
  | "Baru mulai"
  | "Sedang berkembang"
  | "Tertinggal"
  | "Progres baik"
  | "Selesai seluruh materi";

export type VideoTrackingEvent = "start" | "play" | "pause" | "heartbeat" | "seek" | "ended";
export type WatchedRange = [number, number];

export function mergeWatchedRanges(ranges: WatchedRange[], durationSeconds = 0) {
  const max = durationSeconds > 0 ? durationSeconds : VIDEO_PROGRESS_CONFIG.maxReasonableDurationSeconds;
  const normalized = ranges
    .map(([start, end]) => [Math.max(0, Math.min(start, max)), Math.max(0, Math.min(end, max))] as WatchedRange)
    .filter(([start, end]) => end > start)
    .sort((a, b) => a[0] - b[0]);
  const merged: WatchedRange[] = [];
  for (const range of normalized) {
    const previous = merged[merged.length - 1];
    if (previous && range[0] <= previous[1] + 1) previous[1] = Math.max(previous[1], range[1]);
    else merged.push([...range]);
  }
  return merged;
}

export function watchedSecondsFromRanges(ranges: WatchedRange[]) {
  return Math.floor(ranges.reduce((total, [start, end]) => total + Math.max(0, end - start), 0));
}

export function clampVideoSeconds(value: number, max = VIDEO_PROGRESS_CONFIG.maxReasonableDurationSeconds) {
  if (!Number.isFinite(value) || value < 0) return 0;
  return Math.min(Math.floor(value), max);
}

export function progressPercent(positionSeconds: number, watchedSeconds: number, durationSeconds: number) {
  if (durationSeconds <= 0) return 0;
  const bestProgress = Math.max(positionSeconds, watchedSeconds);
  return Math.min(100, Math.max(0, Math.round((bestProgress / durationSeconds) * 100)));
}

export function formatVideoTimestamp(totalSeconds: number) {
  const seconds = clampVideoSeconds(totalSeconds);
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const remainingSeconds = seconds % 60;

  if (hours > 0) {
    return `${hours}:${String(minutes).padStart(2, "0")}:${String(remainingSeconds).padStart(2, "0")}`;
  }

  return `${minutes}:${String(remainingSeconds).padStart(2, "0")}`;
}

export function formatVideoDuration(totalSeconds: number | null | undefined) {
  if (totalSeconds === null || totalSeconds === undefined) return "Durasi belum tersedia";
  const seconds = clampVideoSeconds(totalSeconds);
  if (seconds <= 0) return "Durasi belum tersedia";

  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const remainingSeconds = seconds % 60;

  if (hours > 0) {
    return `${hours}j ${String(minutes).padStart(2, "0")}m`;
  }
  if (minutes > 0) {
    return `${minutes}m ${String(remainingSeconds).padStart(2, "0")}d`;
  }
  return `${remainingSeconds}d`;
}

export function watchedPercent(watchedSeconds: number, durationSeconds: number) {
  if (durationSeconds <= 0) return 0;
  return Math.min(100, Math.max(0, Math.round((watchedSeconds / durationSeconds) * 100)));
}

export function calculateCreditedWatchSeconds(input: {
  eventType: VideoTrackingEvent;
  isVisible: boolean;
  positionSeconds: number;
  durationSeconds: number;
  previousHighestPositionSeconds: number;
  previousWatchedSeconds: number;
}) {
  const boundedPosition = input.durationSeconds > 0
    ? Math.min(input.positionSeconds, input.durationSeconds)
    : input.positionSeconds;
  const highestPositionSeconds = Math.max(input.previousHighestPositionSeconds, boundedPosition);

  if (!input.isVisible || input.eventType === "seek") {
    return {
      creditedSeconds: 0,
      watchedSeconds: input.previousWatchedSeconds,
      highestPositionSeconds,
    };
  }

  const forwardDelta = Math.max(0, boundedPosition - input.previousHighestPositionSeconds);
  const creditedSeconds = Math.min(forwardDelta, VIDEO_PROGRESS_CONFIG.maxCreditedHeartbeatSeconds);
  const watchedLimit = input.durationSeconds > 0
    ? input.durationSeconds
    : VIDEO_PROGRESS_CONFIG.maxReasonableDurationSeconds;

  return {
    creditedSeconds,
    watchedSeconds: Math.min(watchedLimit, input.previousWatchedSeconds + creditedSeconds),
    highestPositionSeconds,
  };
}

export function shouldCompleteVideo(input: {
  eventType: VideoTrackingEvent;
  positionSeconds: number;
  watchedSeconds: number;
  durationSeconds: number;
  watchedRanges?: WatchedRange[];
}) {
  if (input.durationSeconds <= 0) return false;

  const watchedPct = watchedPercent(input.watchedSeconds, input.durationSeconds);
  const positionPct = Math.round((input.positionSeconds / input.durationSeconds) * 100);

  if (watchedPct >= VIDEO_PROGRESS_CONFIG.completionPercent) return true;
  return (
    input.eventType === "ended" &&
    positionPct >= VIDEO_PROGRESS_CONFIG.completionPercent &&
    watchedPct >= VIDEO_PROGRESS_CONFIG.endedMinimumWatchedPercent
  );
}

export function resolveVideoActivityStatus(input: {
  startedAt?: Date | string | null;
  lastActivityAt?: Date | string | null;
  completedAt?: Date | string | null;
  now?: Date;
}) {
  if (input.completedAt) return "Selesai" satisfies VideoActivityStatus;
  if (!input.startedAt && !input.lastActivityAt) return "Belum mulai" satisfies VideoActivityStatus;

  const now = input.now ?? new Date();
  const lastActivity = input.lastActivityAt ? new Date(input.lastActivityAt) : null;
  const inactiveAfterMs = VIDEO_PROGRESS_CONFIG.inactivityDays * 86_400_000;

  if (lastActivity && now.getTime() - lastActivity.getTime() > inactiveAfterMs) {
    return "Tidak aktif" satisfies VideoActivityStatus;
  }

  return "Aktif" satisfies VideoActivityStatus;
}

export function resolveVideoProgressStatus(input: {
  progressPercent: number;
  completedVideos: number;
  totalVideos: number;
  lastActivityAt?: Date | string | null;
  now?: Date;
}) {
  if (input.totalVideos > 0 && input.completedVideos >= input.totalVideos) {
    return "Selesai seluruh materi" satisfies VideoStudentProgressStatus;
  }
  if (input.progressPercent <= 0) return "Belum mulai" satisfies VideoStudentProgressStatus;

  const activity = resolveVideoActivityStatus({
    startedAt: input.progressPercent > 0 ? input.now ?? new Date() : null,
    lastActivityAt: input.lastActivityAt,
    now: input.now,
  });

  if (activity === "Tidak aktif" && input.progressPercent < 30) {
    return "Tertinggal" satisfies VideoStudentProgressStatus;
  }
  if (input.progressPercent < 30) return "Baru mulai" satisfies VideoStudentProgressStatus;
  if (input.progressPercent >= 60 && activity === "Aktif") return "Progres baik" satisfies VideoStudentProgressStatus;
  return "Sedang berkembang" satisfies VideoStudentProgressStatus;
}
