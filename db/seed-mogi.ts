/**
 * Seed script for 模擬試験 data.
 * Run with: npx tsx db/seed-mogi.ts
 */
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { readFileSync } from "fs";
import { join } from "path";
import { sql } from "drizzle-orm";
import { mogiExams } from "./schema/mogi_exams";
import { mogiSections } from "./schema/mogi_sections";
import { mogiQuestions } from "./schema/mogi_questions";

// Load .env without requiring the dotenv package
try {
  const env = readFileSync(join(__dirname, "../.env"), "utf-8");
  for (const line of env.split("\n")) {
    const match = line.match(/^([A-Z_][A-Z0-9_]*)=(.+)$/);
    if (match && !process.env[match[1]]) {
      process.env[match[1]] = match[2].trim().replace(/^["']|["']$/g, "");
    }
  }
} catch { /* .env not found — rely on shell environment */ }

if (!process.env.DATABASE_URL) {
  console.error("❌ DATABASE_URL is not set. Add it to .env or export it in your shell.");
  process.exit(1);
}

// eslint-disable-next-line @typescript-eslint/no-require-imports
const rawData = require("../lib/tryout/Json Kaigo 39 全125問 soal by 中央法規.json");

const client = postgres(process.env.DATABASE_URL, { max: 1 });
const db = drizzle(client);

async function seed() {
  console.log("🌱 Seeding 模擬試験 data...");

  const EXAM_ID = "kaigo-39";

  // ── 1. Upsert exam ────────────────────────────────────────────────────────
  await db
    .insert(mogiExams)
    .values({
      id: EXAM_ID,
      round: "第39回",
      title: "介護福祉士国家試験 模擬試験",
      source: "中央法規",
      totalQuestions: rawData.total_questions,
      passingScore: 75,
      isActive: true,
    })
    .onConflictDoUpdate({
      target: mogiExams.id,
      set: {
        round: "第39回",
        title: "介護福祉士国家試験 模擬試験",
        source: "中央法規",
        totalQuestions: rawData.total_questions,
        passingScore: 75,
        isActive: true,
        updatedAt: new Date(),
      },
    });
  console.log(`  ✓ Exam upserted: ${EXAM_ID}`);

  // ── 2. Upsert sections ────────────────────────────────────────────────────
  for (let i = 0; i < rawData.sections.length; i++) {
    const sec = rawData.sections[i];
    const sectionId = `${EXAM_ID}-${sec.id}`;
    await db
      .insert(mogiSections)
      .values({ id: sectionId, examId: EXAM_ID, sectionKey: sec.id, label: sec.label, range: sec.range, orderIndex: i })
      .onConflictDoUpdate({
        target: mogiSections.id,
        set: { label: sec.label, range: sec.range, orderIndex: i },
      });
  }
  console.log(`  ✓ ${rawData.sections.length} sections upserted`);

  // ── 3. Upsert questions in batches ─────────────────────────────────────────
  const BATCH = 25;
  for (let i = 0; i < rawData.questions.length; i += BATCH) {
    const batch = rawData.questions.slice(i, i + BATCH);
    const values = batch.map((q: {
      section_id: string; number: number; part: number; theme: string;
      case_study: string | null; question_ja: string; question_translation_id: string;
      options: unknown; answer: number; answer_circle: string; explanation: unknown;
    }) => ({
      examId: EXAM_ID,
      sectionId: `${EXAM_ID}-${q.section_id}`,
      number: q.number,
      part: q.part,
      theme: q.theme ?? "",
      caseStudy: q.case_study ?? null,
      questionJa: q.question_ja,
      questionTranslationId: q.question_translation_id ?? "",
      options: q.options,
      answer: q.answer,
      answerCircle: q.answer_circle ?? "",
      explanation: q.explanation,
    }));

    await db.insert(mogiQuestions).values(values).onConflictDoUpdate({
      target: [mogiQuestions.examId, mogiQuestions.number],
      set: { theme: sql`excluded.theme`, caseStudy: sql`excluded.case_study`, questionJa: sql`excluded.question_ja`, questionTranslationId: sql`excluded.question_translation_id`, options: sql`excluded.options`, answer: sql`excluded.answer`, answerCircle: sql`excluded.answer_circle`, explanation: sql`excluded.explanation`, updatedAt: new Date() },
    });
    console.log(`  ✓ Questions ${i + 1}–${Math.min(i + BATCH, rawData.questions.length)} inserted`);
  }

  console.log(`\n✅ Seed complete! ${rawData.questions.length} questions loaded for ${EXAM_ID}.`);
  await client.end();
}

seed().catch((err) => {
  console.error("❌ Seed failed:", err);
  process.exit(1);
});
