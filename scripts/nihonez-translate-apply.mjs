/**
 * nihonez-translate-apply.mjs
 *
 * Menerapkan hasil terjemahan Bahasa Indonesia (field `explanationId` pada tiap
 * item batch, diisi oleh LLM/manual) ke kolom nihonez_questions.explanation_id.
 *
 * Tidak pernah menimpa kolom `explanation` asli (Bahasa Inggris) — hanya menulis
 * ke explanation_id + kolom tracking (explanation_translated_at,
 * explanation_translation_version, explanation_translation_provider).
 *
 * Idempotent: baris yang sudah punya explanation_id dilewati kecuali --force.
 *
 * Usage:
 *   node scripts/nihonez-translate-apply.mjs scripts/output/translation-batches/batch-xxx.json
 *   node scripts/nihonez-translate-apply.mjs <file> --force
 *   node scripts/nihonez-translate-apply.mjs <file> --dry-run
 *   node scripts/nihonez-translate-apply.mjs <file> --provider=claude-sonnet-5-manual --version=v1
 *
 * Env vars:
 *   DATABASE_URL   PostgreSQL connection string
 */

import { readFile, writeFile, mkdir } from "node:fs/promises";

await loadEnvFile(".env");
await loadEnvFile(".env.local");

const args = parseArgs(process.argv.slice(2));
const filePath = process.argv[2] && !process.argv[2].startsWith("--") ? process.argv[2] : args.file;
const FORCE = Boolean(args.force);
const DRY_RUN = Boolean(args["dry-run"]);
const PROVIDER = args.provider ?? "claude-sonnet-5-manual";
const VERSION = args.version ?? "v1";
const REPORT_DIR = "scripts/output/translation-reports";

if (!filePath) {
  console.error("Usage: node scripts/nihonez-translate-apply.mjs <batch-file.json> [--force] [--dry-run]");
  process.exit(1);
}

if (!DRY_RUN && !process.env.DATABASE_URL) {
  console.error("❌ Missing DATABASE_URL in .env / .env.local");
  process.exit(1);
}

let batch;
try {
  batch = JSON.parse(await readFile(filePath, "utf8"));
  if (!Array.isArray(batch)) throw new Error("Batch file must be a JSON array");
} catch (err) {
  console.error(`❌ Gagal membaca ${filePath}: ${err.message}`);
  process.exit(1);
}

const { default: postgres } = await import("postgres");
const sql = DRY_RUN ? null : postgres(process.env.DATABASE_URL, { max: 1 });

const stats = { success: 0, failed: 0, skipped: 0, alreadyTranslated: 0 };
const log = { success: [], failed: [], skipped: [], alreadyTranslated: [] };

console.log(`\n📥 Menerapkan ${batch.length} terjemahan dari ${filePath}`);
console.log(`Mode: ${DRY_RUN ? "DRY RUN" : "LIVE"} | Force: ${FORCE} | Provider: ${PROVIDER} | Version: ${VERSION}\n`);

for (const [index, item] of batch.entries()) {
  const progress = `${index + 1} / ${batch.length}`;

  if (!item.id) {
    stats.failed++;
    log.failed.push({ index, reason: "Missing id" });
    console.log(`  ${progress} ❌ gagal (item tanpa id)`);
    continue;
  }

  const translated = typeof item.explanationId === "string" ? item.explanationId.trim() : "";

  if (!translated) {
    stats.skipped++;
    log.skipped.push({ id: item.id, reason: "explanationId kosong / belum diisi" });
    console.log(`  ${progress} ⏭ dilewati (${item.id}) — explanationId belum diisi`);
    continue;
  }

  if (DRY_RUN) {
    stats.success++;
    log.success.push({ id: item.id, preview: translated.slice(0, 60) });
    console.log(`  ${progress} [DRY] would translate: ${item.id}`);
    continue;
  }

  try {
    const result = await sql`
      UPDATE nihonez_questions SET
        explanation_id = ${translated},
        explanation_translated_at = NOW(),
        explanation_translation_version = ${VERSION},
        explanation_translation_provider = ${PROVIDER}
      WHERE id = ${item.id}
        AND (${FORCE} OR explanation_id IS NULL OR explanation_id = '')
    `;

    if (result.count > 0) {
      stats.success++;
      log.success.push({ id: item.id, preview: translated.slice(0, 60) });
      console.log(`  ${progress} ✅ translated: ${item.id}`);
    } else {
      stats.alreadyTranslated++;
      log.alreadyTranslated.push({ id: item.id });
      console.log(`  ${progress} ⏭ sudah diterjemahkan sebelumnya: ${item.id}`);
    }
  } catch (err) {
    stats.failed++;
    log.failed.push({ id: item.id, reason: err.message });
    console.log(`  ${progress} ❌ gagal (${item.id}): ${err.message}`);
  }
}

console.log(`\n════════════════════════════════════════════`);
console.log(`✅ success: ${stats.success} | ⏭ skipped: ${stats.skipped} | ⏭ already translated: ${stats.alreadyTranslated} | ❌ failed: ${stats.failed}`);

await mkdir(REPORT_DIR, { recursive: true });
const ts = new Date().toISOString().replace(/[:.]/g, "-");
const reportPath = `${REPORT_DIR}/apply-${ts}.json`;
await writeFile(reportPath, JSON.stringify({ file: filePath, stats, ...log }, null, 2), "utf8");
console.log(`📄 Log disimpan: ${reportPath}`);

if (sql) await sql.end();
if (stats.failed > 0) process.exitCode = 1;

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
