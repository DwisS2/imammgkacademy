import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const chat = readFileSync("components/ai/AiChatPanel.tsx", "utf8");
const dashboard = readFileSync("components/ai/AiLearningDashboard.tsx", "utf8");
const router = readFileSync("lib/trpc/routers/ai.ts", "utf8");

test("student AI surfaces distinguish timeout, provider outage, invalid output, and active exam", () => {
  for (const marker of ["batas waktu 20 detik", "Provider AI sedang tidak tersedia", "Output AI gagal divalidasi", "AI tidak tersedia selama ujian aktif", "Batas token harian tercapai", "Batas permintaan atau concurrency tercapai"]) {
    assert.match(`${chat}\n${dashboard}`, new RegExp(marker));
  }
});

test("learning dashboard exposes capability, generated-submit, and deletion errors", () => {
  for (const marker of ["Status fitur AI gagal dimuat", "mutationMessage(submitGenerated.error)", "Riwayat gagal dihapus", "Coba lagi"]) assert.match(dashboard, new RegExp(marker.replace(/[().]/g, "\\$&")));
});

test("learning profile labels every calculated datum and recommendations link concrete material", () => {
  for (const datum of ["confidence", "sampleSize", "accuracy", "weaknesses", "evidenceWindow"]) assert.match(router, new RegExp(`${datum}: \\"(?:calculation|fact)\\"`));
  assert.match(router, /evidenceKind: "calculation" as const/);
  assert.match(router, /href: knowledgeSourceHref/);
  assert.match(dashboard, /Buka materi/);
});
