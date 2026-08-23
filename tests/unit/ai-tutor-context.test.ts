import test from "node:test";
import assert from "node:assert/strict";
import { serializeTutorPageContext } from "../../lib/ai/tutor-request";

test("Tutor prompt context withholds the answer before submission", () => {
  const payload = JSON.parse(serializeTutorPageContext({
    pageType: "quiz",
    level: "N5",
    material: "Kanji",
    lessonId: "lesson-1",
    questionId: "question-1",
    question: "Bagaimana membaca 円?",
    correctAnswer: "えん / まる",
    explanation: "円 memiliki dua pembacaan.",
  }));
  assert.equal("correctAnswer" in payload, false);
  assert.equal("explanation" in payload, false);
});

test("Tutor prompt context includes answer evidence after submission", () => {
  const payload = JSON.parse(serializeTutorPageContext({
    pageType: "quiz",
    userAnswer: "せきます",
    correctAnswer: "えん / まる",
    explanation: "円 memiliki dua pembacaan.",
  }));
  assert.equal(payload.userAnswer, "せきます");
  assert.equal(payload.correctAnswer, "えん / まる");
  assert.equal(payload.explanation, "円 memiliki dua pembacaan.");
});
