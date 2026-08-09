import { sql } from "drizzle-orm";
import type { db as database } from "@/db";

export async function hasActiveExam(db: typeof database, userId: string) {
  const result = await db.execute(sql`
    select (
      exists(select 1 from jlpt_mock_exam_attempts where user_id = ${userId} and status = 'active' and mode = 'exam')
      or exists(select 1 from tryout_sessions where user_id = ${userId} and status = 'active')
      or exists(select 1 from mogi_sessions where user_id = ${userId} and status = 'active')
    ) as active
  `);
  return Boolean(result[0]?.active);
}
