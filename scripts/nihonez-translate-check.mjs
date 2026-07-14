/**
 * nihonez-translate-check.mjs
 *
 * Quality check untuk hasil translasi explanation_id pada nihonez_questions.
 * Mendeteksi:
 *   - masih ada paragraf berbahasa Inggris yang dominan (heuristik stopword)
 *   - hasil kosong / whitespace saja
 *   - kemungkinan terpotong (tidak diakhiri tanda baca, panjang jauh < original)
 *   - formatting rusak (jumlah heading **bold** jauh berbeda dari original)
 *   - karakter Jepang yang hilang dari original (harusnya tetap ada, tidak diterjemahkan)
 *
 * Usage:
 *   node scripts/nihonez-translate-check.mjs
 *   node scripts/nihonez-translate-check.mjs --level=N5
 *   node scripts/nihonez-translate-check.mjs --sample=100   (ambil sample acak untuk audit manual)
 *
 * Env vars:
 *   DATABASE_URL   PostgreSQL connection string
 */

import { readFile, writeFile, mkdir } from "node:fs/promises";

await loadEnvFile(".env");
await loadEnvFile(".env.local");

const args = parseArgs(process.argv.slice(2));
const LEVEL = args.level ? args.level.toUpperCase() : null;
const SAMPLE = args.sample ? Number(args.sample) : null;
const REPORT_DIR = "scripts/output/translation-reports";

if (!process.env.DATABASE_URL) {
  console.error("❌ Missing DATABASE_URL in .env / .env.local");
  process.exit(1);
}

const { default: postgres } = await import("postgres");
const sql = postgres(process.env.DATABASE_URL, { max: 1 });

const conditions = [sql`explanation_id is not null`, sql`explanation_id != ''`];
if (LEVEL) conditions.push(sql`level = ${LEVEL}`);
const whereClause = conditions.reduce((acc, cond) => sql`${acc} and ${cond}`);

const orderClause = SAMPLE ? sql`order by random()` : sql`order by level, test_url, order_index`;
const limitClause = SAMPLE ? sql`limit ${SAMPLE}` : sql``;

const rows = await sql`
  select id, level, explanation, explanation_id
  from nihonez_questions
  where ${whereClause}
  ${orderClause}
  ${limitClause}
`;

console.log(`\n🔍 Memeriksa ${rows.length} pembahasan yang sudah diterjemahkan (level: ${LEVEL ?? "semua"})\n`);

const issues = { empty: [], englishLeftover: [], possiblyTruncated: [], formattingMismatch: [], missingJapanese: [] };
let ok = 0;

const ENGLISH_STOPWORDS = /\b(the|is|are|was|were|correct|answer|means|because|incorrect|explanation|question|translation)\b/gi;
const INDONESIAN_STOPWORDS = /\b(yang|adalah|dengan|karena|jawaban|benar|salah|berarti|pembahasan|soal|terjemahan|artinya)\b/gi;

for (const row of rows) {
  const original = row.explanation ?? "";
  const translated = row.explanation_id ?? "";
  const problems = [];

  if (!translated.trim()) {
    problems.push("empty");
    issues.empty.push(row.id);
  } else {
    const enHits = (translated.match(ENGLISH_STOPWORDS) || []).length;
    const idHits = (translated.match(INDONESIAN_STOPWORDS) || []).length;
    if (enHits > 3 && enHits > idHits) {
      problems.push("englishLeftover");
      issues.englishLeftover.push({ id: row.id, enHits, idHits });
    }

    if (translated.length < original.length * 0.4) {
      problems.push("possiblyTruncated");
      issues.possiblyTruncated.push({ id: row.id, originalLen: original.length, translatedLen: translated.length });
    }

    const originalHeadings = (original.match(/\*\*[^*]+\*\*/g) || []).length;
    // Translated text may use real Markdown headings (## ...) after normalization,
    // not just bold markers, so count both styles before comparing.
    const translatedHeadings = (translated.match(/\*\*[^*]+\*\*/g) || []).length + (translated.match(/^#{2,3}\s+.+$/gm) || []).length;
    if (originalHeadings > 0 && Math.abs(originalHeadings - translatedHeadings) > 1) {
      problems.push("formattingMismatch");
      issues.formattingMismatch.push({ id: row.id, originalHeadings, translatedHeadings });
    }

    const originalJapanese = (original.match(/[぀-ヿ一-龯]/g) || []).length;
    const translatedJapanese = (translated.match(/[぀-ヿ一-龯]/g) || []).length;
    if (originalJapanese > 3 && translatedJapanese < originalJapanese * 0.5) {
      problems.push("missingJapanese");
      issues.missingJapanese.push({ id: row.id, originalJapanese, translatedJapanese });
    }
  }

  if (problems.length === 0) ok++;
}

console.log(`✅ OK: ${ok} / ${rows.length}`);
console.log(`❌ Kosong: ${issues.empty.length}`);
console.log(`❌ Masih ada Bahasa Inggris dominan: ${issues.englishLeftover.length}`);
console.log(`⚠️  Kemungkinan terpotong: ${issues.possiblyTruncated.length}`);
console.log(`⚠️  Formatting heading tidak cocok: ${issues.formattingMismatch.length}`);
console.log(`⚠️  Karakter Jepang hilang: ${issues.missingJapanese.length}`);

await mkdir(REPORT_DIR, { recursive: true });
const ts = new Date().toISOString().replace(/[:.]/g, "-");
const reportPath = `${REPORT_DIR}/quality-check-${ts}.json`;
await writeFile(reportPath, JSON.stringify({ checked: rows.length, ok, issues }, null, 2), "utf8");
console.log(`\n📄 Laporan disimpan: ${reportPath}`);

await sql.end();

const totalIssues = issues.empty.length + issues.englishLeftover.length + issues.possiblyTruncated.length + issues.formattingMismatch.length + issues.missingJapanese.length;
if (totalIssues > 0) process.exitCode = 1;

// ─── Helpers ──────────────────────────────────────────────────────────────────

function parseArgs(argv) {
  const result = {};
  for (const arg of argv) {
    if (arg.startsWith("--")) {
      const [key, value] = arg.slice(2).split("=");
      result[key] = value === undefined ? true : value;
    }
  }
  return result;
}

async function loadEnvFile(path) {
  try {
    const content = await readFile(path, "utf8");
    for (const line of content.split(/\r?\n/)) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith("#") || !trimmed.includes("=")) continue;
      const [key, ...valueParts] = trimmed.split("=");
      const k = key.trim();
      if (k && !process.env[k]) {
        process.env[k] = valueParts.join("=").replace(/^["']|["']$/g, "").trim();
      }
    }
  } catch {
    // optional
  }
}
