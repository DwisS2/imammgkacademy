import assert from "node:assert/strict";
import test from "node:test";
import { practiceMutationDecision } from "../../lib/jlpt/practice-session-security";

test("practice mutations require session ownership", () => {
  assert.equal(
    practiceMutationDecision({
      actorUserId: "user-b",
      sessionUserId: "user-a",
      sessionStatus: "active",
      questionBelongsToSession: true,
    }),
    "not_found",
  );
});

test("answer submission requires an active session and a member question", () => {
  assert.equal(
    practiceMutationDecision({
      actorUserId: "user-a",
      sessionUserId: "user-a",
      sessionStatus: "completed",
      questionBelongsToSession: true,
    }),
    "session_locked",
  );
  assert.equal(
    practiceMutationDecision({
      actorUserId: "user-a",
      sessionUserId: "user-a",
      sessionStatus: "active",
      questionBelongsToSession: false,
    }),
    "question_not_in_session",
  );
});

test("owned active session member is allowed", () => {
  assert.equal(
    practiceMutationDecision({
      actorUserId: "user-a",
      sessionUserId: "user-a",
      sessionStatus: "active",
      questionBelongsToSession: true,
    }),
    "allowed",
  );
});
