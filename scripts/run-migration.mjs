import fs from "node:fs";
import path from "node:path";
import postgres from "postgres";

const DEFAULT_DATABASE_URL = "postgresql://postgres:root@localhost:5432/kursus_jepang";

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

const sqlFile = process.argv[2];
if (!sqlFile) {
  console.error("Usage: node scripts/run-migration.mjs <sql-file>");
  process.exit(1);
}

const sqlContent = fs.readFileSync(path.resolve(sqlFile), "utf8");
const statements = sqlContent
  .split("--> statement-breakpoint")
  .map((s) => s.trim())
  .filter(Boolean);

const sql = postgres(process.env.DATABASE_URL ?? DEFAULT_DATABASE_URL);

async function run() {
  console.log(`Running ${statements.length} statements from ${sqlFile}...\n`);
  for (let i = 0; i < statements.length; i++) {
    const stmt = statements[i];
    try {
      await sql.unsafe(stmt);
      console.log(`  [${i + 1}/${statements.length}] ✓`);
    } catch (err) {
      if (err.message?.includes("already exists")) {
        console.log(`  [${i + 1}/${statements.length}] ⚠ already exists, skipping`);
      } else {
        console.error(`  [${i + 1}/${statements.length}] ✗ ${err.message}`);
        throw err;
      }
    }
  }
  console.log("\n✅ Migration done.");
  await sql.end();
}

run().catch((err) => {
  console.error("❌ Migration failed:", err);
  process.exit(1);
});
