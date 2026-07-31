import assert from "node:assert/strict";
import test from "node:test";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import {
  answerCounts,
  attemptModeLabel,
  attemptStatusLabel,
  durationBetween,
  jlptAccessStatus,
  resolveAdminJlptAttemptStatus,
  scoreOrNull,
  sectionLabel,
} from "@/lib/jlpt/admin-monitoring";

const now = new Date("2026-07-31T00:00:00.000Z");

test("JLPT monitoring distinguishes active, completed, abandoned, and stale practice attempts", () => {
  assert.equal(resolveAdminJlptAttemptStatus({
    status: "active",
    mode: "practice",
    lastActivityAt: "2026-07-30T00:00:00.000Z",
    now,
  }), "active");
  assert.equal(resolveAdminJlptAttemptStatus({
    status: "active",
    mode: "practice",
    lastActivityAt: "2026-06-30T00:00:00.000Z",
    now,
  }), "expired");
  assert.equal(resolveAdminJlptAttemptStatus({
    status: "active",
    mode: "exam",
    lastActivityAt: "2026-06-01T00:00:00.000Z",
    now,
  }), "active");
  assert.equal(resolveAdminJlptAttemptStatus({
    status: "completed",
    mode: "practice",
    lastActivityAt: "2026-01-01T00:00:00.000Z",
    now,
  }), "completed");
  assert.equal(resolveAdminJlptAttemptStatus({
    status: "abandoned",
    mode: "exam",
    lastActivityAt: "2026-01-01T00:00:00.000Z",
    now,
  }), "abandoned");
});

test("answer totals remain internally consistent", () => {
  assert.deepEqual(answerCounts({ totalQuestions: 10, answered: 7, correct: 4 }), {
    answered: 7,
    correct: 4,
    wrong: 3,
    blank: 3,
  });
  assert.deepEqual(answerCounts({ totalQuestions: 5, answered: 9, correct: 8 }), {
    answered: 5,
    correct: 5,
    wrong: 0,
    blank: 0,
  });
});

test("unfinished attempts never expose a numeric final score", () => {
  assert.equal(scoreOrNull("active", 0), null);
  assert.equal(scoreOrNull("expired", 55), null);
  assert.equal(scoreOrNull("abandoned", 70), null);
  assert.equal(scoreOrNull("completed", 0), 0);
});

test("duration uses completion for final results and last activity for unfinished work", () => {
  assert.equal(durationBetween("2026-07-31T00:00:00Z", "2026-07-31T01:20:00Z", "2026-07-31T02:00:00Z"), 4800);
  assert.equal(durationBetween("2026-07-31T00:00:00Z", null, "2026-07-31T00:45:00Z"), 2700);
});

test("JLPT access is based on the existing practice-test entitlement and expiration", () => {
  assert.equal(jlptAccessStatus({ allowedMenus: [], accessExpirationDate: null, now }), "Tidak memiliki akses");
  assert.equal(jlptAccessStatus({ allowedMenus: ["practice-test"], accessExpirationDate: null, now }), "Aktif");
  assert.equal(jlptAccessStatus({ allowedMenus: ["practice-test"], accessExpirationDate: "2026-07-30T00:00:00Z", now }), "Akses kedaluwarsa");
});

test("admin labels are stable Indonesian descriptions", () => {
  assert.equal(attemptStatusLabel("completed"), "Selesai");
  assert.equal(attemptModeLabel("exam"), "Simulasi ujian");
  assert.equal(sectionLabel("listening"), "Menyimak");
});

test("monitoring router is admin-only, aggregated, paginated, and snapshot based", () => {
  const source = readFileSync(join(process.cwd(), "lib/trpc/routers/admin_jlpt_monitoring.ts"), "utf8");

  assert.doesNotMatch(source, /publicProcedure|protectedProcedure|jlptActiveProcedure/);
  assert.match(source, /adminProcedure/g);
  assert.match(source, /limit: z\.number\(\)\.int\(\)\.min\(1\)\.max\(100\)/);
  assert.match(source, /count\(\*\) over\(\)/);
  assert.match(source, /jlpt_mock_exam_attempt_questions q/);
  assert.match(source, /q\.correct_answer/);
  assert.match(source, /q\.explanation/);
  assert.doesNotMatch(source, /nihonez_questions/);
});

test("package Attempts tab remains package scoped instead of duplicating global history", () => {
  const packageRouter = readFileSync(join(process.cwd(), "lib/trpc/routers/admin_jlpt_mock_exam.ts"), "utf8");
  const packagePage = readFileSync(join(process.cwd(), "app/admin/jlpt-exams/[examId]/ExamDetail.tsx"), "utf8");

  assert.match(packageRouter, /listExamAttempts: adminProcedure/);
  assert.match(packageRouter, /eq\(jlptMockExamAttempts\.examId, input\.examId\)/);
  assert.match(packagePage, /listExamAttempts\.useQuery\(query/);
  assert.match(packagePage, /examId/);
});

test("new JLPT attempts persist media keys and the protected resolver prefers snapshots", () => {
  const studentRouter = readFileSync(join(process.cwd(), "lib/trpc/routers/jlpt_mock_exam.ts"), "utf8");
  const mediaRoute = readFileSync(join(process.cwd(), "app/api/jlpt-exam/media/[questionId]/[kind]/[index]/route.ts"), "utf8");

  assert.match(studentRouter, /imageUrls: question\.imageUrls/);
  assert.match(studentRouter, /audioUrl: question\.audioUrl/);
  assert.match(studentRouter, /attemptQuestionId=\$\{question\.id\}/);
  assert.match(mediaRoute, /let value = snapshotValue\?\.startsWith\("r2:\/\/"\) \? snapshotValue : null/);
  assert.match(mediaRoute, /if \(!value\) \{/);
  assert.match(mediaRoute, /role !== "admin" && access\.attempt\.mode === "exam"/);
});

test("JLPT admin pages include loading, empty, error, and retry states", () => {
  const monitoring = readFileSync(join(process.cwd(), "app/admin/jlpt/monitoring-siswa/MonitoringStudentsClient.tsx"), "utf8");
  const history = readFileSync(join(process.cwd(), "app/admin/jlpt/riwayat-pengerjaan/AttemptHistoryClient.tsx"), "utf8");

  for (const source of [monitoring, history]) {
    assert.match(source, /isLoading/);
    assert.match(source, /isError/);
    assert.match(source, /refetch\(\)/);
    assert.match(source, /JlptDataState/);
  }
});
