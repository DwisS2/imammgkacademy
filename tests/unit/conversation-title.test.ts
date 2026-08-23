import assert from "node:assert/strict";
import test from "node:test";
import { buildConversationTitle } from "../../lib/ai/conversation-title";

test("conversation titles are deterministic and readable", () => {
  assert.equal(
    buildConversationTitle("Apa bahasa Jepangnya nama saya?", "tutor"),
    "Terjemahan bahasa Jepang",
  );
  assert.equal(
    buildConversationTitle("Apa arti kanji 右?", "tutor"),
    "Penjelasan kosakata atau kanji",
  );
  assert.equal(
    buildConversationTitle(
      "Buatkan latihan dari jawaban yang salah",
      "practice",
    ),
    "Review jawaban latihan",
  );
});

test("conversation titles strip markdown and stay within the table budget", () => {
  const title = buildConversationTitle(
    "**Pertanyaan** tentang grammar dan penggunaan kalimat yang sangat panjang untuk kebutuhan tabel admin",
    "tutor",
  );
  assert.equal(title.includes("**"), false);
  assert.ok(title.length <= 72);
});
