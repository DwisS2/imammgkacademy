import { loadEnvConfig } from "@next/env";
import postgres from "postgres";
import { normalizeQuestionChoices } from "../lib/kaigofukushi/choices";

loadEnvConfig(process.cwd());

const apply = process.argv.includes("--apply");
const connectionString = process.env.DATABASE_URL || "postgresql://postgres:root@localhost:5432/kursus_jepang";
const db = postgres(connectionString, { max: 1, prepare: false });

type QuestionRow = {
  id: string;
  choices: unknown;
  correct_choice_id: string;
};

function stableJson(value: unknown) {
  return JSON.stringify(value);
}

function isNormalizedChoiceArray(value: unknown) {
  return (
    Array.isArray(value) &&
    value.every((choice) => {
      if (!choice || typeof choice !== "object" || Array.isArray(choice)) return false;
      const record = choice as Record<string, unknown>;
      return typeof record.id === "string" && typeof record.label === "string" && typeof record.html === "string";
    })
  );
}

async function main() {
  const questions = await db<QuestionRow[]>`
    select id, choices, correct_choice_id
    from questions
    order by id
  `;

  const beforeTypes = await db`
    select jsonb_typeof(choices) as type, count(*)::int as total
    from questions
    group by jsonb_typeof(choices)
    order by type nulls first
  `;

  const malformed: Array<{
    id: string;
    reason: string;
    beforeType: string;
    beforeSample: string;
    normalizedCount: number;
  }> = [];
  const repairable: Array<{ id: string; choices: ReturnType<typeof normalizeQuestionChoices> }> = [];
  const failed: Array<{ id: string; reason: string }> = [];

  for (const question of questions) {
    const beforeType = Array.isArray(question.choices) ? "array" : typeof question.choices;
    const normalized = normalizeQuestionChoices(question.choices);
    const beforeJson = stableJson(question.choices);
    const afterJson = stableJson(normalized);
    const malformedBefore = !isNormalizedChoiceArray(question.choices);
    const correctChoiceStillExists = normalized.some((choice) => choice.id === String(question.correct_choice_id));

    if (malformedBefore) {
      malformed.push({
        id: question.id,
        reason: beforeType !== "array" ? `choices type is ${beforeType}` : "choices shape differs from normalized form",
        beforeType,
        beforeSample: beforeJson.slice(0, 240),
        normalizedCount: normalized.length,
      });
    }

    if (normalized.length === 0) {
      failed.push({ id: question.id, reason: "normalizer returned no choices" });
      continue;
    }

    if (!correctChoiceStillExists) {
      failed.push({ id: question.id, reason: `correct_choice_id ${question.correct_choice_id} not found after normalization` });
      continue;
    }

    if (malformedBefore && beforeJson !== afterJson) {
      repairable.push({ id: question.id, choices: normalized });
    }
  }

  if (apply && repairable.length > 0) {
    await db.begin(async (tx) => {
      for (const item of repairable) {
        await tx`
          update questions
          set choices = ('' || ${JSON.stringify(item.choices)})::jsonb,
              updated_at = now()
          where id = ${item.id}
        `;
      }
    });
  }

  const afterTypes = await db`
    select jsonb_typeof(choices) as type, count(*)::int as total
    from questions
    group by jsonb_typeof(choices)
    order by type nulls first
  `;

  const report = {
    mode: apply ? "apply" : "dry-run",
    totalQuestions: questions.length,
    beforeTypes,
    afterTypes,
    malformedTotal: malformed.length,
    repairableTotal: repairable.length,
    repairedTotal: apply ? repairable.length : 0,
    failedTotal: failed.length,
    failed,
    malformedSample: malformed.slice(0, 25),
  };

  console.log(JSON.stringify(report, null, 2));
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await db.end();
  });
