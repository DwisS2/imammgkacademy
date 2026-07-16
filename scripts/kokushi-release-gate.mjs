import { spawn } from "node:child_process";
import postgres from "postgres";
import nextEnv from "@next/env";

const { loadEnvConfig } = nextEnv;
loadEnvConfig(process.cwd());

const databaseUrl = process.env.TEST_DATABASE_URL || process.env.DATABASE_URL || "postgresql://postgres:root@localhost:5432/kursus_jepang";
const parsedDatabaseUrl = new URL(databaseUrl);
const databaseHost = parsedDatabaseUrl.hostname.toLowerCase();
const databaseName = parsedDatabaseUrl.pathname.replace(/^\//, "");
const productionSignals = [
  process.env.NODE_ENV === "production",
  process.env.VERCEL_ENV === "production",
  /prod|production/i.test(databaseName),
  !["localhost", "127.0.0.1", "::1"].includes(databaseHost) && process.env.ALLOW_KOKUSHI_RELEASE_REMOTE_DB !== "1",
];

if (productionSignals.some(Boolean)) {
  console.error("[kokushi-release] Refusing to run against a production-like database.");
  console.error("[kokushi-release] Use TEST_DATABASE_URL or a reviewed staging database.");
  process.exit(1);
}

const steps = [
  ["db:migrate", "npm", ["run", "db:migrate"]],
  ["drizzle:check", "npx", ["drizzle-kit", "check"]],
  ["typescript", "npx", ["tsc", "--noEmit"]],
  ["eslint:kokushi", "npx", [
    "eslint",
    "app/kokushi-navi/page.tsx",
    "app/kokushi-navi/[subjectId]/page.tsx",
    "app/kokushi-navi/[subjectId]/[pdfId]/page.tsx",
    "app/api/kokushi-navi/pdf/[pdfId]/route.ts",
    "app/admin/kokushi-navi/[subjectId]/page.tsx",
    "components/KokushiPdfViewer.tsx",
    "db/schema/kokushi_pdfs.ts",
    "db/schema/kokushi_pdf_progress.ts",
    "lib/trpc/routers/kokushi.ts",
    "lib/trpc/routers/admin_kokushi.ts",
    "lib/kokushi-navi/monitoring.ts",
    "lib/kokushi-navi/student-ui.ts",
    "lib/kokushi-navi/viewer-window.ts",
    "scripts/audit-kokushi-integrity.ts",
    "tests/e2e/pdf/pdf-lifecycle.spec.ts",
    "tests/e2e/kokushi-parallel.spec.ts",
    "tests/unit/kokushi-pdf-monitoring-rules.test.ts",
    "tests/unit/kokushi-student-ui.test.ts",
    "tests/unit/kokushi-viewer-window.test.ts",
  ]],
  ["unit:kokushi", "npm", ["run", "test:unit:kokushi"]],
  ["build", "npm", ["run", "build"]],
  ["e2e:kokushi", "npm", ["run", "test:e2e:kokushi"]],
  ["e2e:kokushi:repeat", "npm", ["run", "test:e2e:kokushi:repeat"]],
  ["e2e:kokushi:parallel", "npm", ["run", "test:e2e:kokushi:parallel"]],
  ["audit:kokushi", "npm", ["run", "audit:kokushi"]],
];

async function assertDatabaseReady() {
  const sql = postgres(databaseUrl, { prepare: false, max: 1 });
  try {
    await sql`select 1`;
    console.log(`[kokushi-release] DB ready: ${databaseHost}/${databaseName}`);
  } finally {
    await sql.end();
  }
}

function runStep(label, command, args) {
  return new Promise((resolve, reject) => {
    console.log(`\n[kokushi-release] ${label}`);
    const child = spawn(command, args, {
      stdio: "inherit",
      shell: process.platform === "win32",
      env: {
        ...process.env,
        DATABASE_URL: databaseUrl,
        KOKUSHI_RELEASE_GATE: "1",
      },
    });

    child.on("error", reject);
    child.on("exit", (code, signal) => {
      if (signal) {
        reject(new Error(`${label} stopped by signal ${signal}`));
        return;
      }
      if (code !== 0) {
        reject(new Error(`${label} failed with exit code ${code}`));
        return;
      }
      resolve();
    });
  });
}

try {
  await assertDatabaseReady();
  for (const [label, command, args] of steps) {
    await runStep(label, command, args);
  }
  console.log("\n[kokushi-release] GO");
} catch (error) {
  console.error(`\n[kokushi-release] FAIL: ${error instanceof Error ? error.message : String(error)}`);
  process.exit(1);
}
