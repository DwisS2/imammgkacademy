export type FlashcardReviewResult = "incorrect" | "learning" | "correct" | "mastered";
export type FlashcardProgressStatus = "masih_dipelajari" | "dikuasai";

export const flashcardMasteryRule = {
  minReviews: 3,
  minCorrect: 2,
  minAccuracy: 70,
  manualMasteredMinReviews: 2,
} as const;

export type FlashcardProgressCounters = {
  reviewCount: number;
  correctCount: number;
  incorrectCount: number;
  consecutiveCorrect: number;
  lastResult: FlashcardReviewResult | string | null;
};

export function isPositiveFlashcardResult(result: FlashcardReviewResult) {
  return result === "correct" || result === "mastered";
}

export function resolveFlashcardProgressStatus(progress: FlashcardProgressCounters): FlashcardProgressStatus {
  const accuracy = progress.reviewCount > 0
    ? Math.round((progress.correctCount / progress.reviewCount) * 100)
    : 0;
  const lastPositive = progress.lastResult === "correct" || progress.lastResult === "mastered";
  const systemMastered =
    progress.reviewCount >= flashcardMasteryRule.minReviews &&
    progress.correctCount >= flashcardMasteryRule.minCorrect &&
    accuracy >= flashcardMasteryRule.minAccuracy &&
    lastPositive;
  const manualMastered =
    progress.lastResult === "mastered" &&
    progress.reviewCount >= flashcardMasteryRule.manualMasteredMinReviews &&
    accuracy >= flashcardMasteryRule.minAccuracy;

  return systemMastered || manualMastered ? "dikuasai" : "masih_dipelajari";
}

export function applyFlashcardReview(
  current: FlashcardProgressCounters | null,
  result: FlashcardReviewResult,
): FlashcardProgressCounters & { status: FlashcardProgressStatus } {
  const correctDelta = isPositiveFlashcardResult(result) ? 1 : 0;
  const incorrectDelta = result === "incorrect" || result === "learning" ? 1 : 0;
  const next = {
    reviewCount: (current?.reviewCount ?? 0) + 1,
    correctCount: (current?.correctCount ?? 0) + correctDelta,
    incorrectCount: (current?.incorrectCount ?? 0) + incorrectDelta,
    consecutiveCorrect: isPositiveFlashcardResult(result) ? (current?.consecutiveCorrect ?? 0) + 1 : 0,
    lastResult: result,
  };

  return {
    ...next,
    status: resolveFlashcardProgressStatus(next),
  };
}
