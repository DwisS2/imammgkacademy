/**
 * nihonez-translate-export.mjs
 *
 * Export batch soal JLPT yang pembahasannya (explanation) belum diterjemahkan
 * ke Bahasa Indonesia (explanation_id masih kosong), untuk diterjemahkan
 * (oleh LLM/manual) lalu diterapkan kembali via nihonez-translate-apply.mjs.
 *
 * DB adalah sumber kebenaran untuk resume: script ini selalu query ulang baris
 * yang explanation_id-nya masih kosong, jadi menjalankan export → apply berulang
 * kali otomatis melanjutkan dari yang belum selesai (idempotent by construction).
 *
 * Usage:
 *   node scripts/nihonez-translate-export.mjs
 *   node scripts/nihonez-translate-export.mjs --level=N5
 *   node scripts/nihonez-translate-export.mjs --batch-size=100
 *   node scripts/nihonez-translate-export.mjs --force   (re-export yang sudah diterjemahkan juga)
 *
 * Env vars:
 *   DATABASE_URL   PostgreSQL connection string
 */

import { readFile, writeFile, mkdir } from "node:fs/promises";

await loadEnvFile(".env");
await loadEnvFile(".env.local");

const args = parseArgs(process.argv.slice(2));
const LEVEL = args.level ? args.level.toUpperCase() : null;
const BATCH_SIZE = Number(args["batch-size"] ?? 100);
const FORCE = Boolean(args.force);
const OUT_DIR = "scripts/output/translation-batches";

if (!process.env.DATABASE_URL) {
  console.error("❌ Missing DATABASE_URL in .env / .env.local");
  process.exit(1);
}

const { default: postgres } = await import("postgres");
const sql = postgres(process.env.DATABASE_URL, { max: 1 });

const conditions = [sql`explanation is not null`, sql`explanation != ''`];
if (!FORCE) conditions.push(sql`(explanation_id is null or explanation_id = '')`);
if (LEVEL) conditions.push(sql`level = ${LEVEL}`);

const whereClause = conditions.reduce((acc, cond) => sql`${acc} and ${cond}`);

const rows = await sql`
  select id, level, section_name, question_number, question_text, options,
         correct_answer, explanation
  from nihonez_questions
  where ${whereClause}
  order by level, test_url, order_index
  limit ${BATCH_SIZE}
`;

if (rows.length === 0) {
  console.log(`✅ Tidak ada soal yang perlu diekspor (level: ${LEVEL ?? "semua"}, force: ${FORCE}).`);
  await sql.end();
  process.exit(0);
}

await mkdir(OUT_DIR, { recursive: true });
const ts = new Date().toISOString().replace(/[:.]/g, "-");
const outPath = `${OUT_DIR}/batch-${ts}${LEVEL ? `-${LEVEL}` : ""}.json`;

const batch = rows.map((row) => ({
  id: row.id,
  level: row.level,
  sectionName: row.section_name,
  questionNumber: row.question_number,
  questionText: row.question_text,
  options: row.options,
  correctAnswer: row.correct_answer,
  explanation: row.explanation,
  explanationId: null, // <-- isi field ini dengan hasil terjemahan Bahasa Indonesia
}));

await writeFile(outPath, `${JSON.stringify(batch, null, 2)}\n`, "utf8");

const [remaining] = await sql`
  select count(*) as count from nihonez_questions
  where explanation is not null and explanation != ''
    and (explanation_id is null or explanation_id = '')
`;

console.log(`📦 Exported ${rows.length} soal → ${outPath}`);
console.log(`   Sisa belum diterjemahkan (semua level): ${remaining.count}`);
console.log(`\n📖 Ikuti format Markdown di scripts/nihonez-translation-prompt.md saat mengisi "explanationId"`);
console.log(`   (heading "## ...", baris kosong antar bagian, satu opsi per baris) — supaya tidak perlu dinormalisasi lagi.`);
console.log(`\n💡 Isi field "explanationId" pada tiap item, lalu jalankan:`);
console.log(`   node scripts/nihonez-translate-apply.mjs ${outPath}`);

await sql.end();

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
