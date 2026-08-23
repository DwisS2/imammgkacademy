import { sql } from "drizzle-orm";
import type { db as database } from "@/db";

export async function hasActiveExam(db: typeof database, userId: string) {
  return Boolean(await getActiveExam(db, userId));
}

export async function getActiveExam(db: typeof database, userId: string) {
  const result = await db.execute(sql`
    select kind, label, title, href, attempt_id, mode,
           answered, total_questions, started_at, last_activity_at,
           time_limit_seconds, time_spent_seconds
    from (
      select 'jlpt_mock' as kind, 'JLPT Mock Exam' as label,
             e.title, '/jlpt-exam/attempt/' || a.id::text as href,
             a.id::text as attempt_id, a.mode,
             a.answered, a.total_questions, a.started_at, a.last_activity_at,
             null::integer as time_limit_seconds, null::integer as time_spent_seconds
      from jlpt_mock_exam_attempts a
      left join jlpt_mock_exams e on e.id = a.exam_id
      where a.user_id = ${userId} and a.status = 'active' and a.mode = 'exam'
      union all
      select 'kaigo_tryout', 'Kaigo Fukushi Tryout',
             title, '/kaigofukushi-tryout/quiz', id::text, mode,
             answered, total_questions, started_at, last_activity_at,
             time_limit_seconds, time_spent_seconds
      from tryout_sessions
      where user_id = ${userId} and status = 'active'
      union all
      select 'kaigo_mogi', 'MOGI Kaigo Fukushi',
             e.title, '/kaigofukushi-tryout/mogi/' || m.exam_id, m.id::text, 'exam',
             m.answered, m.total_questions, m.started_at, m.last_activity_at,
             null::integer, null::integer
      from mogi_sessions m
      left join mogi_exams e on e.id = m.exam_id
      where m.user_id = ${userId} and m.status = 'active'
    ) active_exams
    order by started_at desc
    limit 1
  `);
  const exam = result[0] as
    | {
        kind: string;
        label: string;
        title: string | null;
        href: string;
        attempt_id: string;
        mode: string;
        answered: number;
        total_questions: number;
        started_at: string | Date;
        last_activity_at: string | Date;
        time_limit_seconds: number | null;
        time_spent_seconds: number | null;
      }
    | undefined;
  return exam ?? null;
}
