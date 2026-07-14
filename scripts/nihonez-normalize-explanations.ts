/**
 * nihonez-normalize-explanations.ts
 *
 * Fixes the *formatting* of already-translated `explanation_id` values —
 * turns "**Heading** run-on paragraph **Heading** more text 1. opt 2. opt"
 * into clean Markdown with real `## Heading` sections and one option per
 * line — WITHOUT retranslating anything or touching the Japanese text.
 *
 * Skips rows that are already real HTML (listening-section transcripts,
 * admin-authored content) since those don't have the run-on-paragraph
 * problem this script targets, and skips rows already well-formatted.
 *
 * Usage:
 *   npx tsx scripts/nihonez-normalize-explanations.ts --level=N5 --dry-run
 *   npx tsx scripts/nihonez-normalize-explanations.ts --level=N5
 *   npx tsx scripts/nihonez-normalize-explanations.ts          (all levels)
 *
 * Env vars:
 *   DATABASE_URL   PostgreSQL connection string
 */

import { readFile, writeFile, mkdir } from "node:fs/promises";
import { isHtmlContent, normalizeExplanationMarkdown } from "../lib/jlpt/explanation-format";

async function main() {
  await loadEnvFile(".env");
  await loadEnvFile(".env.local");

  const args = parseArgs(process.argv.slice(2));
  const LEVEL = args.level ? String(args.level).toUpperCase() : null;
  const DRY_RUN = Boolean(args["dry-run"]);
  const REPORT_DIR = "scripts/output/translation-reports";

  if (!process.env.DATABASE_URL) {
    console.error("❌ Missing DATABASE_URL in .env / .env.local");
    process.exit(1);
  }

  const { default: postgres } = await import("postgres");
  const sql = postgres(process.env.DATABASE_URL!, { max: 1 });

  const conditions = [sql`explanation_id is not null`, sql`explanation_id != ''`];
  if (LEVEL) conditions.push(sql`level = ${LEVEL}`);
  const whereClause = conditions.reduce((acc, cond) => sql`${acc} and ${cond}`);

  const rows = await sql<{ id: string; level: string; explanation_id: string }[]>`
    select id, level, explanation_id from nihonez_questions where ${whereClause} order by level, test_url, order_index
  `;

  console.log(`\n🧹 Memeriksa format ${rows.length} pembahasan (level: ${LEVEL ?? "semua"})`);
  console.log(`Mode: ${DRY_RUN ? "DRY RUN" : "LIVE"}\n`);

  let alreadyOk = 0;
  let skippedHtml = 0;
  let normalized = 0;
  let failed = 0;
  const examples: { id: string; before: string; after: string }[] = [];
  const failedLog: { id: string; reason: string }[] = [];

  for (const [index, row] of rows.entries()) {
    const progress = `${index + 1} / ${rows.length}`;
    const original = row.explanation_id;

    if (isHtmlContent(original)) {
      skippedHtml++;
      continue;
    }

    let normalizedText: string;
    try {
      normalizedText = normalizeExplanationMarkdown(original);
    } catch (err) {
      failed++;
      failedLog.push({ id: row.id, reason: err instanceof Error ? err.message : String(err) });
      console.log(`  ${progress} ❌ gagal (${row.id})`);
      continue;
    }

    if (normalizedText === original) {
      alreadyOk++;
      continue;
    }

    // Never let normalization change the Japanese content itself — only
    // whitespace/heading/list structure should differ. Guard by comparing
    // with all whitespace and markdown structural chars stripped out.
    const strip = (text: string) => text.replace(/[\s#*\-.、]/g, "");
    if (strip(normalizedText) !== strip(original)) {
      failed++;
      failedLog.push({ id: row.id, reason: "content mismatch after normalization — skipped for safety" });
      console.log(`  ${progress} ❌ dilewati demi keamanan (${row.id}) — isi berubah setelah normalisasi`);
      continue;
    }

    if (examples.length < 5) examples.push({ id: row.id, before: original, after: normalizedText });

    if (DRY_RUN) {
      normalized++;
      console.log(`  ${progress} [DRY] would normalize: ${row.id}`);
      continue;
    }

    await sql`update nihonez_questions set explanation_id = ${normalizedText} where id = ${row.id}`;
    normalized++;
    console.log(`  ${progress} ✅ normalized: ${row.id}`);
  }

  console.log(`\n════════════════════════════════════════════`);
  console.log(`✅ Dinormalisasi: ${normalized} | ⏭ Sudah rapi: ${alreadyOk} | ⏭ HTML (dilewati): ${skippedHtml} | ❌ Gagal: ${failed}`);

  if (examples.length > 0) {
    console.log(`\n📋 Contoh before/after:`);
    for (const example of examples.slice(0, 2)) {
      console.log(`\n--- ${example.id} ---`);
      console.log("BEFORE:", example.before.slice(0, 200));
      console.log("AFTER: ", example.after.slice(0, 200).replace(/\n/g, "\\n"));
    }
  }

  await mkdir(REPORT_DIR, { recursive: true });
  const ts = new Date().toISOString().replace(/[:.]/g, "-");
  const reportPath = `${REPORT_DIR}/normalize-${ts}.json`;
  await writeFile(reportPath, JSON.stringify({ level: LEVEL, dryRun: DRY_RUN, normalized, alreadyOk, skippedHtml, failed, examples, failedLog }, null, 2), "utf8");
  console.log(`\n📄 Laporan disimpan: ${reportPath}`);

  await sql.end();
  if (failed > 0) process.exitCode = 1;
}

function parseArgs(argv: string[]): Record<string, string | boolean> {
  const result: Record<string, string | boolean> = {};
  for (const arg of argv) {
    if (arg.startsWith("--")) {
      const [key, value] = arg.slice(2).split("=");
      result[key] = value === undefined ? true : value;
    }
  }
  return result;
}

async function loadEnvFile(path: string) {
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

main().catch((err) => {
  console.error("❌ Normalize failed:", err);
  process.exit(1);
});
