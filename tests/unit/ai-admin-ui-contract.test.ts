import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const page = readFileSync("app/admin/ai/page.tsx", "utf8");

test("AI admin auxiliary panels expose loading, retryable error, and explicit empty states", () => {
  assert.match(page, /Memuat konfigurasi, source, usage, feedback, dan audit AI/);
  assert.match(page, /Coba lagi semua panel/);
  for (const emptyState of ["Belum ada provider AI", "Belum ada feature config", "Belum ada prompt version", "Belum ada knowledge source", "Belum ada index job", "Belum ada release eval", "Belum ada usage event", "Belum ada audit event"]) assert.match(page, new RegExp(emptyState));
});
