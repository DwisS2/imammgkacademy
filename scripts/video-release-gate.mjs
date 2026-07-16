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
  !["localhost", "127.0.0.1", "::1"].includes(databaseHost) && process.env.ALLOW_VIDEO_RELEASE_REMOTE_DB !== "1",
];

if (productionSignals.some(Boolean)) {
  console.error("[video-release] Refusing to run against a production-like database.");
  console.error("[video-release] Use TEST_DATABASE_URL for the gate, or set ALLOW_VIDEO_RELEASE_REMOTE_DB=1 for a reviewed staging database.");
  process.exit(1);
}

const steps = [
  ["db:migrate", "npm", ["run", "db:migrate"]],
  ["drizzle:check", "npx", ["drizzle-kit", "check"]],
  ["typescript", "npx", ["tsc", "--noEmit"]],
  ["eslint:video", "npx", [
    "eslint",
    "app/video/page.tsx",
    "app/video/[groupId]/page.tsx",
    "app/video/[groupId]/[playlistId]/page.tsx",
    "app/video/[groupId]/[playlistId]/[videoId]/page.tsx",
    "app/admin/video/[groupId]/[playlistId]/page.tsx",
    "lib/trpc/routers/video.ts",
    "lib/trpc/routers/admin_video.ts",
    "lib/video/monitoring.ts",
    "lib/video/student-ui.ts",
    "scripts/audit-video-integrity.ts",
    "tests/e2e/video.spec.ts",
    "tests/e2e/video/video-lifecycle.spec.ts",
    "tests/unit/video-monitoring-rules.test.ts",
    "tests/unit/video-student-ui.test.ts",
  ]],
  ["unit:video", "npm", ["run", "test:unit:video"]],
  ["build", "npm", ["run", "build"]],
  ["e2e:video", "npm", ["run", "test:e2e:video"]],
  ["e2e:video:repeat", "npm", ["run", "test:e2e:video:repeat"]],
  ["e2e:video:parallel", "npm", ["run", "test:e2e:video:parallel"]],
  ["audit:video", "npm", ["run", "audit:video"]],
];

async function assertDatabaseReady() {
  const sql = postgres(databaseUrl, { prepare: false, max: 1 });
  try {
    await sql`select 1`;
    console.log(`[video-release] DB ready: ${databaseHost}/${databaseName}`);
  } finally {
    await sql.end();
  }
}

function runStep(label, command, args) {
  return new Promise((resolve, reject) => {
    console.log(`\n[video-release] ${label}`);
    const child = spawn(command, args, {
      stdio: "inherit",
      shell: process.platform === "win32",
      env: {
        ...process.env,
        DATABASE_URL: databaseUrl,
        VIDEO_RELEASE_GATE: "1",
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
  console.log("\n[video-release] GO");
} catch (error) {
  console.error(`\n[video-release] FAIL: ${error instanceof Error ? error.message : String(error)}`);
  process.exit(1);
}
