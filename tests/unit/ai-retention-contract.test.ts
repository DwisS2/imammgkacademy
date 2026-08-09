import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { feedbackDisclosure } from "../../lib/ai/feedback";

test("feedback text is disclosed only with explicit consent", () => {
  assert.deepEqual(feedbackDisclosure({ messageId: "message-1", reason: "Jawaban keliru", consentToShare: false }), { reason: null, redactedSnapshot: null });
  assert.deepEqual(feedbackDisclosure({ messageId: "message-1", reason: "Jawaban keliru", consentToShare: true }), { reason: "Jawaban keliru", redactedSnapshot: { messageId: "message-1" } });
});

test("retention worker hard-deletes expired messages and 13-month usage", () => {
  const route = readFileSync("app/api/ai/retention/route.ts", "utf8");
  const schema = readFileSync("db/schema/ai.ts", "utf8");
  assert.match(route, /ai_messages where expires_at < now\(\)/);
  assert.match(route, /ai_conversations where expires_at < now\(\)/);
  assert.match(route, /created_at < now\(\) - interval '13 months'/);
  assert.match(schema, /aiConversations\.id, \{ onDelete: "cascade" \}/);
  assert.match(schema, /aiMessages\.id, \{ onDelete: "cascade" \}/);
});
