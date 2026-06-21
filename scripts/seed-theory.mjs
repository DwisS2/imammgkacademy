/**
 * Seeds theory_items from lib/jlpt/imported-theory.json into the database.
 * Usage: node scripts/seed-theory.mjs [--force]
 */
import fs from "node:fs";
import path from "node:path";
import postgres from "postgres";

const DEFAULT_DATABASE_URL = "postgresql://postgres:root@localhost:5432/kursus_jepang";
const BATCH_SIZE = 100;

function loadEnv() {
  const envPath = path.resolve(".env");
  if (!fs.existsSync(envPath)) return;
  const lines = fs.readFileSync(envPath, "utf8").split(/\r?\n/);
  for (const line of lines) {
    const match = line.match(/^\s*([A-Z_][A-Z0-9_]*)\s*=\s*(.*)\s*$/);
    if (!match || process.env[match[1]]) continue;
    process.env[match[1]] = match[2].trim().replace(/^["']|["']$/g, "");
  }
}

loadEnv();

const sql = postgres(process.env.DATABASE_URL ?? DEFAULT_DATABASE_URL);

function buildDataJsonb(item) {
  // Store all nested/optional fields in JSONB, excluding flat columns
  const {
    id, remoteId, source, sourceUrl, level, levelNumber,
    type, typeLabel, unit, itemId, title, reading, meaning, audioUrl,
    ...rest
  } = item;
  return rest;
}

async function seed() {
  console.log("🌱 Seeding theory_items from imported-theory.json...\n");

  const jsonPath = path.resolve("lib/jlpt/imported-theory.json");
  if (!fs.existsSync(jsonPath)) {
    console.error("❌ lib/jlpt/imported-theory.json not found.");
    process.exit(1);
  }

  console.log("📖 Loading JSON (this may take a moment for 58MB)...");
  const raw = JSON.parse(fs.readFileSync(jsonPath, "utf8"));

  const items = raw.filter(
    (item) =>
      item.id &&
      item.source === "migii" &&
      item.level &&
      Number.isInteger(item.levelNumber) &&
      item.type &&
      item.unit &&
      item.title
  );

  console.log(`   Found ${items.length} valid items.\n`);

  const existing = await sql`SELECT COUNT(*) AS count FROM theory_items`;
  if (Number(existing[0].count) > 0) {
    console.log(`⚠️  theory_items already has ${existing[0].count} rows.`);
    console.log("   Run with --force to truncate and re-seed.\n");
    if (!process.argv.includes("--force")) {
      await sql.end();
      return;
    }
    console.log("🗑️  --force detected — truncating theory_items...");
    await sql`TRUNCATE theory_overrides, theory_bookmarks, theory_unit_progress, theory_items RESTART IDENTITY CASCADE`;
    console.log("   Done.\n");
  }

  let inserted = 0;
  for (let i = 0; i < items.length; i += BATCH_SIZE) {
    const batch = items.slice(i, i + BATCH_SIZE);
    const values = batch.map((item) => ({
      id: item.id,
      remote_id: item.remoteId ?? null,
      source: item.source ?? "migii",
      source_url: item.sourceUrl ?? "",
      level: item.level,
      level_number: item.levelNumber,
      type: item.type,
      type_label: item.typeLabel ?? item.type,
      unit: item.unit,
      item_id: item.itemId ?? null,
      title: item.title,
      reading: item.reading ?? null,
      meaning: item.meaning ?? null,
      audio_url: item.audioUrl ?? null,
      data: JSON.stringify(buildDataJsonb(item)),
    }));

    await sql`
      INSERT INTO theory_items ${sql(values)}
      ON CONFLICT (id) DO NOTHING
    `;

    inserted += batch.length;
    if (inserted % 1000 === 0 || inserted === items.length) {
      process.stdout.write(`\r   Inserted ${inserted}/${items.length}...`);
    }
  }

  console.log(`\n\n✅ Done! Inserted ${items.length} theory items.`);
  await sql.end();
}

seed().catch((err) => {
  console.error("\n❌ Seed failed:", err);
  process.exit(1);
});
