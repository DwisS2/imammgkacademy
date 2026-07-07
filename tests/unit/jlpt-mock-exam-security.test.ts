import assert from "node:assert/strict";
import test from "node:test";
import { answersForClient } from "../../lib/jlpt/mock-exam-security";

const answer = {
  attemptQuestionId: "question-1",
  chosenAnswer: "A",
  isCorrect: true,
  timeSpentSeconds: 4,
  answeredAt: new Date("2026-07-05T00:00:00Z"),
};

test("active attempts never expose answer correctness", () => {
  const [clientAnswer] = answersForClient([answer], false);
  assert.equal("isCorrect" in clientAnswer, false);
  assert.equal(clientAnswer.chosenAnswer, "A");
});

test("completed attempts expose answer correctness", () => {
  const [clientAnswer] = answersForClient([answer], true);
  assert.equal("isCorrect" in clientAnswer && clientAnswer.isCorrect, true);
});
