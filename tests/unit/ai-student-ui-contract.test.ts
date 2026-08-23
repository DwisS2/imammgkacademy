import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const chat = readFileSync("components/ai/AiChatPanel.tsx", "utf8");
const tutorContext = readFileSync("lib/ai/tutor-context.ts", "utf8");
const dashboard = readFileSync("components/ai/AiLearningDashboard.tsx", "utf8");
const router = readFileSync("lib/trpc/routers/ai.ts", "utf8");

test("student AI surfaces distinguish timeout, provider outage, invalid output, and active exam", () => {
  for (const marker of [
    "batas waktu 20 detik",
    "Provider AI sedang tidak tersedia",
    "Output AI gagal divalidasi",
    "AI tidak tersedia selama ujian aktif",
    "Batas token harian tercapai",
    "Batas permintaan atau concurrency tercapai",
  ]) {
    assert.match(`${chat}\n${dashboard}`, new RegExp(marker));
  }
});

test("active-exam state explains the cross-page lock and provides a recovery action", () => {
  for (const marker of [
    "Tutor sedang dijeda",
    "Ada ujian yang masih berlangsung",
    "Tutor AI dinonaktifkan selama ujian aktif",
    "Progress",
    "Sisa waktu",
    "Lanjutkan ujian",
    "Batalkan ujian",
    "Ya, batalkan ujian",
    "activeExamInfo",
  ])
    assert.match(`${chat}\n${tutorContext}\n${router}`, new RegExp(marker));
});

test("learning dashboard exposes capability, generated-submit, and deletion errors", () => {
  for (const marker of [
    "Status fitur AI gagal dimuat",
    "mutationMessage(submitGenerated.error)",
    "Riwayat gagal dihapus",
    "Coba lagi",
  ])
    assert.match(dashboard, new RegExp(marker.replace(/[().]/g, "\\$&")));
});

test("conversation mode exposes role-play scenarios, controls, continuity, and recovery actions", () => {
  for (const marker of [
    "conversationScenarios",
    "Kafe",
    "Konbini",
    "Perkenalan diri",
    "Tempat kerja",
    "Percakapan bebas",
    "Koreksi:",
    "Terjemahkan",
    "CONVERSATION TRANSCRIPT",
    "Latihan kesalahan",
    "Kesalahan dari percakapan",
    "Coba lagi",
  ])
    assert.match(chat, new RegExp(marker));
});

test("tutor mode keeps tutoring actions separate from practice", () => {
  for (const marker of [
    "Jelaskan sesuatu dengan sederhana",
    "Buat contoh kalimat",
    "Bedah kalimat Jepang",
    "Ada yang ingin ditanyakan tentang",
    "Tanyakan apa saja tentang bahasa Jepang",
    "Latih 3 kalimat",
  ])
    assert.match(`${chat}\n${tutorContext}\n${router}`, new RegExp(marker));
  assert.doesNotMatch(chat, /Buatkan 3 soal serupa/);
});

test("review mode is history-driven and distinct from tutor and practice", () => {
  for (const marker of [
    "Review kesalahan terakhir",
    "Review materi mulai terlupa",
    "Review topik terlemah",
    "Mulai review cepat hari ini",
    "REVIEW SESSION",
    "Review berdasarkan histori",
    "Recall aktif",
  ])
    assert.match(`${chat}\n${tutorContext}`, new RegExp(marker));
});

test("tutor audio is inline Japanese pronunciation, not generic answer playback", () => {
      for (const marker of ["Dengarkan", "Pelan", "ja-JP", "speechSynthesis", "JapaneseSpeechControls", "speechSegments"]) assert.match(chat, new RegExp(marker));
  assert.doesNotMatch(chat, /Putar pelafalan jawaban Tutor/);
});

test("tutor audio handles delayed voices and browser playback failures", () => {
  for (const marker of ["synthesis.resume", "translate_tts", "audio.volume = 1", "audio.muted = false", "Audio Jepang tidak tersedia di browser ini."]) assert.match(chat, new RegExp(marker.replace(/[.]/g, "\\$&")));
});

test("markdown answer renderer does not nest block elements inside a paragraph", () => {
  assert.doesNotMatch(chat, /<p className="whitespace-pre-wrap text-pretty">\s*\{line\.role === "assistant" \? <TutorAnswerText/);
});

test("learning profile labels every calculated datum and recommendations link concrete material", () => {
  for (const datum of [
    "confidence",
    "sampleSize",
    "accuracy",
    "weaknesses",
    "evidenceWindow",
  ])
    assert.match(router, new RegExp(`${datum}: \\"(?:calculation|fact)\\"`));
  assert.match(router, /evidenceKind: "calculation" as const/);
  assert.match(router, /href: knowledgeSourceHref/);
  assert.match(dashboard, /Buka materi/);
});
