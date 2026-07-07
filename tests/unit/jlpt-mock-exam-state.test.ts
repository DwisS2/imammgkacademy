import assert from "node:assert/strict";
import test from "node:test";
import { canCompletePractice, canStartSection, canSubmitSection, sectionDeadline, type MockExamState } from "../../lib/jlpt/mock-exam-state";

const activeExam: MockExamState = {
  mode: "exam", status: "active", currentSection: "vocabulary",
  sectionStartedAt: null, breakDeadlineAt: null, lockedSections: [],
};

test("section cannot be submitted before its timer starts", () => {
  assert.equal(canSubmitSection(activeExam), false);
  assert.equal(canSubmitSection({ ...activeExam, sectionStartedAt: new Date() }), true);
});

test("only active practice attempts can use whole-attempt completion", () => {
  assert.equal(canCompletePractice(activeExam), false);
  assert.equal(canCompletePractice({ ...activeExam, mode: "practice" }), true);
  assert.equal(canCompletePractice({ ...activeExam, mode: "practice", status: "completed" }), false);
});

test("section starts only outside a break and before it was started or locked", () => {
  assert.equal(canStartSection(activeExam), true);
  assert.equal(canStartSection({ ...activeExam, breakDeadlineAt: new Date() }), false);
  assert.equal(canStartSection({ ...activeExam, sectionStartedAt: new Date() }), false);
  assert.equal(canStartSection({ ...activeExam, lockedSections: ["vocabulary"] }), false);
});

test("deadline uses server time and snapshotted duration", () => {
  const now = new Date("2026-07-04T00:00:00.000Z");
  assert.equal(sectionDeadline(now, 90).toISOString(), "2026-07-04T00:01:30.000Z");
});
