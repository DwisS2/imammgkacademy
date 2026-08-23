import { sql } from "drizzle-orm";
import type { db as database } from "@/db";

export async function hasActiveExam(db: typeof database, userId: string) {
  return Boolean(await getActiveExam(db, userId));
}

export async function getActiveExam(db: typeof database, userId: string) {
  const result = await db.execute(sql`
    select kind, label, href, attempt_id from (
      select 'jlpt_mock' as kind, 'JLPT Mock Exam' as label,
             '/jlpt-exam/attempt/' || id::text as href, id::text as attempt_id, started_at
      from jlpt_mock_exam_attempts
      where user_id = ${userId} and status = 'active' and mode = 'exam'
      union all
      select 'kaigo_tryout', 'Kaigo Fukushi Tryout',
             '/kaigofukushi-tryout/quiz', id::text, started_at
      from tryout_sessions
      where user_id = ${userId} and status = 'active'
      union all
      select 'kaigo_mogi', 'MOGI Kaigo Fukushi',
             '/kaigofukushi-tryout/mogi/' || exam_id, id::text, started_at
      from mogi_sessions
      where user_id = ${userId} and status = 'active'
    ) active_exams
    order by started_at desc
    limit 1
  `);
  const exam = result[0] as
    | { kind: string; label: string; href: string; attempt_id: string }
    | undefined;
  return exam ?? null;
}
