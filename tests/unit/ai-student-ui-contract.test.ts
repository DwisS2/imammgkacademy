import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const chat = readFileSync("components/ai/AiChatPanel.tsx", "utf8");
const dashboard = readFileSync("components/ai/AiLearningDashboard.tsx", "utf8");

test("student AI surfaces distinguish timeout, provider outage, invalid output, and active exam", () => {
  for (const marker of ["batas waktu 20 detik", "Provider AI sedang tidak tersedia", "Output AI gagal divalidasi", "AI tidak tersedia selama ujian aktif", "Batas token harian tercapai", "Batas permintaan atau concurrency tercapai"]) {
    assert.match(`${chat}\n${dashboard}`, new RegExp(marker));
  }
});
