import postgres from "postgres";

const sql = postgres(process.env.DATABASE_URL || "postgresql://postgres:root@localhost:5432/kursus_jepang", {
  prepare: false,
});

function countRows(rows: postgres.RowList<postgres.Row[]>) {
  if (rows.length === 1 && "count" in rows[0]) return Number(rows[0].count ?? 0);
  return rows.length;
}

async function main() {
  const checks = {
    duplicateUserItemProgress: await sql`
      select user_id, item_id, count(*)::integer as count
      from theory_item_progress
      group by user_id, item_id
      having count(*) > 1
    `,
    duplicateUserLessonProgress: await sql`
      select user_id, lesson_id, count(*)::integer as count
      from theory_lesson_progress
      group by user_id, lesson_id
      having count(*) > 1
    `,
    invalidItemProgressStatus: await sql`
      select id, status
      from theory_item_progress
      where status not in ('viewed', 'completed')
    `,
    invalidLessonProgressStatus: await sql`
      select id, status
      from theory_lesson_progress
      where status not in ('belum_mulai', 'sedang_dipelajari', 'selesai_materi', 'perlu_mengulang', 'dikuasai')
    `,
    invalidAttemptStatus: await sql`
      select id, status
      from theory_quiz_attempts
      where status not in ('started', 'completed')
    `,
    invalidContentStatus: await sql`
      select id, status, is_archived
      from theory_items
      where status not in ('draft', 'published', 'archived')
         or (status = 'archived' and is_archived = false)
         or (status <> 'archived' and is_archived = true)
    `,
    completedWithoutCompletedAt: await sql`
      select id, status
      from theory_lesson_progress
      where status in ('selesai_materi', 'perlu_mengulang', 'dikuasai') and completed_at is null
    `,
    masteredWithoutMasteredAt: await sql`
      select id
      from theory_lesson_progress
      where status = 'dikuasai' and mastered_at is null
    `,
    orphanItemProgressUser: await sql`
      select count(*)::integer as count
      from theory_item_progress p
      left join users u on u.id = p.user_id
      where u.id is null
    `,
    orphanItemProgressItem: await sql`
      select count(*)::integer as count
      from theory_item_progress p
      left join theory_items i on i.id = p.item_id
      where i.id is null
    `,
    orphanLessonProgressUser: await sql`
      select count(*)::integer as count
      from theory_lesson_progress p
      left join users u on u.id = p.user_id
      where u.id is null
    `,
    orphanAttemptUser: await sql`
      select count(*)::integer as count
      from theory_quiz_attempts a
      left join users u on u.id = a.user_id
      where u.id is null
    `,
    orphanAnswerAttempt: await sql`
      select count(*)::integer as count
      from theory_quiz_answers a
      left join theory_quiz_attempts q on q.id = a.attempt_id
      where q.id is null
    `,
    orphanAnswerItem: await sql`
      select count(*)::integer as count
      from theory_quiz_answers a
      left join theory_items i on i.id = a.question_id
      where i.id is null
    `,
    orphanAttemptQuestionAttempt: await sql`
      select count(*)::integer as count
      from theory_quiz_attempt_questions q
      left join theory_quiz_attempts a on a.id = q.attempt_id
      where a.id is null
    `,
    orphanAttemptQuestionItem: await sql`
      select count(*)::integer as count
      from theory_quiz_attempt_questions q
      left join theory_items i on i.id = q.question_id
      where i.id is null
    `,
    scoreMismatch: await sql`
      select qa.id, qa.score, coalesce(calc.score, 0)::integer as expected_score
      from theory_quiz_attempts qa
      left join (
        select
          attempt_id,
          round(100.0 * count(*) filter (where is_correct = true) / nullif(count(*), 0))::integer as score,
          count(*)::integer as answer_count,
          count(*) filter (where selected_answer is not null and selected_answer <> '')::integer as answered_count,
          count(*) filter (where is_correct = true)::integer as correct_count
        from theory_quiz_answers
        group by attempt_id
      ) calc on calc.attempt_id = qa.id
      where qa.status = 'completed'
        and (
          qa.score <> coalesce(calc.score, 0)
          or qa.answered_questions <> coalesce(calc.answered_count, 0)
          or qa.correct_answers <> coalesce(calc.correct_count, 0)
        )
    `,
    duplicateAnswer: await sql`
      select attempt_id, question_id, count(*)::integer as count
      from theory_quiz_answers
      group by attempt_id, question_id
      having count(*) > 1
    `,
    archivedItemReceivingProgress: await sql`
      select p.id, p.item_id, p.last_activity_at, i.archived_at
      from theory_item_progress p
      inner join theory_items i on i.id = p.item_id
      where i.is_archived = true
        and i.archived_at is not null
        and p.last_activity_at > i.archived_at
    `,
    draftItemInLessonDenominator: await sql`
      select lp.id, lp.lesson_id, lp.total_items, active_counts.active_total
      from theory_lesson_progress lp
      left join (
        select level, type, unit, count(*)::integer as active_total
        from theory_items
        where status = 'published' and is_archived = false
        group by level, type, unit
      ) active_counts on active_counts.level = lp.level and active_counts.type = lp.material_type and active_counts.unit = lp.unit
      where lp.total_items <> coalesce(active_counts.active_total, 0)
    `,
    resumeInactive: await sql`
      select lp.id, lp.last_item_id
      from theory_lesson_progress lp
      inner join theory_items i on i.id = lp.last_item_id
      where i.status <> 'published' or i.is_archived = true
    `,
    historicalAttemptChangedAfterEdit: await sql`
      select a.id, a.question_id, a.correct_answer, q.correct_answer as snapshot_correct_answer
      from theory_quiz_answers a
      inner join theory_quiz_attempt_questions q on q.attempt_id = a.attempt_id and q.question_id = a.question_id
      where coalesce(a.correct_answer, '') <> coalesce(q.correct_answer, '')
         or a.question_text <> q.question_text
    `,
  };

  const explain = {
    monitoringStudents: await sql`
      explain
      select lp.user_id, count(distinct lp.lesson_id)
      from theory_lesson_progress lp
      where lp.level = 'n5' and lp.material_type = 'kanji'
      group by lp.user_id
    `,
    activeDenominator: await sql`
      explain
      select count(*)
      from theory_items
      where level_number = 5 and type = 'kanji' and unit = 1 and status = 'published' and is_archived = false
    `,
  };

  const summary = Object.fromEntries(Object.entries(checks).map(([key, rows]) => [key, countRows(rows)]));
  const problemCount = Object.values(summary).reduce((total, value) => total + Number(value), 0);

  console.log(JSON.stringify({ mode: "dry-run", summary, problemCount, checks, explain }, null, 2));
  if (problemCount > 0) process.exitCode = 1;
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await sql.end();
  });
