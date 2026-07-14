import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { resolveMogiActivityStatus, resolveMogiPerformanceStatus } from "@/lib/mogi/monitoring";

const now = new Date("2026-07-13T00:00:00.000Z");

describe("MOGI monitoring status rules", () => {
  it("marks students without MOGI activity as not started and ungraded", () => {
    const input = {
      totalSessions: 0,
      inProgressSessions: 0,
      completedSessions: 0,
      abandonedSessions: 0,
      totalAnswered: 0,
      accuracy: 0,
      bestScore: 0,
      lastScore: 0,
      lastActivityAt: null,
      now,
    };

    assert.equal(resolveMogiActivityStatus(input), "Belum mulai");
    assert.equal(resolveMogiPerformanceStatus(input), "Belum dinilai");
  });

  it("prioritizes in-progress sessions for activity", () => {
    assert.equal(
      resolveMogiActivityStatus({
        totalSessions: 1,
        inProgressSessions: 1,
        completedSessions: 0,
        abandonedSessions: 0,
        totalAnswered: 20,
        accuracy: 65,
        bestScore: 65,
        lastScore: 65,
        lastActivityAt: "2026-07-01T00:00:00.000Z",
        now,
      }),
      "Sedang mengerjakan",
    );
  });

  it("marks low accuracy and repeated abandoned sessions as needing attention", () => {
    assert.equal(
      resolveMogiPerformanceStatus({
        totalSessions: 3,
        inProgressSessions: 0,
        completedSessions: 1,
        abandonedSessions: 2,
        totalAnswered: 80,
        accuracy: 58,
        bestScore: 64,
        lastScore: 52,
        lastActivityAt: "2026-07-12T00:00:00.000Z",
        now,
      }),
      "Perlu perhatian",
    );
  });

  it("marks consistently strong completed attempts as ready", () => {
    assert.equal(
      resolveMogiPerformanceStatus({
        totalSessions: 3,
        inProgressSessions: 0,
        completedSessions: 3,
        abandonedSessions: 0,
        totalAnswered: 375,
        accuracy: 78,
        bestScore: 82,
        lastScore: 79,
        lastActivityAt: "2026-07-12T00:00:00.000Z",
        now,
      }),
      "Siap ujian",
    );
  });
});
