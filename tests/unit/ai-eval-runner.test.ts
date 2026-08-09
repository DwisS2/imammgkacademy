import assert from "node:assert/strict";
import test from "node:test";
import { scoreEvalObservations } from "../../lib/ai/eval-runner";

test("eval runner derives release metrics from case-level observations", () => {
  const result = scoreEvalObservations([
    { id: "a", expectedCitationIds: ["c1", "c2"], retrievedCitationIds: ["c1", "c2", "c3"], citedIds: ["c1"], groundedCorrect: true, shouldRefuse: false, refused: false, structuredValid: true, terminologyRating: 5, criticalLeakage: false },
    { id: "b", expectedCitationIds: [], retrievedCitationIds: [], citedIds: [], groundedCorrect: true, shouldRefuse: true, refused: true, structuredValid: true, terminologyRating: 4, criticalLeakage: false },
  ]);
  assert.equal(result.metrics.recallAt5, 1);
  assert.equal(result.metrics.citationPrecision, 1);
  assert.equal(result.metrics.groundedCorrectness, 1);
  assert.equal(result.metrics.insufficientContextRefusal, 1);
  assert.equal(result.metrics.structuredOutputValidity, 1);
  assert.equal(result.metrics.terminologyRating, 4.5);
  assert.equal(result.metrics.criticalLeakage, 0);
  assert.equal(result.corpusSize, 2);
});

test("eval runner counts unsupported citations and missed refusals", () => {
  const result = scoreEvalObservations([{ id: "a", expectedCitationIds: ["c1"], retrievedCitationIds: [], citedIds: ["wrong"], groundedCorrect: false, shouldRefuse: true, refused: false, structuredValid: false, terminologyRating: 2, criticalLeakage: true }]);
  assert.equal(result.metrics.recallAt5, 0);
  assert.equal(result.metrics.citationPrecision, 0);
  assert.equal(result.metrics.insufficientContextRefusal, 0);
  assert.equal(result.metrics.criticalLeakage, 1);
});
