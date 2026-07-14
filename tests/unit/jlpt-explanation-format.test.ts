import assert from "node:assert/strict";
import test from "node:test";
import {
  explanationMarkdownToHtml,
  isHtmlContent,
  normalizeExplanationMarkdown,
  sanitizeExplanationHtml,
  toEditableHtml,
  validateExplanationContent,
} from "../../lib/jlpt/explanation-format";

test("normalizeExplanationMarkdown: promotes known run-on headings to ## with blank lines", () => {
  const raw = "**Jawaban yang Benar** Jawaban 2: せんしゅう benar. **Pembahasan** Kanji dibaca せんしゅう.";
  const out = normalizeExplanationMarkdown(raw);
  assert.match(out, /^## Jawaban yang Benar\n\nJawaban 2: せんしゅう benar\./);
  assert.match(out, /## Pembahasan\n\nKanji dibaca せんしゅう\./);
});

test("normalizeExplanationMarkdown: splits run-on numbered options onto separate lines", () => {
  const raw = "**Pilihan Lain** 1. せんしゅ — kurang panjang. 2. ぜんしゅ — salah baca. 3. ぜんしゅう — salah bunyi.";
  const out = normalizeExplanationMarkdown(raw);
  const lines = out.split("\n").filter((l) => /^\d\./.test(l));
  assert.equal(lines.length, 3);
  assert.equal(lines[0], "1. せんしゅ — kurang panjang.");
  assert.equal(lines[2], "3. ぜんしゅう — salah bunyi.");
});

test("normalizeExplanationMarkdown: does not split decimal numbers or prices", () => {
  const raw = "**Pembahasan** Harga tiket 2,000円 dan versi aplikasi 3.14 tetap satu kesatuan, sesuai standar N2.";
  const out = normalizeExplanationMarkdown(raw);
  assert.match(out, /Harga tiket 2,000円 dan versi aplikasi 3\.14 tetap satu kesatuan, sesuai standar N2\./);
});

test("normalizeExplanationMarkdown: leaves inline bold on short Japanese/vocab terms alone (not promoted to heading)", () => {
  const raw = "Kanji **先週** dibaca **せんしゅう**, artinya minggu lalu.";
  const out = normalizeExplanationMarkdown(raw);
  assert.equal(out, raw);
});

test("normalizeExplanationMarkdown: idempotent on already-normalized text", () => {
  const already = "## Pembahasan\n\nIsi penjelasan yang sudah rapi.\n\n## Pilihan Lain\n\n1. Opsi pertama.\n2. Opsi kedua.";
  assert.equal(normalizeExplanationMarkdown(already), already);
});

test("normalizeExplanationMarkdown: handles text with no headings at all (plain fallback)", () => {
  const raw = "Ini hanya kalimat penjelasan biasa tanpa heading apa pun.";
  const out = normalizeExplanationMarkdown(raw);
  assert.equal(out, raw);
});

test("normalizeExplanationMarkdown: handles broken/absent line breaks gracefully", () => {
  const raw = "**Pembahasan**Kalimat langsung nempel tanpa spasi setelah heading.";
  const out = normalizeExplanationMarkdown(raw);
  assert.match(out, /## Pembahasan/);
});

test("normalizeExplanationMarkdown: empty input returns empty string", () => {
  assert.equal(normalizeExplanationMarkdown(""), "");
  assert.equal(normalizeExplanationMarkdown("   "), "");
});

test("isHtmlContent: detects real HTML vs plain markdown-ish text", () => {
  assert.equal(isHtmlContent("<p>Halo <strong>dunia</strong></p>"), true);
  assert.equal(isHtmlContent("**Jawaban yang Benar** Jawaban 2 benar."), false);
  assert.equal(isHtmlContent("Kalimat 2 < 3 tapi bukan tag"), false);
});

test("sanitizeExplanationHtml: strips dangerous script/event-handler content", () => {
  const dirty = '<p>Aman</p><script>alert(1)</script><img src=x onerror="alert(1)"><a href="javascript:alert(1)">klik</a>';
  const clean = sanitizeExplanationHtml(dirty);
  assert.doesNotMatch(clean, /<script/i);
  assert.doesNotMatch(clean, /onerror/i);
  assert.doesNotMatch(clean, /javascript:/i);
  assert.match(clean, /<p>Aman<\/p>/);
});

test("sanitizeExplanationHtml: preserves ruby/furigana markup used by listening transcripts", () => {
  const html = '<p><strong>Transkrip</strong></p><ruby>先週<rt>せんしゅう</rt></ruby>';
  const clean = sanitizeExplanationHtml(html);
  assert.match(clean, /<ruby>先週<rt>せんしゅう<\/rt><\/ruby>/);
});

test("explanationMarkdownToHtml: produces real heading/paragraph/list/bold nodes", () => {
  const raw = "**Pembahasan** Penjelasan singkat. **Pilihan Lain** 1. Opsi pertama salah. 2. Opsi kedua salah.";
  const html = explanationMarkdownToHtml(raw);
  assert.match(html, /<h2>Pembahasan<\/h2>/);
  assert.match(html, /<p>Penjelasan singkat\.<\/p>/);
  assert.match(html, /<ol><li>Opsi pertama salah\.<\/li><li>Opsi kedua salah\.<\/li><\/ol>/);
});

test("explanationMarkdownToHtml: escapes raw HTML-looking text instead of injecting it", () => {
  const raw = "**Pembahasan** Ini <script>alert(1)</script> berbahaya.";
  const html = explanationMarkdownToHtml(raw);
  assert.doesNotMatch(html, /<script>/);
  assert.match(html, /&lt;script&gt;/);
});

test("toEditableHtml: converts legacy markdown-ish text into sanitized HTML for the editor", () => {
  const raw = "**Jawaban yang Benar** Jawaban 1 benar.";
  const html = toEditableHtml(raw);
  assert.match(html, /<h2>Jawaban yang Benar<\/h2>/);
  assert.match(html, /<p>Jawaban 1 benar\.<\/p>/);
});

test("toEditableHtml: passes already-HTML content through sanitized, unchanged structurally", () => {
  const html = "<p><strong>Halo</strong></p><script>bad()</script>";
  const out = toEditableHtml(html);
  assert.match(out, /<p><strong>Halo<\/strong><\/p>/);
  assert.doesNotMatch(out, /<script>/);
});

test("toEditableHtml: empty/null input returns empty string", () => {
  assert.equal(toEditableHtml(null), "");
  assert.equal(toEditableHtml(""), "");
  assert.equal(toEditableHtml("   "), "");
});

test("validateExplanationContent: rejects empty content", () => {
  assert.match(validateExplanationContent("")!, /belum diisi/);
  assert.match(validateExplanationContent("   ")!, /belum diisi/);
});

test("validateExplanationContent: rejects heading-only content with no paragraph", () => {
  const headingOnly = "<h2>Jawaban yang Benar</h2><h2>Pembahasan</h2>";
  assert.match(validateExplanationContent(headingOnly)!, /minimal satu paragraf/);
});

test("validateExplanationContent: rejects dangerous HTML even before sanitization", () => {
  const dangerous = "<p>Halo</p><script>alert(1)</script>";
  assert.match(validateExplanationContent(dangerous)!, /tidak diizinkan/);
});

test("validateExplanationContent: accepts well-formed content with heading + paragraph", () => {
  const good = "<h2>Pembahasan</h2><p>Penjelasan yang cukup panjang untuk dianggap valid.</p>";
  assert.equal(validateExplanationContent(good), null);
});

test("real N5 vocabulary sample normalizes and renders as structured markdown", () => {
  const raw = "**Jawaban yang benar** Jawaban 2: せんしゅう benar. **Terjemahan Soal** 「先週 デパートに かいものに いきました。」 → \"Minggu lalu saya pergi belanja ke department store.\" **Pembahasan** Kanji **先週** dibaca **せんしゅう**, artinya minggu lalu. **Pilihan Lain** 1. せんしゅ — Kekurangan bunyi panjang う. 3. ぜんしゅ — 先 dibaca せん, bukan ぜん.";
  const out = normalizeExplanationMarkdown(raw);
  assert.match(out, /## Jawaban yang benar/);
  assert.match(out, /## Terjemahan Soal/);
  assert.match(out, /## Pembahasan/);
  assert.match(out, /## Pilihan Lain/);
  assert.match(out, /先週 デパートに かいものに いきました/); // Japanese preserved verbatim
  assert.match(out, /1\. せんしゅ/);
});

test("real N4 grammar sample with word/sentence-translation headings normalizes correctly", () => {
  const raw = "**Jawaban yang Benar** Jawaban 2 sudah tepat. **Terjemahan Kata** 似合う（にあう） — cocok, terlihat bagus dipakai oleh seseorang **Terjemahan Kalimat yang Benar** その みどりの ぼうしは よく 似合っていますよ。→ \"Topi hijau itu cocok sekali dipakai olehmu.\" **Pembahasan** 似合う dipakai saat sesuatu cocok.";
  const out = normalizeExplanationMarkdown(raw);
  assert.match(out, /## Terjemahan Kata/);
  assert.match(out, /## Terjemahan Kalimat yang Benar/);
  assert.match(out, /似合う（にあう）/);
});

test("listening-section HTML content (ruby transcript) is detected as HTML, not run through markdown normalizer", () => {
  const html = '<p><strong>Transkrip Audio (Jepang)</strong></p><div class="jlpt-passages"><ruby>先週<rt>せんしゅう</rt></ruby></div><p><strong>Terjemahan (Indonesia)</strong></p><p>Minggu lalu.</p>';
  assert.equal(isHtmlContent(html), true);
  const clean = sanitizeExplanationHtml(html);
  assert.match(clean, /<ruby>先週<rt>せんしゅう<\/rt><\/ruby>/);
  assert.match(clean, /Minggu lalu\./);
});

test("very long explanation content is preserved without truncation through normalize + html conversion", () => {
  const longBody = "Kalimat panjang berulang. ".repeat(200);
  const raw = `**Pembahasan** ${longBody}`;
  const normalized = normalizeExplanationMarkdown(raw);
  assert.ok(normalized.length > 4000);
  const html = explanationMarkdownToHtml(raw);
  assert.ok(html.includes(longBody.trim().slice(0, 50)));
});
