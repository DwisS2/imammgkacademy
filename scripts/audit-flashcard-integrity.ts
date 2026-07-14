import postgres from "postgres";

const sql = postgres(process.env.DATABASE_URL || "postgresql://postgres:root@localhost:5432/kursus_jepang", {
  prepare: false,
});

async function main() {
  const checks = {
    duplicateProgress: await sql`
      select user_id, card_id, count(*)::integer as count
      from flashcard_card_progress
      group by user_id, card_id
      having count(*) > 1
    `,
    orphanProgressUser: await sql`
      select count(*)::integer as count
      from flashcard_card_progress p
      left join users u on u.id = p.user_id
      where u.id is null
    `,
    orphanProgressCard: await sql`
      select count(*)::integer as count
      from flashcard_card_progress p
      left join flashcard_cards c on c.id = p.card_id
      where c.id is null
    `,
    orphanBookmarkCard: await sql`
      select count(*)::integer as count
      from flashcard_card_bookmarks b
      left join flashcard_cards c on c.id = b.card_id
      where c.id is null
    `,
    orphanReviewEventCard: await sql`
      select count(*)::integer as count
      from flashcard_review_events e
      left join flashcard_cards c on c.id = e.card_id
      where c.id is null
    `,
    invalidProgressStatus: await sql`
      select id, user_id, card_id, status
      from flashcard_card_progress
      where status not in ('masih_dipelajari', 'dikuasai')
    `,
    masteredWithoutTimestamp: await sql`
      select id, user_id, card_id
      from flashcard_card_progress
      where status = 'dikuasai' and mastered_at is null
    `,
    counterMismatch: await sql`
      select id, user_id, card_id, review_count, correct_count, incorrect_count
      from flashcard_card_progress
      where review_count <> correct_count + incorrect_count
    `,
    duplicateActiveSessions: await sql`
      select user_id, set_id, mode, count(*)::integer as count
      from flashcard_sessions
      where status = 'active'
      group by user_id, set_id, mode
      having count(*) > 1
    `,
    activeSessionArchivedCurrentCard: await sql`
      select s.id, s.user_id, s.current_card_id
      from flashcard_sessions s
      inner join flashcard_cards c on c.id = s.current_card_id
      where s.status = 'active' and c.is_archived = true
    `,
    sessionCounterMismatch: await sql`
      select
        s.id,
        s.cards_reviewed,
        coalesce(e.events, 0)::integer as event_count,
        s.correct_count,
        coalesce(e.correct_events, 0)::integer as correct_events,
        s.incorrect_count,
        coalesce(e.incorrect_events, 0)::integer as incorrect_events
      from flashcard_sessions s
      left join (
        select
          session_id,
          count(*)::integer as events,
          count(*) filter (where result in ('correct', 'mastered'))::integer as correct_events,
          count(*) filter (where result in ('incorrect', 'learning'))::integer as incorrect_events
        from flashcard_review_events
        where session_id is not null
        group by session_id
      ) e on e.session_id = s.id
      where s.cards_reviewed <> coalesce(e.events, 0)
        or s.correct_count <> coalesce(e.correct_events, 0)
        or s.incorrect_count <> coalesce(e.incorrect_events, 0)
    `,
    logicalDuplicateActiveCards: await sql`
      select set_id, lower(trim(term)) as term_key, lower(trim(coalesce(reading, ''))) as reading_key, lower(trim(definition)) as definition_key, count(*)::integer as count
      from flashcard_cards
      where is_archived = false
      group by set_id, lower(trim(term)), lower(trim(coalesce(reading, ''))), lower(trim(definition))
      having count(*) > 1
    `,
    archivedWithoutAudit: await sql`
      select id, set_id
      from flashcard_cards
      where is_archived = true and archived_at is null
    `,
  };

  const summary = Object.fromEntries(
    Object.entries(checks).map(([key, rows]) => {
      if (!Array.isArray(rows)) return [key, 0];
      if (rows.length === 1 && "count" in rows[0]) return [key, Number(rows[0].count ?? 0)];
      return [key, rows.length];
    }),
  );

  console.log(JSON.stringify({ mode: "dry-run", summary, checks }, null, 2));
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await sql.end();
  });
