/**
 * import-nihonez-to-db.mjs
 *
 * Import soal JLPT dari file JSON (output scraper) ke tabel nihonez_questions di DB.
 *
 * Usage:
 *   node scripts/import-nihonez-to-db.mjs
 *   NIHONEZ_LEVELS=N5 node scripts/import-nihonez-to-db.mjs
 *   NIHONEZ_DRY_RUN=1 node scripts/import-nihonez-to-db.mjs   (preview tanpa insert)
 *
 * Env vars:
 *   NIHONEZ_LEVELS     Comma-separated levels, default: N5,N4,N3,N2,N1
 *   NIHONEZ_DRY_RUN    Set "1" to preview without inserting
 *   NIHONEZ_UPSERT     Set "0" to skip existing (default: upsert)
 *   DATABASE_URL       PostgreSQL connection string
 */

import { readFile } from "node:fs/promises";

await loadEnvFile(".env");
await loadEnvFile(".env.local");

const LEVELS = listEnv("NIHONEZ_LEVELS", ["N5", "N4", "N3", "N2", "N1"]);
const DRY_RUN = process.env.NIHONEZ_DRY_RUN === "1";
const DO_UPSERT = process.env.NIHONEZ_UPSERT !== "0";
const INPUT_DIR = "scripts/output";

if (!DRY_RUN && !process.env.DATABASE_URL) {
  console.error("❌ Missing DATABASE_URL in .env / .env.local");
  process.exit(1);
}

// ─── Dynamic DB imports ──────────────────────────────────────────────────────
// Using dynamic import so the script works even without ts-node
const { default: postgres } = await import("postgres");

const client = DRY_RUN ? null : postgres(process.env.DATABASE_URL, { max: 1 });

// ─── Main ─────────────────────────────────────────────────────────────────────

console.log(`Nihonez → DB Import`);
console.log(`Mode: ${DRY_RUN ? "DRY RUN (no DB writes)" : "LIVE"} | Upsert: ${DO_UPSERT}`);
console.log(`Levels: ${LEVELS.join(", ")}\n`);

let totalInserted = 0;
let totalSkipped = 0;
let totalErrors = 0;

for (const level of LEVELS) {
  const inputPath = `${INPUT_DIR}/nihonez-${level.toLowerCase()}.json`;
  console.log(`\n📂 Loading ${inputPath}...`);

  let questions;
  try {
    const content = await readFile(inputPath, "utf8");
    questions = JSON.parse(content);
    if (!Array.isArray(questions)) throw new Error("Not an array");
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    console.warn(`  ⚠️  Could not read ${inputPath}: ${msg}. Skipping level ${level}.`);
    continue;
  }

  console.log(`  Found ${questions.length} questions for ${level}`);

  let inserted = 0;
  let skipped = 0;
  let errors = 0;

  for (const q of questions) {
    // Validate required fields
    if (
      !q.id || !q.testName || !q.questionText || !q.sectionName || !q.testUrl ||
      q.level !== level || !Array.isArray(q.options) || q.options.length < 2 ||
      !/^[A-D]$/i.test(q.correctAnswer || "")
    ) {
      console.warn(`  ⚠️  Skipping invalid question: ${q.id || "(no id)"} — missing required fields`);
      skipped++;
      totalSkipped++;
      continue;
    }

    if (DRY_RUN) {
      console.log(`  [DRY] Would insert: ${q.id} | ${q.sectionName} | Q${q.questionNumber} | "${q.questionText.slice(0, 60)}..."`);
      inserted++;
      totalInserted++;
      continue;
    }

    try {
      const row = {
        id: q.id,
        testName: q.testName || "Unknown Test",
        testUrl: q.testUrl,
        level: q.level,
        sectionName: q.sectionName || "General",
        questionNumber: q.questionNumber || null,
        questionText: q.questionText,
        options: q.options,
        correctAnswer: q.correctAnswer,
        explanation: q.explanation || null,
        imageUrls: q.imageUrls || null,
        audioUrl: q.audioUrl || null,
        status: "imported",
        scrapedAt: q.scrapedAt ? new Date(q.scrapedAt) : new Date(),
      };

      if (DO_UPSERT) {
        await client`
          INSERT INTO nihonez_questions (
            id, test_name, test_url, level, section_name, question_number,
            question_text, options, correct_answer, explanation, image_urls,
            audio_url, status, scraped_at
          ) VALUES (
            ${row.id}, ${row.testName}, ${row.testUrl}, ${row.level},
            ${row.sectionName}, ${row.questionNumber}, ${row.questionText},
            ${client.json(row.options)}, ${row.correctAnswer}, ${row.explanation},
            ${row.imageUrls ? client.json(row.imageUrls) : null}, ${row.audioUrl},
            ${row.status}, ${row.scrapedAt}
          )
          ON CONFLICT (id) DO UPDATE SET
            test_name = EXCLUDED.test_name, test_url = EXCLUDED.test_url,
            level = EXCLUDED.level, section_name = EXCLUDED.section_name,
            question_number = EXCLUDED.question_number,
            question_text = EXCLUDED.question_text, options = EXCLUDED.options,
            correct_answer = EXCLUDED.correct_answer,
            explanation = EXCLUDED.explanation, image_urls = EXCLUDED.image_urls,
            audio_url = EXCLUDED.audio_url, scraped_at = EXCLUDED.scraped_at
        `;
      } else {
        await client`
          INSERT INTO nihonez_questions (
            id, test_name, test_url, level, section_name, question_number,
            question_text, options, correct_answer, explanation, image_urls,
            audio_url, status, scraped_at
          ) VALUES (
            ${row.id}, ${row.testName}, ${row.testUrl}, ${row.level},
            ${row.sectionName}, ${row.questionNumber}, ${row.questionText},
            ${client.json(row.options)}, ${row.correctAnswer}, ${row.explanation},
            ${row.imageUrls ? client.json(row.imageUrls) : null}, ${row.audioUrl},
            ${row.status}, ${row.scrapedAt}
          ) ON CONFLICT (id) DO NOTHING
        `;
      }

      inserted++;
      totalInserted++;
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      console.error(`  ❌ Error inserting ${q.id}: ${msg}`);
      errors++;
      totalErrors++;
    }
  }

  console.log(`  ${level}: ✅ ${inserted} inserted | ⏭ ${skipped} skipped | ❌ ${errors} errors`);
}

console.log(`\n═══════════════════════════════════════`);
console.log(`Total: ✅ ${totalInserted} inserted | ⏭ ${totalSkipped} skipped | ❌ ${totalErrors} errors`);

if (DRY_RUN) {
  console.log(`\n💡 Run without NIHONEZ_DRY_RUN=1 to actually insert into DB.`);
}

if (client) await client.end();
if (totalErrors > 0) process.exitCode = 1;

// ─── Helpers ──────────────────────────────────────────────────────────────────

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

function listEnv(name, fallback) {
  const raw = process.env[name];
  if (!raw) return fallback;
  return raw.split(",").map((v) => v.trim()).filter(Boolean);
}
