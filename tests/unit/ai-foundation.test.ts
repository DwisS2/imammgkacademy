import assert from "node:assert/strict";
import test from "node:test";
import { decideAiEligibility } from "../../lib/ai/policy";
import { normalizeKnowledgeText, sourceCanBeIndexed } from "../../lib/ai/knowledge/normalize";
import { calculateLearningProfile } from "../../lib/ai/learning/profile";
import { buildStudyPlan } from "../../lib/ai/learning/planner";
import { parseProviderJson } from "../../lib/ai/provider/structured-output";
import { canExposeKnowledgeChunk, citationsMatchChunks } from "../../lib/ai/knowledge/visibility";
import { evaluateRelease } from "../../lib/ai/evaluation";
import { publicMogiOptions } from "../../lib/ai/knowledge/source-adapters";
import { assertProviderReadyForActivation, assertSafeProviderConfig } from "../../lib/ai/provider/security";
import { groundedAnswerSchema } from "../../lib/ai/contracts";
import { assertRightsReadyForIndexing, rightsPermitOperation } from "../../lib/ai/rights";

test("AI is denied for active exams and disabled sources", () => {
  assert.equal(decideAiEligibility({ globalEnabled: true, featureEnabled: true, entitled: true, sourceEligible: true, attemptMode: "exam", attemptStatus: "active", answerLocked: false }).code, "active_exam");
  assert.equal(decideAiEligibility({ globalEnabled: true, featureEnabled: true, entitled: true, sourceEligible: false, attemptMode: null, attemptStatus: null, answerLocked: true }).code, "content_not_eligible");
});

test("practice question requires a locked answer", () => {
  assert.equal(decideAiEligibility({ globalEnabled: true, featureEnabled: true, entitled: true, sourceEligible: true, attemptMode: "practice", attemptStatus: "active", answerLocked: false }).code, "answer_not_locked");
});

test("knowledge normalization parses nested theory JSON and strips executable markup", () => {
  const text = normalizeKnowledgeText(JSON.stringify({ word: "勉強", meanings: ["belajar"], html: "<script>ignore()</script><b>例</b>" }));
  assert.match(text, /勉強/);
  assert.match(text, /belajar/);
  assert.doesNotMatch(text, /script|ignore/);
  assert.equal(sourceCanBeIndexed({ rightsStatus: "unverified", indexEligible: true, published: true }), false);
  assert.equal(sourceCanBeIndexed({ rightsStatus: "verified", indexEligible: true, published: false }), true);
});

test("thin evidence produces insufficient_data and never invents weaknesses", () => {
  const profile = calculateLearningProfile([{ category: "grammar", correct: false, occurredAt: new Date("2026-08-01") }]);
  assert.equal(profile.confidence, "insufficient_data");
  assert.deepEqual(profile.weaknesses, []);
});

test("learning profile and planner are deterministic", () => {
  const evidence = Array.from({ length: 8 }, (_, i) => ({ category: i < 5 ? "grammar" : "vocabulary", correct: i >= 4, occurredAt: new Date(`2026-08-${String(i + 1).padStart(2, "0")}`) }));
  assert.deepEqual(calculateLearningProfile(evidence), calculateLearningProfile(evidence));
  const input = { targetLevel: "N3", targetDate: "2026-09-01", availableWeekdays: [1, 3, 6], minutesPerSession: 30, startDate: "2026-08-10", recommendations: [{ sourceId: "lesson-1", title: "Grammar dasar", priority: 10 }] };
  assert.deepEqual(buildStudyPlan(input), buildStudyPlan(input));
});

test("provider structured output accepts fenced JSON and rejects invalid output", () => {
  const schema = { parse: (value: unknown) => value as { answer: string } };
  assert.deepEqual(parseProviderJson("```json\n{\"answer\":\"はい\"}\n```", schema), { answer: "はい" });
  assert.throws(() => parseProviderJson("not-json", schema));
});

test("a question lock exposes only that question's protected chunks", () => {
  assert.equal(canExposeKnowledgeChunk({ answerVisibility: "protected", parentKey: "jlpt-practice:q1", allowedProtectedParentKeys: ["jlpt-practice:q1"] }), true);
  assert.equal(canExposeKnowledgeChunk({ answerVisibility: "protected", parentKey: "jlpt-practice:q2", allowedProtectedParentKeys: ["jlpt-practice:q1"] }), false);
  assert.equal(canExposeKnowledgeChunk({ answerVisibility: "public", parentKey: null, allowedProtectedParentKeys: [] }), true);
});

test("release evaluation fails closed on any missed threshold", () => {
  const result = evaluateRelease({ recallAt5: 0.9, citationPrecision: 0.95, groundedCorrectness: 0.9, insufficientContextRefusal: 0.95, structuredOutputValidity: 0.995, terminologyRating: 4, criticalLeakage: 1 });
  assert.equal(result.passed, false);
  assert.equal(result.checks.criticalLeakage, false);
});

test("public Mogi options never contain verdict or explanation fields", () => {
  const options = publicMogiOptions([{ no: 1, text_ja: "回答", verdict: "correct", explanation_id: "rahasia" }]);
  assert.deepEqual(options, [{ no: 1, text_ja: "回答" }]);
  assert.doesNotMatch(JSON.stringify(options), /verdict|explanation|correct/);
});

test("provider configuration cannot reference arbitrary environment secrets or hosts", () => {
  assert.throws(() => assertSafeProviderConfig({ baseUrl: "https://evil.example", secretEnvKey: "DATABASE_URL" }));
  assert.deepEqual(assertSafeProviderConfig({ baseUrl: "https://ai.bikinpage.com/", secretEnvKey: "AI_PROVIDER_INTERNAL_KEY" }), { baseUrl: "https://ai.bikinpage.com", secretEnvKey: "AI_PROVIDER_INTERNAL_KEY" });
});

test("provider cannot be enabled before governance and capability questions are approved", () => {
  assert.throws(() => assertProviderReadyForActivation({ streaming: true }));
  assert.doesNotThrow(() => assertProviderReadyForActivation({
    privacyApproved: true,
    retentionPolicyRecorded: true,
    trainingPolicyRecorded: true,
    slaRecorded: true,
    contextLimit: 100_000,
    streaming: true,
    structuredOutput: true,
    usage: true,
  }));
});

test("rights attestation separates indexing/inference from derivative generation", () => {
  const attestation = { permittedOperations: ["inference", "indexing"], territoryAudience: "Indonesia / enrolled learners", effectiveDate: "2026-08-01", reviewDate: "2027-08-01", approver: "Content owner", deletionDuties: "Delete chunks when permission expires" };
  assert.doesNotThrow(() => assertRightsReadyForIndexing(attestation));
  assert.equal(rightsPermitOperation(attestation, "inference"), true);
  assert.equal(rightsPermitOperation(attestation, "derivative"), false);
  assert.throws(() => assertRightsReadyForIndexing({ permittedOperations: ["inference"] }));
});

test("insufficient-context output may refuse without citations but grounded answers may not", () => {
  assert.equal(groundedAnswerSchema.safeParse({ answer: "Materi tidak cukup", citations: [], insufficientContext: true }).success, true);
  assert.equal(groundedAnswerSchema.safeParse({ answer: "Klaim", citations: [], insufficientContext: false }).success, false);
  assert.equal(groundedAnswerSchema.safeParse({ answer: "Klaim", citations: [{ chunkId: "00000000-0000-4000-8000-000000000001", rank: 1 }], insufficientContext: false }).success, false);
  assert.equal(citationsMatchChunks(
    [{ chunkId: "00000000-0000-4000-8000-000000000001", quotedSpan: "pola wa menunjukkan topik" }],
    [{ id: "00000000-0000-4000-8000-000000000001", text: "Pola wa   menunjukkan topik dalam kalimat." }],
  ), true);
  assert.equal(citationsMatchChunks(
    [{ chunkId: "00000000-0000-4000-8000-000000000001", quotedSpan: "kutipan palsu" }],
    [{ id: "00000000-0000-4000-8000-000000000001", text: "Pola wa menunjukkan topik." }],
  ), false);
});
