import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import postgres from "postgres";
import { loadEnvConfig } from "@next/env";

type JournalEntry = {
  idx: number;
  when: number;
  tag: string;
};

type MigrationRecord = {
  tag: string;
  hash: string;
  createdAt: number;
};

const root = process.cwd();
loadEnvConfig(root);

const apply = process.argv.includes("--apply");
const connectionString = process.env.DATABASE_URL || "postgresql://postgres:root@localhost:5432/kursus_jepang";
const migrationsDir = path.join(root, "drizzle");
const journalPath = path.join(migrationsDir, "meta", "_journal.json");

function readJournal() {
  const journal = JSON.parse(fs.readFileSync(journalPath, "utf8")) as { entries: JournalEntry[] };
  return journal.entries.map<MigrationRecord>((entry) => {
    const sqlPath = path.join(migrationsDir, `${entry.tag}.sql`);
    const sql = fs.readFileSync(sqlPath, "utf8");
    return {
      tag: entry.tag,
      hash: crypto.createHash("sha256").update(sql).digest("hex"),
      createdAt: entry.when,
    };
  });
}

const requiredSchemaMarkers = [
  ["users", "id"],
  ["questions", "id"],
  ["session_questions", "question_id"],
  ["user_answers", "answer_changed_count"],
  ["tryout_sessions", "attempt_number"],
  ["nihonez_questions", "explanation_status"],
  ["mogi_questions", "is_archived"],
  ["mogi_user_answers", "question_id"],
] as const;

async function main() {
  const sql = postgres(connectionString, { prepare: false });
  const migrations = readJournal();

  await sql`CREATE SCHEMA IF NOT EXISTS drizzle`;
  await sql`
    CREATE TABLE IF NOT EXISTS drizzle.__drizzle_migrations (
      id SERIAL PRIMARY KEY,
      hash text NOT NULL,
      created_at bigint
    )
  `;

  const publicTables = await sql<{ count: number }[]>`
    SELECT count(*)::int AS count
    FROM information_schema.tables
    WHERE table_schema = 'public'
  `;
  const ledgerRows = await sql<{ hash: string; created_at: string | number | null }[]>`
    SELECT hash, created_at
    FROM drizzle.__drizzle_migrations
    ORDER BY created_at, id
  `;
  const requiredTables = Array.from(new Set(requiredSchemaMarkers.map(([table]) => table)));
  const markerRows = await sql<{ table_name: string; column_name: string }[]>`
    SELECT table_name, column_name
    FROM information_schema.columns
    WHERE table_schema = 'public'
      AND table_name IN ${sql(requiredTables)}
  `;

  const markerSet = new Set(markerRows.map((row) => `${row.table_name}.${row.column_name}`));
  const missingMarkers = requiredSchemaMarkers
    .map(([table, column]) => `${table}.${column}`)
    .filter((marker) => !markerSet.has(marker));

  const existingHashes = new Set(ledgerRows.map((row) => row.hash));
  const missingLedger = migrations.filter((migration) => !existingHashes.has(migration.hash));
  const latestLedgerTime = Math.max(0, ...ledgerRows.map((row) => Number(row.created_at ?? 0)));

  console.log(JSON.stringify({
    mode: apply ? "apply" : "dry-run",
    publicTableCount: publicTables[0]?.count ?? 0,
    ledgerCount: ledgerRows.length,
    journalCount: migrations.length,
    latestLedgerTime,
    missingLedgerCount: missingLedger.length,
    missingMarkers,
    missingLedgerTags: missingLedger.map((migration) => migration.tag),
  }, null, 2));

  if (!apply) {
    await sql.end();
    return;
  }

  if ((publicTables[0]?.count ?? 0) === 0) {
    throw new Error("Refusing repair: database appears empty. Run `npm run db:migrate` instead.");
  }

  if (missingMarkers.length > 0) {
    throw new Error(`Refusing repair: schema is not at the expected baseline. Missing markers: ${missingMarkers.join(", ")}`);
  }

  await sql.begin(async (tx) => {
    for (const migration of missingLedger) {
      await tx`
        INSERT INTO drizzle.__drizzle_migrations (hash, created_at)
        SELECT ${migration.hash}, ${migration.createdAt}
        WHERE NOT EXISTS (
          SELECT 1 FROM drizzle.__drizzle_migrations WHERE hash = ${migration.hash}
        )
      `;
    }
  });

  console.log(`Inserted ${missingLedger.length} missing migration ledger row(s).`);
  await sql.end();
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
