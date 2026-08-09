import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

test("Ask AI verifies answer membership before protected-context retrieval and lock insertion", () => {
  const router = readFileSync("lib/trpc/routers/ai.ts", "utf8");
  const procedure = router.slice(router.indexOf("prepareQuestionLock:"), router.indexOf("getLearningProfile:"));

  assert.match(procedure, /innerJoin\(jlptSessionQuestions/);
  assert.ok(procedure.indexOf("if (!valid)") < procedure.indexOf("retrieveDirectQuestionContext(tx"));
  assert.ok(procedure.indexOf("retrieveDirectQuestionContext(tx") < procedure.indexOf("insert(aiQuestionLocks)"));
});
