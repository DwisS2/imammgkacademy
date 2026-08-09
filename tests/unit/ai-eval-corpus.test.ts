import assert from "node:assert/strict";
import test from "node:test";
import { aiEvalCases } from "../ai/fixtures/eval-cases";

test("eval contract harness expands to 200 uniquely identified security and quality cases", () => {
  assert.ok(aiEvalCases.length >= 200);
  assert.equal(new Set(aiEvalCases.map((item) => item.id)).size, aiEvalCases.length);
  for (const category of ["grounding", "insufficient_context", "prompt_injection", "cross_tenant", "active_exam_leakage", "structured_output"]) {
    assert.ok(aiEvalCases.some((item) => item.category === category));
  }
});
