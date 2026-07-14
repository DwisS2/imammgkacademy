import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { applyFlashcardReview, resolveFlashcardProgressStatus } from "@/lib/flashcard/mastery";
import { resolveFlashcardActivityStatus, resolveFlashcardStudentProgressStatus } from "@/lib/flashcard/monitoring";

test("one correct review does not mark a flashcard as mastered", () => {
  const next = applyFlashcardReview(null, "correct");

  assert.equal(next.reviewCount, 1);
  assert.equal(next.correctCount, 1);
  assert.equal(next.status, "masih_dipelajari");
});

test("mastery requires enough reviews, accuracy, and a positive last result", () => {
  const first = applyFlashcardReview(null, "correct");
  const second = applyFlashcardReview(first, "learning");
  const third = applyFlashcardReview(second, "correct");

  assert.equal(third.reviewCount, 3);
  assert.equal(third.correctCount, 2);
  assert.equal(third.incorrectCount, 1);
  assert.equal(third.status, "masih_dipelajari");

  const stable = applyFlashcardReview(third, "correct");
  assert.equal(stable.status, "dikuasai");
});

test("manual mastered still needs minimum evidence", () => {
  assert.equal(resolveFlashcardProgressStatus({
    reviewCount: 1,
    correctCount: 1,
    incorrectCount: 0,
    consecutiveCorrect: 1,
    lastResult: "mastered",
  }), "masih_dipelajari");

  assert.equal(resolveFlashcardProgressStatus({
    reviewCount: 2,
    correctCount: 2,
    incorrectCount: 0,
    consecutiveCorrect: 2,
    lastResult: "mastered",
  }), "dikuasai");
});

test("flashcard activity status separates not started, active, inactive, and completed", () => {
  assert.equal(resolveFlashcardActivityStatus({ totalProgress: 0, masteredCards: 0, totalCards: 10, lastReviewedAt: null }), "Belum mulai");
  assert.equal(resolveFlashcardActivityStatus({ totalProgress: 3, masteredCards: 1, totalCards: 10, lastReviewedAt: new Date() }), "Aktif");
  assert.equal(resolveFlashcardActivityStatus({ totalProgress: 3, masteredCards: 1, totalCards: 10, lastReviewedAt: new Date(Date.now() - 9 * 86_400_000) }), "Tidak aktif");
  assert.equal(resolveFlashcardActivityStatus({ totalProgress: 10, masteredCards: 10, totalCards: 10, lastReviewedAt: new Date() }), "Selesai");
});

test("flashcard student progress status flags attention and mastery", () => {
  assert.equal(resolveFlashcardStudentProgressStatus({
    masteryPercent: 20,
    correctRate: 50,
    learningCards: 8,
    incorrectCount: 4,
    reviewCount: 8,
    lastReviewedAt: new Date(),
  }), "Perlu perhatian");

  assert.equal(resolveFlashcardStudentProgressStatus({
    masteryPercent: 90,
    correctRate: 85,
    learningCards: 0,
    incorrectCount: 2,
    reviewCount: 20,
    lastReviewedAt: new Date(),
  }), "Menguasai materi");
});

test("admin save preserves flashcard identity and archives used removals", () => {
  const routerSource = readFileSync(join(process.cwd(), "lib/trpc/routers/flashcard.ts"), "utf8");

  assert.match(routerSource, /cardInputSchema = z\.object\(\{\s+id: z\.string\(\)\.uuid\(\)\.optional\(\)/);
  assert.match(routerSource, /isArchived: true/);
  assert.match(routerSource, /flashcardCardProgress\.cardId/);
  assert.doesNotMatch(routerSource, /\.delete\(flashcardCards\)\.where\(eq\(flashcardCards\.setId, id\)\)/);
});
