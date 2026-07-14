/**
 * import-nihonez-to-db.mjs
 *
 * Import soal JLPT dari file JSON (output scraper) ke tabel nihonez_questions di DB.
 *
 * Usage:
 *   node scripts/import-nihonez-to-db.mjs
 *   NIHONEZ_LEVELS=N5 node scripts/import-nihonez-to-db.mjs
 *   NIHONEZ_DRY_RUN=1 node scripts/import-nihonez-to-db.mjs   (preview tanpa insert)
 *   NIHONEZ_ONLY_MISSING=1 node scripts/import-nihonez-to-db.mjs   (hanya update kolom explanation)
 *   NIHONEZ_ONLY_MISSING=1 NIHONEZ_FORCE=1 node scripts/import-nihonez-to-db.mjs   (timpa explanation yang sudah ada)
 *
 * Env vars:
 *   NIHONEZ_LEVELS       Comma-separated levels, default: N5,N4,N3,N2,N1
 *   NIHONEZ_DRY_RUN      Set "1" to preview without inserting
 *   NIHONEZ_UPSERT       Set "0" to skip existing (default: upsert)
 *   NIHONEZ_ONLY_MISSING Set "1" untuk hanya update kolom explanation/explanation_source/
 *                        explanation_scraped_at/explanation_status, tanpa menyentuh data soal lain
 *   NIHONEZ_FORCE        Set "1" untuk menimpa explanation yang sudah ada (hanya berlaku dengan ONLY_MISSING)
 *   DATABASE_URL         PostgreSQL connection string
 */

import { readFile } from "node:fs/promises";

await loadEnvFile(".env");
await loadEnvFile(".env.local");

const LEVELS = listEnv("NIHONEZ_LEVELS", ["N5", "N4", "N3", "N2", "N1"]);
const DRY_RUN = process.env.NIHONEZ_DRY_RUN === "1";
const DO_UPSERT = process.env.NIHONEZ_UPSERT !== "0";
const ONLY_MISSING = process.env.NIHONEZ_ONLY_MISSING === "1";
const FORCE = process.env.NIHONEZ_FORCE === "1";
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
console.log(`Mode: ${DRY_RUN ? "DRY RUN (no DB writes)" : "LIVE"} | Upsert: ${DO_UPSERT} | Only missing: ${ONLY_MISSING} | Force: ${FORCE}`);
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

  const tests = [...new Map(questions.map((question) => [question.testUrl, question])).values()];
  if (!DRY_RUN) {
    for (const [testIndex, test] of tests.entries()) {
      const examId = examIdFromUrl(test.testUrl);
      const durations = defaultSectionDurations(level);
      const activeCount = questions.filter(
        (question) => question.testUrl === test.testUrl && new Set(question.options).size === question.options.length,
      ).length;
      await client`
        INSERT INTO jlpt_mock_exams (
          id, title, source_url, level, status, section_durations,
          question_count, order_index, updated_at
        ) VALUES (
          ${examId}, ${test.testName}, ${test.testUrl}, ${level}, 'published',
          ${client.json(durations)}, ${activeCount}, ${testIndex}, NOW()
        )
        ON CONFLICT (id) DO UPDATE SET
          title = EXCLUDED.title,
          level = EXCLUDED.level,
          section_durations = EXCLUDED.section_durations,
          question_count = EXCLUDED.question_count,
          order_index = EXCLUDED.order_index,
          updated_at = NOW()
      `;
    }
  }

  let inserted = 0;
  let skipped = 0;
  let errors = 0;

  for (const [orderIndex, q] of questions.entries()) {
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
        questionHtml: q.questionHtml || null,
        options: q.options,
        optionsHtml: q.optionsHtml || null,
        correctAnswer: q.correctAnswer,
        explanation: q.explanation || null,
        imageUrls: q.imageUrls || null,
        audioUrl: q.audioUrl || null,
        status: new Set(q.options).size === q.options.length ? "published" : "reviewed",
        scrapedAt: q.scrapedAt ? new Date(q.scrapedAt) : new Date(),
        sectionCode: sectionCodeFor(q.level, q.sectionName),
        orderIndex,
        passageHtml: q.passageHtml || null,
        subsectionName: q.subsectionName || null,
        subsectionOrder: q.subsectionOrder ?? null,
        sourceImageUrls: q.sourceImageUrls || q.imageUrls || null,
        sourceAudioUrl: q.sourceAudioUrl || q.audioUrl || null,
        explanationSource: q.explanationSource || null,
        explanationScrapedAt: q.explanationScrapedAt ? new Date(q.explanationScrapedAt) : null,
        explanationStatus: q.explanationStatus || (q.explanation ? "scraped" : "missing"),
      };

      if (ONLY_MISSING) {
        if (!row.explanation && !q.explanationStatus) {
          skipped++;
          totalSkipped++;
          continue;
        }
        const result = await client`
          UPDATE nihonez_questions SET
            explanation = COALESCE(NULLIF(${row.explanation}, ''), explanation),
            explanation_source = COALESCE(${row.explanationSource}, explanation_source),
            explanation_scraped_at = COALESCE(${row.explanationScrapedAt}, explanation_scraped_at),
            explanation_status = ${row.explanationStatus}
          WHERE id = ${row.id}
            AND (${FORCE} OR explanation IS NULL OR explanation = '' OR explanation_status IN ('missing', 'unavailable'))
        `;
        if (result.count > 0) {
          inserted++;
          totalInserted++;
        } else {
          skipped++;
          totalSkipped++;
        }
        continue;
      }

      if (DO_UPSERT) {
        await client`
          INSERT INTO nihonez_questions (
            id, test_name, test_url, level, section_name, question_number,
            question_text, options, correct_answer, explanation, image_urls,
            audio_url, status, scraped_at, section_code, order_index,
            source_image_urls, source_audio_url, question_html, options_html,
            passage_html, subsection_name, subsection_order
          ) VALUES (
            ${row.id}, ${row.testName}, ${row.testUrl}, ${row.level},
            ${row.sectionName}, ${row.questionNumber}, ${row.questionText},
            ${client.json(row.options)}, ${row.correctAnswer}, ${row.explanation},
            ${row.imageUrls ? client.json(row.imageUrls) : null}, ${row.audioUrl},
            ${row.status}, ${row.scrapedAt}, ${row.sectionCode}, ${row.orderIndex},
            ${row.sourceImageUrls ? client.json(row.sourceImageUrls) : null}, ${row.sourceAudioUrl},
            ${row.questionHtml}, ${row.optionsHtml ? client.json(row.optionsHtml) : null},
            ${row.passageHtml}, ${row.subsectionName}, ${row.subsectionOrder}
          )
          ON CONFLICT (id) DO UPDATE SET
            test_name = EXCLUDED.test_name, test_url = EXCLUDED.test_url,
            level = EXCLUDED.level, section_name = EXCLUDED.section_name,
            question_number = EXCLUDED.question_number,
            question_text = EXCLUDED.question_text, options = EXCLUDED.options,
            correct_answer = EXCLUDED.correct_answer,
            explanation = EXCLUDED.explanation, image_urls = EXCLUDED.image_urls,
            audio_url = EXCLUDED.audio_url, scraped_at = EXCLUDED.scraped_at,
            section_code = EXCLUDED.section_code, order_index = EXCLUDED.order_index,
            source_image_urls = EXCLUDED.source_image_urls,
            source_audio_url = EXCLUDED.source_audio_url,
            question_html = EXCLUDED.question_html,
            options_html = EXCLUDED.options_html,
            passage_html = EXCLUDED.passage_html,
            subsection_name = EXCLUDED.subsection_name,
            subsection_order = EXCLUDED.subsection_order,
            status = EXCLUDED.status
        `;
      } else {
        await client`
          INSERT INTO nihonez_questions (
            id, test_name, test_url, level, section_name, question_number,
            question_text, options, correct_answer, explanation, image_urls,
            audio_url, status, scraped_at, section_code, order_index,
            source_image_urls, source_audio_url, question_html, options_html,
            passage_html, subsection_name, subsection_order
          ) VALUES (
            ${row.id}, ${row.testName}, ${row.testUrl}, ${row.level},
            ${row.sectionName}, ${row.questionNumber}, ${row.questionText},
            ${client.json(row.options)}, ${row.correctAnswer}, ${row.explanation},
            ${row.imageUrls ? client.json(row.imageUrls) : null}, ${row.audioUrl},
            ${row.status}, ${row.scrapedAt}, ${row.sectionCode}, ${row.orderIndex},
            ${row.sourceImageUrls ? client.json(row.sourceImageUrls) : null}, ${row.sourceAudioUrl},
            ${row.questionHtml}, ${row.optionsHtml ? client.json(row.optionsHtml) : null},
            ${row.passageHtml}, ${row.subsectionName}, ${row.subsectionOrder}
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

function examIdFromUrl(url) {
  return url.split("/").filter(Boolean).pop();
}

function sectionCodeFor(level, sectionName) {
  if (/listening/i.test(sectionName)) return "listening";
  if (level === "N1" || level === "N2") return "language_reading";
  if (/vocabulary/i.test(sectionName)) return "vocabulary";
  return "grammar_reading";
}

function defaultSectionDurations(level) {
  return {
    N1: { language_reading: 110 * 60, listening: 55 * 60 },
    N2: { language_reading: 105 * 60, listening: 50 * 60 },
    N3: { vocabulary: 30 * 60, grammar_reading: 70 * 60, listening: 40 * 60 },
    N4: { vocabulary: 25 * 60, grammar_reading: 55 * 60, listening: 35 * 60 },
    N5: { vocabulary: 20 * 60, grammar_reading: 40 * 60, listening: 30 * 60 },
  }[level];
}
