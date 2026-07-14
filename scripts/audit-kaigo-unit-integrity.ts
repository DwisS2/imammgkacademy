import { loadEnvConfig } from "@next/env";
import postgres from "postgres";

loadEnvConfig(process.cwd());

const sql = postgres(process.env.DATABASE_URL ?? "postgresql://postgres:root@localhost:5432/kursus_jepang", {
  prepare: false,
});

type AuditCheck = {
  name: string;
  severity: "blocker" | "high" | "medium" | "low";
  count: number;
};

async function countRows(query: ReturnType<typeof sql>) {
  const rows = await query as unknown as { count: number }[];
  return Number(rows[0]?.count ?? 0);
}

async function main() {
  const checks: AuditCheck[] = [
    {
      name: "questions.unit_id subject mismatch",
      severity: "blocker",
      count: await countRows(sql`
        select count(*)::int count
        from questions q
        join kaigo_units u on u.id = q.unit_id
        where q.subject_id <> u.subject_id
      `),
    },
    {
      name: "active verified questions mapped to archived/inactive units",
      severity: "blocker",
      count: await countRows(sql`
        select count(*)::int count
        from questions q
        join kaigo_units u on u.id = q.unit_id
        where q.is_verified = true and (u.is_archived = true or u.is_active = false)
      `),
    },
    {
      name: "unit sessions missing Unit snapshot",
      severity: "blocker",
      count: await countRows(sql`
        select count(*)::int count
        from tryout_sessions
        where mode = 'unit'
          and (unit_id is null or unit_code is null or unit_name_ja is null or subject_id is null or subject_name is null)
      `),
    },
    {
      name: "unit sessions without frozen membership",
      severity: "blocker",
      count: await countRows(sql`
        select count(*)::int count
        from tryout_sessions s
        where s.mode = 'unit'
          and not exists (select 1 from session_questions sq where sq.session_id = s.id)
      `),
    },
    {
      name: "unit session membership references missing questions",
      severity: "blocker",
      count: await countRows(sql`
        select count(*)::int count
        from tryout_sessions s
        join session_questions sq on sq.session_id = s.id
        left join questions q on q.id = sq.question_id
        where s.mode = 'unit' and q.id is null
      `),
    },
    {
      name: "user answer Unit snapshot missing display fields",
      severity: "blocker",
      count: await countRows(sql`
        select count(*)::int count
        from user_answers
        where unit_id is not null
          and (unit_code is null or unit_name_ja is null or subject_id is null or subject_name is null)
      `),
    },
    {
      name: "duplicate user answer rows per session/question",
      severity: "blocker",
      count: await countRows(sql`
        select count(*)::int count
        from (
          select session_id, question_id
          from user_answers
          group by session_id, question_id
          having count(*) > 1
        ) duplicates
      `),
    },
    {
      name: "legacy/unmapped answer snapshots",
      severity: "low",
      count: await countRows(sql`
        select count(*)::int count
        from user_answers
        where unit_id is null
      `),
    },
  ];

  const blockers = checks.filter((check) => check.severity === "blocker" && check.count > 0);

  console.table(checks);
  if (blockers.length > 0) {
    console.error("Kaigo Unit integrity audit failed:", blockers);
    process.exitCode = 1;
    return;
  }

  console.log("Kaigo Unit integrity audit passed with zero blockers.");
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await sql.end();
  });
