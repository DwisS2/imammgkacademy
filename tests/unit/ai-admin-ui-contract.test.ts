import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const page = readFileSync("app/admin/ai/page.tsx", "utf8");
const router = readFileSync("lib/trpc/routers/admin_ai.ts", "utf8");

test("AI admin auxiliary panels expose loading, retryable error, and explicit empty states", () => {
  assert.match(page, /Memuat konfigurasi, source, usage, feedback, dan audit AI/);
  assert.match(page, /Coba lagi semua panel/);
  for (const emptyState of ["Belum ada provider AI", "Belum ada feature config", "Belum ada prompt version", "Belum ada knowledge source", "Belum ada index job", "Belum ada release eval", "Belum ada usage event", "Belum ada audit event"]) assert.match(page, new RegExp(emptyState));
});

test("package reassignment serializes concurrent writes before superseding the active row", () => {
  assert.match(router, /pg_advisory_xact_lock\(hashtext/);
  assert.ok(router.indexOf("pg_advisory_xact_lock") < router.indexOf("const superseded = await tx.update(userPackageAssignments)"));
});

test("package lifecycle supports audited edit, deactivation, full limits, and assignment revoke", () => {
  for (const mutation of ["updatePackage:", "revokePackageAssignment:"]) assert.match(router, new RegExp(mutation));
  for (const action of ["package.update", "package.assignment.revoke"]) assert.match(router, new RegExp(action.replace(".", "\\.")));
  for (const control of ["Nonaktifkan", "Input token limit", "Output token limit", "Revoke"]) assert.match(page, new RegExp(control));
});

test("source rights lifecycle supports verification renewal, review dates, and blocking statuses", () => {
  for (const control of ["Verify rights", "Renew rights", "Set status", "reviewDate", "expired", "denied", "unverified"]) assert.match(page, new RegExp(control));
  assert.match(page, /indexEligible: false, published: false/);
  assert.match(page, /rightsAttestation/);
});
