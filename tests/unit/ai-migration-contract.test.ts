import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const migration = readFileSync(new URL("../../drizzle/0039_gray_stryfe.sql", import.meta.url), "utf8");
const feedbackMigration = readFileSync(new URL("../../drizzle/0042_rapid_terror.sql", import.meta.url), "utf8");

test("AI migration is additive and answer lock triggers preserve allowed updates", () => {
  assert.doesNotMatch(migration, /ALTER TABLE "(questions|tryout_sessions|user_answers|videos|theory_items)" ADD COLUMN/);
  assert.match(migration, /IF TG_OP = 'DELETE' THEN RETURN OLD; END IF;\s+RETURN NEW;/g);
  assert.doesNotMatch(migration, /BEFORE UPDATE OR DELETE ON (jlpt_user_answers|jlpt_mock_exam_answers)/);
  assert.match(migration, /JLPT_QUESTION_NOT_IN_SESSION/);
  assert.match(migration, /idx_ai_chunks_text_trgm/);
});

test("AI feedback migration deduplicates existing ratings before enforcing one rating per message", () => {
  assert.match(feedbackMigration, /row_number\(\) OVER \(PARTITION BY message_id/);
  assert.match(feedbackMigration, /UNIQUE\("message_id"\)/);
});
