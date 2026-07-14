import test from "node:test";
import assert from "node:assert/strict";
import {
  resolveTheoryActivityStatus,
  resolveTheoryLessonStatus,
  resolveTheoryStudentProgressStatus,
} from "@/lib/jlpt/theory-monitoring";

test("theory lesson status does not mark mastery from views only", () => {
  assert.equal(resolveTheoryLessonStatus({ itemsViewed: 0, totalItems: 10 }), "belum_mulai");
  assert.equal(resolveTheoryLessonStatus({ itemsViewed: 3, totalItems: 10 }), "sedang_dipelajari");
  assert.equal(resolveTheoryLessonStatus({ itemsViewed: 8, totalItems: 10 }), "selesai_materi");
});

test("theory mastery requires completed quiz score above threshold", () => {
  assert.equal(
    resolveTheoryLessonStatus({ itemsViewed: 10, totalItems: 10, hasCompletedQuiz: true, bestQuizScore: 60 }),
    "perlu_mengulang",
  );
  assert.equal(
    resolveTheoryLessonStatus({ itemsViewed: 10, totalItems: 10, hasCompletedQuiz: true, bestQuizScore: 75 }),
    "dikuasai",
  );
});

test("theory activity separates not started, active, inactive, and done", () => {
  assert.equal(resolveTheoryActivityStatus({ startedLessons: 0, completedLessons: 0, totalLessons: 5, lastActivityAt: null }), "Belum mulai");
  assert.equal(resolveTheoryActivityStatus({ startedLessons: 1, completedLessons: 0, totalLessons: 5, lastActivityAt: new Date() }), "Aktif");
  assert.equal(resolveTheoryActivityStatus({ startedLessons: 1, completedLessons: 0, totalLessons: 5, lastActivityAt: new Date(Date.now() - 9 * 86_400_000) }), "Tidak aktif");
  assert.equal(resolveTheoryActivityStatus({ startedLessons: 5, completedLessons: 5, totalLessons: 5, lastActivityAt: new Date() }), "Selesai");
});

test("theory student progress flags attention and mastery", () => {
  assert.equal(resolveTheoryStudentProgressStatus({
    overallProgress: 20,
    masteryRate: 0,
    averageQuizScore: 50,
    failedAttempts: 2,
    lastActivityAt: new Date(),
  }), "Perlu perhatian");

  assert.equal(resolveTheoryStudentProgressStatus({
    overallProgress: 90,
    masteryRate: 85,
    averageQuizScore: 82,
    failedAttempts: 0,
    lastActivityAt: new Date(),
  }), "Menguasai level");
});
