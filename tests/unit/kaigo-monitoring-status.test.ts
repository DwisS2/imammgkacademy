import test from "node:test";
import assert from "node:assert/strict";
import {
  kaigoStudentStatusPriority,
  resolveKaigoActivityStatus,
  resolveKaigoPerformanceStatus,
  resolveKaigoStudentStatus,
} from "@/lib/kaigofukushi/monitoring";

const now = new Date("2026-07-12T00:00:00.000Z");

test("student without attempt is Belum mulai", () => {
  assert.equal(
    resolveKaigoStudentStatus({
      totalAttempts: 0,
      totalAnswered: 0,
      accuracy: 0,
      completedFullExams: 0,
      totalSubjectsPracticed: 0,
      totalSubjectsAvailable: 10,
      incompleteAttempts: 0,
      weakSubjects: 0,
      lastActivityAt: null,
      now,
    }),
    "Belum mulai",
  );
});

test("active low accuracy student needs attention", () => {
  assert.equal(
    resolveKaigoStudentStatus({
      totalAttempts: 2,
      totalAnswered: 80,
      accuracy: 55,
      completedFullExams: 0,
      totalSubjectsPracticed: 2,
      totalSubjectsAvailable: 10,
      incompleteAttempts: 0,
      weakSubjects: 1,
      lastActivityAt: new Date("2026-07-11T00:00:00.000Z"),
      now,
    }),
    "Perlu perhatian",
  );
});

test("ready student is Siap ujian", () => {
  assert.equal(
    resolveKaigoStudentStatus({
      totalAttempts: 8,
      totalAnswered: 1200,
      accuracy: 78,
      completedFullExams: 3,
      totalSubjectsPracticed: 10,
      totalSubjectsAvailable: 10,
      incompleteAttempts: 0,
      weakSubjects: 0,
      lastActivityAt: new Date("2026-07-10T00:00:00.000Z"),
      now,
    }),
    "Siap ujian",
  );
});

test("status priority is explicit and stable", () => {
  assert.deepEqual(kaigoStudentStatusPriority, [
    "Belum mulai",
    "Perlu perhatian",
    "Siap ujian",
    "Progres baik",
    "Aktif",
    "Baru mulai",
    "Tidak aktif",
  ]);
});

test("ready metrics still need attention when student has been inactive too long", () => {
  assert.equal(
    resolveKaigoStudentStatus({
      totalAttempts: 8,
      totalAnswered: 1200,
      accuracy: 78,
      completedFullExams: 3,
      totalSubjectsPracticed: 10,
      totalSubjectsAvailable: 10,
      incompleteAttempts: 0,
      weakSubjects: 0,
      lastActivityAt: new Date("2026-06-20T00:00:00.000Z"),
      now,
    }),
    "Perlu perhatian",
  );
});

test("active boundary includes exactly seven days", () => {
  assert.equal(
    resolveKaigoStudentStatus({
      totalAttempts: 2,
      totalAnswered: 80,
      accuracy: 68,
      completedFullExams: 0,
      totalSubjectsPracticed: 2,
      totalSubjectsAvailable: 10,
      incompleteAttempts: 0,
      weakSubjects: 0,
      lastActivityAt: new Date("2026-07-05T00:00:00.000Z"),
      now,
    }),
    "Aktif",
  );
});

test("inactive after more than seven days", () => {
  assert.equal(
    resolveKaigoStudentStatus({
      totalAttempts: 2,
      totalAnswered: 80,
      accuracy: 68,
      completedFullExams: 0,
      totalSubjectsPracticed: 2,
      totalSubjectsAvailable: 10,
      incompleteAttempts: 0,
      weakSubjects: 0,
      lastActivityAt: new Date("2026-07-04T00:00:00.000Z"),
      now,
    }),
    "Tidak aktif",
  );
});

test("status exposes activity and performance as separate dimensions", () => {
  const input = {
    totalAttempts: 2,
    totalAnswered: 80,
    accuracy: 55,
    completedFullExams: 0,
    totalSubjectsPracticed: 2,
    totalSubjectsAvailable: 10,
    incompleteAttempts: 0,
    weakSubjects: 1,
    lastActivityAt: new Date("2026-07-11T00:00:00.000Z"),
    now,
  };

  assert.equal(resolveKaigoActivityStatus(input), "Aktif");
  assert.equal(resolveKaigoPerformanceStatus(input), "Perlu perhatian");
  assert.equal(resolveKaigoStudentStatus(input), "Perlu perhatian");
});
