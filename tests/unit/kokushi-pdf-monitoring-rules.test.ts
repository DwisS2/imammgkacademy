import test from "node:test";
import assert from "node:assert/strict";
import {
  calculateServerCreditedSeconds,
  clampActiveSeconds,
  getMinimumReadingSeconds,
  minimumActiveSecondsForPdf,
  pdfProgressPercent,
  resolvePdfActivityStatus,
  resolvePdfProgressStatus,
  shouldCompletePdf,
} from "@/lib/kokushi-navi/monitoring";

test("pdf progress percent is based on unique viewed pages", () => {
  assert.equal(pdfProgressPercent(8, 10), 80);
  assert.equal(pdfProgressPercent(12, 10), 100);
  assert.equal(pdfProgressPercent(0, 0), 0);
});

test("jumping to the last page does not complete a document by itself", () => {
  assert.equal(
    shouldCompletePdf({
      viewedPagesCount: 1,
      totalPages: 10,
      reachedEnd: true,
      activeReadingSeconds: minimumActiveSecondsForPdf(10) + 30,
    }),
    false,
  );
});

test("completion requires viewed threshold, reached end, and active time", () => {
  const minimum = minimumActiveSecondsForPdf(20);
  assert.equal(
    shouldCompletePdf({
      viewedPagesCount: 17,
      totalPages: 20,
      reachedEnd: true,
      activeReadingSeconds: minimum - 1,
    }),
    false,
  );
  assert.equal(
    shouldCompletePdf({
      viewedPagesCount: 17,
      totalPages: 20,
      reachedEnd: false,
      activeReadingSeconds: minimum + 1,
    }),
    false,
  );
  assert.equal(
    shouldCompletePdf({
      viewedPagesCount: 17,
      totalPages: 20,
      reachedEnd: true,
      activeReadingSeconds: minimum + 1,
    }),
    true,
  );
});

test("active seconds are bounded per heartbeat", () => {
  assert.equal(clampActiveSeconds(-10), 0);
  assert.equal(clampActiveSeconds(999), 35);
});

test("server-side credit is monotonic, capped, and ignores duplicate or idle events", () => {
  const lastCreditedAt = new Date("2026-07-13T00:00:00.000Z");
  const now = new Date("2026-07-13T00:00:50.000Z");

  assert.deepEqual(
    calculateServerCreditedSeconds({ now, lastCreditedAt, isVisible: true, isIdle: false }),
    { creditedSeconds: 35, nextLastCreditedAt: now },
  );
  assert.deepEqual(
    calculateServerCreditedSeconds({ now, lastCreditedAt: now, isVisible: true, isIdle: false }),
    { creditedSeconds: 0, nextLastCreditedAt: now },
  );
  assert.deepEqual(
    calculateServerCreditedSeconds({ now, lastCreditedAt, isVisible: false, isIdle: false }),
    { creditedSeconds: 0, nextLastCreditedAt: now },
  );
  assert.deepEqual(
    calculateServerCreditedSeconds({ now, lastCreditedAt, isVisible: true, isIdle: true }),
    { creditedSeconds: 0, nextLastCreditedAt: now },
  );
  assert.deepEqual(
    calculateServerCreditedSeconds({ now, lastCreditedAt, isVisible: true, isIdle: false, isDuplicateEvent: true }),
    { creditedSeconds: 0, nextLastCreditedAt: now },
  );
});

test("minimum reading seconds handles short and long PDFs", () => {
  assert.equal(getMinimumReadingSeconds(1), 10);
  assert.equal(getMinimumReadingSeconds(2), 10);
  assert.equal(getMinimumReadingSeconds(3), 30);
  assert.equal(getMinimumReadingSeconds(5), 30);
  assert.equal(getMinimumReadingSeconds(6), 36);
  assert.equal(getMinimumReadingSeconds(20), 120);
  assert.equal(getMinimumReadingSeconds(50), 300);
  assert.equal(getMinimumReadingSeconds(100), 600);
});

test("activity and student progress statuses are centralized", () => {
  const now = new Date("2026-07-13T00:00:00.000Z");
  assert.equal(resolvePdfActivityStatus({ now }), "Belum mulai");
  assert.equal(
    resolvePdfActivityStatus({
      firstOpenedAt: "2026-07-01T00:00:00.000Z",
      lastActivityAt: "2026-07-01T00:00:00.000Z",
      now,
    }),
    "Tidak aktif",
  );
  assert.equal(
    resolvePdfProgressStatus({
      progressPercent: 20,
      completedDocuments: 0,
      totalDocuments: 10,
      lastActivityAt: "2026-07-01T00:00:00.000Z",
      now,
    }),
    "Tertinggal",
  );
});
