import assert from "node:assert/strict";
import test from "node:test";
import {
  clampPage,
  completenessLabel,
  extractExamPeriod,
  questionIssues,
  sectionLabel,
  totalDuration,
} from "../../lib/jlpt/admin-exam-view";

test("admin labels never expose raw JLPT section enums", () => {
  assert.equal(sectionLabel("language_reading"), "Membaca");
  assert.equal(sectionLabel("listening"), "Mendengarkan");
  assert.equal(sectionLabel(null), "Belum dipetakan");
});

test("exam period is derived conservatively from the existing title", () => {
  assert.deepEqual(extractExamPeriod("JLPT N1 Mock Test – December 2019"), {
    year: "2019",
    period: "Desember",
    label: "Desember 2019",
  });
  assert.deepEqual(extractExamPeriod("Workbook N2"), { year: null, period: null, label: "—" });
});

test("duration preserves the distinction between missing and zero", () => {
  assert.equal(totalDuration(undefined), null);
  assert.equal(totalDuration({}), null);
  assert.equal(totalDuration({ vocabulary: 3300, listening: 3300 }), 6600);
});

test("page input is normalized safely", () => {
  assert.equal(clampPage("3"), 3);
  assert.equal(clampPage("-1"), 1);
  assert.equal(clampPage("illegal"), 1);
});

test("readiness follows answer, explanation, and listening media validation", () => {
  assert.equal(completenessLabel({ totalQuestions: 0, missingAnswers: 0, missingExplanations: 0, missingMedia: 0 }), "Belum ada soal");
  assert.equal(completenessLabel({ totalQuestions: 10, missingAnswers: 0, missingExplanations: 0, missingMedia: 0 }), "Siap diterbitkan");
  assert.equal(completenessLabel({ totalQuestions: 10, missingAnswers: 0, missingExplanations: 1, missingMedia: 0 }), "Perlu dilengkapi");
});

test("question validation reports incomplete source data without inventing values", () => {
  assert.deepEqual(questionIssues({
    correctAnswer: null,
    explanation: "",
    sectionCode: "listening",
    audioUrl: null,
    options: ["", "B"],
  }), ["Kunci belum tersedia", "Pilihan belum lengkap", "Pembahasan belum tersedia", "Audio belum tersedia"]);
  assert.deepEqual(questionIssues({
    correctAnswer: "A",
    explanation: "<p>Lengkap</p>",
    sectionCode: "language_reading",
    audioUrl: null,
    options: ["A", "B", "C", "D"],
  }), []);
});
