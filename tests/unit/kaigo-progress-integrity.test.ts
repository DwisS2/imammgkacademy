import test from "node:test";
import assert from "node:assert/strict";
import { hasAnswerChanged, sanitizeDurationSeconds } from "@/lib/kaigofukushi/progress-integrity";

test("sanitizeDurationSeconds clamps invalid duration input", () => {
  assert.equal(sanitizeDurationSeconds(undefined), undefined);
  assert.equal(sanitizeDurationSeconds(Number.NaN), undefined);
  assert.equal(sanitizeDurationSeconds(-5), 0);
  assert.equal(sanitizeDurationSeconds(12.6), 13);
  assert.equal(sanitizeDurationSeconds(90_000), 86_400);
});

test("hasAnswerChanged ignores duplicate submit with identical answer", () => {
  assert.equal(
    hasAnswerChanged(
      { chosenChoiceId: "a", isSkipped: false, isCorrect: true },
      { chosenChoiceId: "a", isSkipped: false, isCorrect: true },
    ),
    false,
  );
});

test("hasAnswerChanged detects answer update", () => {
  assert.equal(
    hasAnswerChanged(
      { chosenChoiceId: "a", isSkipped: false, isCorrect: true },
      { chosenChoiceId: "b", isSkipped: false, isCorrect: false },
    ),
    true,
  );
});

test("new answer is not counted as changed", () => {
  assert.equal(hasAnswerChanged(null, { chosenChoiceId: "a", isSkipped: false, isCorrect: true }), false);
});
