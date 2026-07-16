import test from "node:test";
import assert from "node:assert/strict";
import {
  resolveDocumentCta,
  resolveDocumentStatus,
  resolveDocumentStatusLabel,
  resolveProgressLabel,
  resolveSubjectCta,
  resolveSubjectStatus,
  resolveSubjectStatusLabel,
} from "@/lib/kokushi-navi/student-ui";

test("document status and CTA are centralized", () => {
  assert.equal(resolveDocumentStatus({}), "not_started");
  assert.equal(resolveDocumentStatus({ started: true, progressPercent: 0 }), "in_progress");
  assert.equal(resolveDocumentStatus({ progressPercent: 25 }), "in_progress");
  assert.equal(resolveDocumentStatus({ completedAt: "2026-07-16T00:00:00.000Z" }), "completed");
  assert.equal(resolveDocumentCta("not_started"), "Mulai Membaca");
  assert.equal(resolveDocumentCta("in_progress"), "Lanjutkan");
  assert.equal(resolveDocumentCta("completed"), "Baca Ulang");
  assert.equal(resolveDocumentStatusLabel("in_progress"), "Sedang Dibaca");
});

test("subject status and CTA use published document counts", () => {
  assert.equal(resolveSubjectStatus({ totalDocuments: 5, startedDocuments: 0, completedDocuments: 0 }), "not_started");
  assert.equal(resolveSubjectStatus({ totalDocuments: 5, startedDocuments: 2, completedDocuments: 1 }), "in_progress");
  assert.equal(resolveSubjectStatus({ totalDocuments: 5, startedDocuments: 5, completedDocuments: 5 }), "completed");
  assert.equal(resolveSubjectCta("not_started"), "Mulai Belajar");
  assert.equal(resolveSubjectCta("in_progress"), "Lanjutkan");
  assert.equal(resolveSubjectCta("completed"), "Lihat Kembali");
  assert.equal(resolveSubjectStatusLabel("completed"), "Selesai");
});

test("progress labels handle missing totals safely", () => {
  assert.equal(resolveProgressLabel({ status: "not_started", progressPercent: 0, lastPage: 0, totalPages: 0 }), "Belum pernah dibuka");
  assert.equal(resolveProgressLabel({ status: "in_progress", progressPercent: 25, lastPage: 12, totalPages: 48 }), "Halaman 12 dari 48");
  assert.equal(resolveProgressLabel({ status: "in_progress", progressPercent: 25, lastPage: 12, totalPages: 0 }), "25% terbaca");
  assert.equal(resolveProgressLabel({ status: "completed", progressPercent: 100, lastPage: 48, totalPages: 48 }), "Materi selesai");
});
