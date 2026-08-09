import { sql } from "drizzle-orm";
import type { db as database } from "@/db";
import type { LearningEvidence } from "./profile";

export async function loadLearningEvidence(db: typeof database, userId: string, limit = 500): Promise<LearningEvidence[]> {
  const result = await db.execute(sql`
    select category, is_correct, occurred_at from (
      select 'jlpt:' || q.section as category, a.is_correct, a.answered_at as occurred_at from jlpt_user_answers a join jlpt_questions q on q.id = a.question_id where a.user_id = ${userId}
      union all
      select 'jlpt_mock:' || coalesce(q.section_code, 'unknown'), a.is_correct, a.answered_at from jlpt_mock_exam_answers a join jlpt_mock_exam_attempts t on t.id = a.attempt_id join jlpt_mock_exam_attempt_questions q on q.id = a.attempt_question_id where t.user_id = ${userId}
      union all
      select 'kaigo:' || coalesce(a.unit_code, a.subject_name, 'unknown'), a.is_correct, a.answered_at from user_answers a where a.user_id = ${userId}
      union all
      select 'mogi:' || coalesce(q.theme, 'unknown'), a.is_correct, a.answered_at from mogi_user_answers a join mogi_questions q on q.id = a.question_id where a.user_id = ${userId}
      union all
      select 'theory:' || a.question_kind, a.is_correct, a.answered_at from theory_quiz_answers a join theory_quiz_attempts t on t.id = a.attempt_id where t.user_id = ${userId} and t.status = 'completed'
      union all
      select 'flashcard', (e.result = 'correct'), e.created_at from flashcard_review_events e where e.user_id = ${userId}
    ) evidence order by occurred_at desc limit ${limit}
  `);
  return [...result].map((row) => ({ category: String(row.category), correct: Boolean(row.is_correct), occurredAt: new Date(String(row.occurred_at)) }));
}
