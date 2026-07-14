import postgres from "postgres";

const sql = postgres(process.env.DATABASE_URL || "postgresql://postgres:root@localhost:5432/kursus_jepang", {
  prepare: false,
});

try {
  await sql.begin(async (tx) => {
    await tx`delete from flashcard_review_events`;
    await tx`delete from flashcard_sessions`;
    await tx`delete from flashcard_card_bookmarks`;
    await tx`delete from flashcard_card_progress`;
    await tx`update flashcard_cards set is_archived = false, archived_at = null, archived_by = null`;
  });
} finally {
  await sql.end();
}
