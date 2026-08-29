import test from "node:test";
import assert from "node:assert/strict";
import {
  calculateCreditedWatchSeconds,
  mergeWatchedRanges,
  progressPercent,
  resolveVideoActivityStatus,
  resolveVideoProgressStatus,
  shouldCompleteVideo,
  watchedSecondsFromRanges,
} from "@/lib/video/monitoring";

test("watched ranges merge overlaps and do not double-count rewinds or loops", () => {
  const ranges = mergeWatchedRanges([[0, 20], [18, 30], [60, 75], [70, 90]], 100);
  assert.deepEqual(ranges, [[0, 30], [60, 90]]);
  assert.equal(watchedSecondsFromRanges(ranges), 60);
  assert.equal(progressPercent(0, watchedSecondsFromRanges(ranges), 100), 60);
});

test("video progress percent uses watched or last position and caps at 100", () => {
  assert.equal(progressPercent(30, 80, 100), 80);
  assert.equal(progressPercent(120, 20, 100), 100);
  assert.equal(progressPercent(30, 20, 0), 0);
});

test("video completion requires watched threshold, not just seek to end", () => {
  assert.equal(shouldCompleteVideo({
    eventType: "seek",
    positionSeconds: 100,
    watchedSeconds: 5,
    durationSeconds: 100,
  }), false);

  assert.equal(shouldCompleteVideo({
    eventType: "heartbeat",
    positionSeconds: 90,
    watchedSeconds: 90,
    durationSeconds: 100,
  }), true);
});

test("ended event still requires minimum watched time", () => {
  assert.equal(shouldCompleteVideo({
    eventType: "ended",
    positionSeconds: 100,
    watchedSeconds: 20,
    durationSeconds: 100,
  }), false);

  assert.equal(shouldCompleteVideo({
    eventType: "ended",
    positionSeconds: 100,
    watchedSeconds: 60,
    durationSeconds: 100,
  }), true);
});

test("crediting uses highest position so duplicate and delayed heartbeats do not inflate watched time", () => {
  const first = calculateCreditedWatchSeconds({
    eventType: "heartbeat",
    isVisible: true,
    positionSeconds: 30,
    durationSeconds: 120,
    previousHighestPositionSeconds: 0,
    previousWatchedSeconds: 0,
  });
  assert.equal(first.watchedSeconds, 30);
  assert.equal(first.highestPositionSeconds, 30);

  const duplicate = calculateCreditedWatchSeconds({
    eventType: "heartbeat",
    isVisible: true,
    positionSeconds: 30,
    durationSeconds: 120,
    previousHighestPositionSeconds: first.highestPositionSeconds,
    previousWatchedSeconds: first.watchedSeconds,
  });
  assert.equal(duplicate.watchedSeconds, 30);

  const delayed = calculateCreditedWatchSeconds({
    eventType: "heartbeat",
    isVisible: true,
    positionSeconds: 15,
    durationSeconds: 120,
    previousHighestPositionSeconds: first.highestPositionSeconds,
    previousWatchedSeconds: first.watchedSeconds,
  });
  assert.equal(delayed.watchedSeconds, 30);
  assert.equal(delayed.highestPositionSeconds, 30);
});

test("seek and hidden-page events update highest position without crediting watched seconds", () => {
  const seek = calculateCreditedWatchSeconds({
    eventType: "seek",
    isVisible: true,
    positionSeconds: 100,
    durationSeconds: 120,
    previousHighestPositionSeconds: 20,
    previousWatchedSeconds: 20,
  });
  assert.equal(seek.watchedSeconds, 20);
  assert.equal(seek.highestPositionSeconds, 100);

  const hidden = calculateCreditedWatchSeconds({
    eventType: "heartbeat",
    isVisible: false,
    positionSeconds: 110,
    durationSeconds: 120,
    previousHighestPositionSeconds: 100,
    previousWatchedSeconds: 20,
  });
  assert.equal(hidden.watchedSeconds, 20);
  assert.equal(hidden.highestPositionSeconds, 110);
});

test("short video completion follows the same watched threshold rules", () => {
  assert.equal(shouldCompleteVideo({
    eventType: "ended",
    positionSeconds: 5,
    watchedSeconds: 5,
    durationSeconds: 5,
  }), true);
  assert.equal(shouldCompleteVideo({
    eventType: "ended",
    positionSeconds: 10,
    watchedSeconds: 10,
    durationSeconds: 10,
  }), true);
  assert.equal(shouldCompleteVideo({
    eventType: "ended",
    positionSeconds: 20,
    watchedSeconds: 12,
    durationSeconds: 20,
  }), true);
  assert.equal(shouldCompleteVideo({
    eventType: "ended",
    positionSeconds: 30,
    watchedSeconds: 15,
    durationSeconds: 30,
  }), false);
});

test("activity status distinguishes not started, active, inactive, and completed", () => {
  const now = new Date("2026-07-13T00:00:00.000Z");
  assert.equal(resolveVideoActivityStatus({ now }), "Belum mulai");
  assert.equal(resolveVideoActivityStatus({ startedAt: now, lastActivityAt: now, now }), "Aktif");
  assert.equal(resolveVideoActivityStatus({
    startedAt: new Date("2026-07-01T00:00:00.000Z"),
    lastActivityAt: new Date("2026-07-01T00:00:00.000Z"),
    now,
  }), "Tidak aktif");
  assert.equal(resolveVideoActivityStatus({ completedAt: now, now }), "Selesai");
});

test("student progress status flags lagging and complete states", () => {
  const now = new Date("2026-07-13T00:00:00.000Z");
  assert.equal(resolveVideoProgressStatus({ progressPercent: 0, completedVideos: 0, totalVideos: 10, now }), "Belum mulai");
  assert.equal(resolveVideoProgressStatus({
    progressPercent: 20,
    completedVideos: 1,
    totalVideos: 10,
    lastActivityAt: new Date("2026-07-01T00:00:00.000Z"),
    now,
  }), "Tertinggal");
  assert.equal(resolveVideoProgressStatus({ progressPercent: 100, completedVideos: 10, totalVideos: 10, now }), "Selesai seluruh materi");
});
