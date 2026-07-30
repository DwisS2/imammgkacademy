import fs from "node:fs";
import postgres from "postgres";

// ═══════════════════════════════════════════════════════
//  JLPT N2 Listening — Dec 2017 — listening-structured-v1
//  4 questions (Problem 5 only — integrated comprehension)
//  Source: YouTube transcript from A NHOC BAKA (4mnxtkAHKJY)
// ═══════════════════════════════════════════════════════

const PACKAGE_URL = "https://nihonez.com/jlpt-test/jlpt-n2-mock-test-december-2017/";
const APPLY = process.argv.includes("--apply");

loadEnvFiles();
if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL is required");
const sql = postgres(process.env.DATABASE_URL, { max: 1, prepare: false });

const rows = await sql`
  SELECT id, question_number, order_index, correct_answer, options, explanation
  FROM nihonez_questions
  WHERE test_url = ${PACKAGE_URL}
    AND level = 'N2' AND section_name = 'Listening'
  ORDER BY order_index
`;
console.log("Found " + rows.length + " questions for Dec 2017 N2");

const overrides = {

  // ════════════════════════════════════════════════════════
  //  PROBLEM 5 — 統合理解 (orders 553–556)
  //  4 questions about culture courses at community center
  // ════════════════════════════════════════════════════════

  // ── Q1 (order 553) answer C — Man's course choice ──
  553: {
    questionTranslation: "Di pusat kota, seorang wanita sedang menjelaskan kursus budaya. Kursus mana yang akan dipilih pria?",
    optionTranslations: ["Gambar 1", "Gambar 2", "Gambar 3", "Gambar 4"],
    rationale: "Ada 4 kursus: 1) Kaligrafi (menulis indah dengan pulpen/pensil), 2) Fashion (padu padan warna dan tas), 3) Kimono (pemilihan, sejarah, tata krama), 4) Bahasa Inggris untuk perjalanan luar negeri. Pria awalnya tertarik kaligrafi, tapi wanita mengingatkan bahwa sekarang semua pakai HP/komputer. Pria memilih kursus fashion karena tidak percaya diri dengan cara berpakaiannya.",
    points: ["講座 (kouza) = kursus.", "服装に自信ない = tidak percaya diri dengan pakaian.", "Pria memilih kursus 2 (Fashion)."],
  },

  // ── Q2 (order 554) answer B — Woman's course choice ──
  554: {
    questionTranslation: "Di pusat kota, seorang wanita sedang menjelaskan kursus budaya. Kursus mana yang akan dipilih wanita?",
    optionTranslations: ["Gambar 1", "Gambar 2", "Gambar 3", "Gambar 4"],
    rationale: "Wanita akan studi ke luar negeri tahun depan. Ia awalnya tertarik kursus bahasa Inggris, tapi pria mengatakan bisa belajar bahasa di sana. Wanita ingin bisa menjelaskan budaya Jepang di luar negeri, jadi memilih kursus yang bisa mempelajari budaya Jepang. Antara kaligrafi dan kimono, ia memilih kimono (kursus 3) karena bisa dipelajari untuk persiapan studi di luar negeri.",
    points: ["留学 (ryuugaku) = studi ke luar negeri.", "日本の文化 = budaya Jepang.", "Wanita memilih kursus 3 (Kimono)."],
  },

  // ── Q3 (order 555) answer B — Course with lecture about history ──
  555: {
    questionTranslation: "Di pusat kota, seorang wanita sedang menjelaskan kursus budaya. Kursus mana yang mempelajari sejarah perubahan dari kimono ke pakaian Barat?",
    optionTranslations: ["Kursus 1", "Kursus 2", "Kursus 3", "Kursus 4"],
    rationale: "Kursus 3 (Kimono) mencakup pemilihan kimono, cara memakainya, serta sejarah perubahan dari kimono ke pakaian Barat (着物から洋服への変化の歴史) dan tata krama di ruang Jepang. Ini adalah kursus yang paling lengkap cakupannya.",
    points: ["着物から洋服への変化 = perubahan dari kimono ke pakaian Barat.", "和室でのマナー = tata krama di ruang Jepang.", "Kursus 3 mencakup sejarah dan budaya."],
  },

  // ── Q4 (order 556) answer C — Course for language skills ──
  556: {
    questionTranslation: "Di pusat kota, seorang wanita sedang menjelaskan kursus budaya. Kursus mana yang bertujuan meningkatkan kemampuan bahasa?",
    optionTranslations: ["Kursus 1", "Kursus 2", "Kursus 3", "Kursus 4"],
    rationale: "Kursus 4 (Bahasa Inggris untuk perjalanan luar negeri) bertujuan meningkatkan kemampuan bahasa (語学力) dengan mendengarkan bahasa Inggris asli secara intensif. Ini adalah kursus yang fokus pada peningkatan kemampuan bahasa.",
    points: ["語学力 (gogakuryoku) = kemampuan bahasa.", "生の英語 (nama no eigo) = bahasa Inggris asli.", "Kursus 4 fokus pada kemampuan bahasa."],
  },
};

// ─── Apply to DB ───
let updated = 0;
let skipped = 0;

for (const row of rows) {
  const ov = overrides[row.order_index];
  if (!ov) {
    console.log("SKIP order " + row.order_index + " (no override)");
    skipped++;
    continue;
  }

  const html = buildStructuredHtml(row, ov);
  
  if (APPLY) {
    await sql`
      UPDATE nihonez_questions
      SET explanation_id = ${html},
          explanation_status = 'manual_transcript',
          explanation_translated_at = NOW(),
          explanation_translation_version = 'listening-structured-v1',
          explanation_translation_provider = 'manual-reviewed'
      WHERE id = ${row.id}
    `;
    console.log("APPLIED order " + row.order_index);
  } else {
    console.log("DRY-RUN order " + row.order_index + " — would apply " + html.length + " chars");
  }
  updated++;
}

console.log("");
console.log("Updated: " + updated + ", Skipped: " + skipped);
await sql.end();

function buildStructuredHtml(row, ov) {
  const optionLabels = ["A", "B", "C", "D"];
  const correctIdx = optionLabels.indexOf(row.correct_answer);
  
  let optionsHtml = "";
  if (row.options && Array.isArray(row.options)) {
    for (let i = 0; i < row.options.length; i++) {
      const label = optionLabels[i] || String(i + 1);
      const isCorrect = i === correctIdx;
      const optTrans = ov.optionTranslations[i] || "";
      optionsHtml += '<div class="option' + (isCorrect ? ' correct' : '') + '">';
      optionsHtml += '<span class="label">' + label + '</span> ';
      optionsHtml += '<span class="ja">' + escapeHtml(row.options[i]) + '</span>';
      if (optTrans) {
        optionsHtml += '<br><span class="id">' + escapeHtml(optTrans) + '</span>';
      }
      optionsHtml += '</div>\n';
    }
  }

  let pointsHtml = "";
  if (ov.points && ov.points.length > 0) {
    pointsHtml = '<ul class="points">\n';
    for (const p of ov.points) {
      pointsHtml += '  <li>' + escapeHtml(p) + '</li>\n';
    }
    pointsHtml += '</ul>\n';
  }

  return `<div class="listening-structured-v1">
<h2>🎯 Pembahasan</h2>

<h3>📝 Soal</h3>
<p class="question-translation">${escapeHtml(ov.questionTranslation)}</p>

<h3>📋 Pilihan Jawaban</h3>
${optionsHtml}
<h3>✅ Jawaban Benar: ${row.correct_answer}</h3>

<h3>📖 Transkrip &amp; Terjemahan</h3>
<p class="translation-note">Transkrip dari rekaman audio ujian JLPT.</p>

<h3>💡 Alasan Jawaban Benar</h3>
<p class="rationale">${escapeHtml(ov.rationale)}</p>

${pointsHtml}</div>`;
}

function escapeHtml(text) {
  if (!text) return "";
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function loadEnvFiles() {
  const envFiles = [".env.local", ".env"];
  for (const f of envFiles) {
    try {
      const content = fs.readFileSync(f, "utf8");
      for (const line of content.split("\n")) {
        const m = line.match(/^([^#=]+)=(.*)/);
        if (m) {
          const key = m[1].trim();
          let val = m[2].trim();
          if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
            val = val.slice(1, -1);
          }
          process.env[key] = val;
        }
      }
    } catch {}
  }
}
