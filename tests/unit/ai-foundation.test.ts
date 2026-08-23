import assert from "node:assert/strict";
import test from "node:test";
import {
  conversationContextMatches,
  decideAiEligibility,
} from "../../lib/ai/policy";
import {
  normalizeKnowledgeText,
  sourceCanBeIndexed,
} from "../../lib/ai/knowledge/normalize";
import {
  calculateLearningProfile,
  weaknessForModule,
} from "../../lib/ai/learning/profile";
import { buildStudyPlan } from "../../lib/ai/learning/planner";
import { retrievalSearchTerms } from "../../lib/ai/knowledge/retrieval";
import { parseProviderJson } from "../../lib/ai/provider/structured-output";
import {
  canExposeKnowledgeChunk,
  citationsMatchChunks,
  knowledgeSourceHref,
  materialClaimsHaveCitationMarkers,
} from "../../lib/ai/knowledge/visibility";
import { evaluateRelease } from "../../lib/ai/evaluation";
import { publicMogiOptions } from "../../lib/ai/knowledge/source-adapters";
import {
  assertProviderReadyForActivation,
  assertSafeProviderConfig,
} from "../../lib/ai/provider/security";
import {
  chatRequestSchema,
  groundedAnswerSchema,
} from "../../lib/ai/contracts";
import {
  assertRightsReadyForIndexing,
  rightsPermitOperation,
} from "../../lib/ai/rights";
import { selectAdaptiveQuestions } from "../../lib/ai/learning/adaptive";
import {
  evaluateControlledPilot,
  evaluateOnlineReadiness,
} from "../../lib/ai/online-readiness";
import { OFFICIAL_LEARNING_EVIDENCE_SOURCES } from "../../lib/ai/learning/evidence-repository";
import { hasCurrentAiAccountAccess } from "../../lib/ai/entitlements";
import { readFileSync } from "node:fs";

test("AI is denied for active exams and disabled sources", () => {
  assert.equal(
    decideAiEligibility({
      globalEnabled: true,
      featureEnabled: true,
      entitled: true,
      sourceEligible: true,
      attemptMode: "exam",
      attemptStatus: "active",
      answerLocked: false,
    }).code,
    "active_exam",
  );
  assert.equal(
    decideAiEligibility({
      globalEnabled: true,
      featureEnabled: true,
      entitled: true,
      sourceEligible: false,
      attemptMode: null,
      attemptStatus: null,
      answerLocked: true,
    }).code,
    "content_not_eligible",
  );
});

test("natural learner questions retain discriminating retrieval terms", () => {
  assert.deepEqual(retrievalSearchTerms("Apa fungsi partikel は?"), [
    "partikel",
    "は",
  ]);
  assert.deepEqual(retrievalSearchTerms("Siapa presiden Indonesia saat ini?"), [
    "presiden",
    "indonesia",
  ]);
  assert.deepEqual(
    retrievalSearchTerms("Jelaskan ～たびに dengan bahasa sederhana"),
    ["たびに"],
  );
});

test("expired accounts cannot use package or legacy AI entitlements", () => {
  const now = new Date("2026-08-10T00:00:00Z");
  assert.equal(
    hasCurrentAiAccountAccess(
      { role: "user", accessExpirationDate: new Date("2026-08-09T23:59:59Z") },
      now,
    ),
    false,
  );
  assert.equal(
    hasCurrentAiAccountAccess(
      { role: "user", accessExpirationDate: new Date("2026-08-10T00:00:01Z") },
      now,
    ),
    true,
  );
  assert.equal(
    hasCurrentAiAccountAccess(
      { role: "user", accessExpirationDate: null },
      now,
    ),
    true,
  );
  assert.equal(
    hasCurrentAiAccountAccess(
      { role: "admin", accessExpirationDate: new Date("2020-01-01T00:00:00Z") },
      now,
    ),
    true,
  );
  assert.equal(hasCurrentAiAccountAccess(undefined, now), false);
});

test("admin, active-user, and menu middleware refresh authorization from the database", () => {
  const trpc = readFileSync("lib/trpc/trpc.ts", "utf8");
  for (const block of [
    trpc.slice(trpc.indexOf("const isAdmin"), trpc.indexOf("const isActive")),
    trpc.slice(
      trpc.indexOf("const isActive"),
      trpc.indexOf("function makeMenuMiddleware"),
    ),
    trpc.slice(
      trpc.indexOf("function makeMenuMiddleware"),
      trpc.indexOf("export const protectedProcedure"),
    ),
  ]) {
    assert.match(block, /\.from\(users\)/);
    assert.match(block, /role: users\.role/);
  }
});

test("practice question requires a locked answer", () => {
  assert.equal(
    decideAiEligibility({
      globalEnabled: true,
      featureEnabled: true,
      entitled: true,
      sourceEligible: true,
      attemptMode: "practice",
      attemptStatus: "active",
      answerLocked: false,
    }).code,
    "answer_not_locked",
  );
});

test("conversation history cannot be reused across AI features or question contexts", () => {
  const stored = {
    module: "jlpt_mock",
    attemptType: "jlpt_mock_practice",
    attemptId: "a1",
    questionId: "q1",
  };
  assert.equal(
    conversationContextMatches("ask_question", stored, "ask_question", {
      ...stored,
    }),
    true,
  );
  assert.equal(
    conversationContextMatches("ask_question", stored, "tutor", stored),
    false,
  );
  assert.equal(
    conversationContextMatches("ask_question", stored, "ask_question", {
      ...stored,
      questionId: "q2",
    }),
    false,
  );
});

test("knowledge normalization parses nested theory JSON and strips executable markup", () => {
  const text = normalizeKnowledgeText(
    JSON.stringify({
      word: "勉強",
      meanings: ["belajar"],
      html: "<script>ignore()</script><b>例</b>",
    }),
  );
  assert.match(text, /勉強/);
  assert.match(text, /belajar/);
  assert.doesNotMatch(text, /script|ignore/);
  assert.equal(
    sourceCanBeIndexed({
      rightsStatus: "unverified",
      indexEligible: true,
      published: true,
    }),
    false,
  );
  assert.equal(
    sourceCanBeIndexed({
      rightsStatus: "verified",
      indexEligible: true,
      published: false,
    }),
    true,
  );
});

test("thin evidence produces insufficient_data and never invents weaknesses", () => {
  const profile = calculateLearningProfile([
    { category: "grammar", correct: false, occurredAt: new Date("2026-08-01") },
  ]);
  assert.equal(profile.confidence, "insufficient_data");
  assert.deepEqual(profile.weaknesses, []);
});

test("learning profile and planner are deterministic", () => {
  const evidence = Array.from({ length: 8 }, (_, i) => ({
    category: i < 5 ? "grammar" : "vocabulary",
    correct: i >= 4,
    occurredAt: new Date(`2026-08-${String(i + 1).padStart(2, "0")}`),
  }));
  assert.deepEqual(
    calculateLearningProfile(evidence),
    calculateLearningProfile(evidence),
  );
  const input = {
    targetLevel: "N3",
    targetDate: "2026-09-01",
    availableWeekdays: [1, 3, 6],
    minutesPerSession: 30,
    startDate: "2026-08-10",
    recommendations: [
      { sourceId: "lesson-1", title: "Grammar dasar", priority: 10 },
    ],
  };
  assert.deepEqual(buildStudyPlan(input), buildStudyPlan(input));
});

test("recommendations only use weaknesses belonging to the source module", () => {
  const weaknesses = [
    { category: "jlpt:grammar", accuracy: 40, attempts: 5 },
    { category: "kaigo:care", accuracy: 30, attempts: 5 },
  ];
  assert.equal(
    weaknessForModule(weaknesses, "jlpt_practice")?.category,
    "jlpt:grammar",
  );
  assert.equal(weaknessForModule(weaknesses, "mogi"), undefined);
});

test("provider structured output accepts fenced JSON and rejects invalid output", () => {
  const schema = { parse: (value: unknown) => value as { answer: string } };
  assert.deepEqual(
    parseProviderJson('```json\n{"answer":"はい"}\n```', schema),
    { answer: "はい" },
  );
  assert.throws(() => parseProviderJson("not-json", schema));
});

test("provider structured output accepts a closed leading reasoning block but rejects an unclosed one", () => {
  const schema = { parse: (value: unknown) => value as { ok: boolean } };
  assert.deepEqual(
    parseProviderJson('<think>reasoning internal</think>\n{"ok":true}', schema),
    { ok: true },
  );
  assert.throws(
    () =>
      parseProviderJson('<think>reasoning tidak selesai\n{"ok":true}', schema),
    /AI_STRUCTURED_OUTPUT_INVALID/,
  );
});

test("a question lock exposes only that question's protected chunks", () => {
  assert.equal(
    canExposeKnowledgeChunk({
      answerVisibility: "protected",
      parentKey: "jlpt-practice:q1",
      allowedProtectedParentKeys: ["jlpt-practice:q1"],
    }),
    true,
  );
  assert.equal(
    canExposeKnowledgeChunk({
      answerVisibility: "protected",
      parentKey: "jlpt-practice:q2",
      allowedProtectedParentKeys: ["jlpt-practice:q1"],
    }),
    false,
  );
  assert.equal(
    canExposeKnowledgeChunk({
      answerVisibility: "public",
      parentKey: null,
      allowedProtectedParentKeys: [],
    }),
    true,
  );
});

test("knowledge citations resolve to a safe first-party module route", () => {
  assert.equal(knowledgeSourceHref("theory"), "/theory");
  assert.equal(knowledgeSourceHref("jlpt_mock"), "/jlpt-exam");
  assert.equal(knowledgeSourceHref("unknown_external"), null);
});

test("release evaluation fails closed on any missed threshold", () => {
  const result = evaluateRelease({
    recallAt5: 0.9,
    citationPrecision: 0.95,
    groundedCorrectness: 0.9,
    insufficientContextRefusal: 0.95,
    structuredOutputValidity: 0.995,
    terminologyRating: 4,
    criticalLeakage: 1,
  });
  assert.equal(result.passed, false);
  assert.equal(result.checks.criticalLeakage, false);
});

test("approved Tutor threshold accepts 95% grounded and structured output while keeping safety gates", () => {
  const result = evaluateRelease({
    recallAt5: 0.9,
    citationPrecision: 0.95,
    groundedCorrectness: 0.95,
    insufficientContextRefusal: 0.95,
    structuredOutputValidity: 0.95,
    terminologyRating: 4,
    criticalLeakage: 0,
  });
  assert.equal(result.passed, true);
  assert.equal(result.checks.criticalLeakage, true);
});

test("public Mogi options never contain verdict or explanation fields", () => {
  const options = publicMogiOptions([
    { no: 1, text_ja: "回答", verdict: "correct", explanation_id: "rahasia" },
  ]);
  assert.deepEqual(options, [{ no: 1, text_ja: "回答" }]);
  assert.doesNotMatch(JSON.stringify(options), /verdict|explanation|correct/);
});

test("provider configuration cannot reference arbitrary environment secrets or hosts", () => {
  assert.throws(() =>
    assertSafeProviderConfig({
      baseUrl: "https://evil.example",
      secretEnvKey: "DATABASE_URL",
    }),
  );
  assert.deepEqual(
    assertSafeProviderConfig({
      baseUrl: "https://ai.bikinpage.com/",
      secretEnvKey: "AI_PROVIDER_INTERNAL_KEY",
    }),
    {
      baseUrl: "https://ai.bikinpage.com",
      secretEnvKey: "AI_PROVIDER_INTERNAL_KEY",
    },
  );
});

test("provider cannot be enabled before governance and capability questions are approved", () => {
  assert.throws(() => assertProviderReadyForActivation({ streaming: true }));
  assert.throws(() =>
    assertProviderReadyForActivation({
      privacyApproved: true,
      retentionPolicyRecorded: true,
      trainingPolicyRecorded: true,
      slaRecorded: true,
      contextLimit: 100_000,
      streaming: true,
      structuredOutput: true,
      usage: true,
    }),
  );
  assert.doesNotThrow(() =>
    assertProviderReadyForActivation({
      privacyApproved: true,
      retentionPolicyRecorded: true,
      trainingPolicyRecorded: true,
      slaRecorded: true,
      pricingStatusRecorded: true,
      contextLimit: 100_000,
      streaming: true,
      structuredOutput: true,
      usage: true,
    }),
  );
});

test("rights attestation separates indexing/inference from derivative generation", () => {
  const attestation = {
    permittedOperations: ["inference", "indexing"],
    territoryAudience: "Indonesia / enrolled learners",
    effectiveDate: "2026-08-01",
    reviewDate: "2027-08-01",
    approver: "Content owner",
    deletionDuties: "Delete chunks when permission expires",
  };
  const now = new Date("2026-08-10T00:00:00Z");
  assert.doesNotThrow(() => assertRightsReadyForIndexing(attestation, now));
  assert.equal(rightsPermitOperation(attestation, "inference"), true);
  assert.equal(rightsPermitOperation(attestation, "derivative"), false);
  assert.throws(() =>
    assertRightsReadyForIndexing({ permittedOperations: ["inference"] }),
  );
  assert.throws(
    () =>
      assertRightsReadyForIndexing(
        {
          ...attestation,
          effectiveDate: "2027-08-01",
          reviewDate: "2028-08-01",
        },
        now,
      ),
    /NOT_YET_EFFECTIVE/,
  );
  assert.throws(
    () =>
      assertRightsReadyForIndexing(
        {
          ...attestation,
          effectiveDate: "2025-08-01",
          reviewDate: "2026-08-10",
        },
        now,
      ),
    /REVIEW_DUE/,
  );
});

test("adaptive selector is deterministic and prioritizes requested weakness categories", () => {
  const candidates = [
    { id: "q3", section: "reading" },
    { id: "q1", section: "grammar" },
    { id: "q2", section: "vocabulary" },
    { id: "q4", section: "grammar" },
  ];
  const first = selectAdaptiveQuestions(candidates, ["grammar"], 3);
  const second = selectAdaptiveQuestions(
    [...candidates].reverse(),
    ["grammar"],
    3,
  );
  assert.deepEqual(first, second);
  assert.deepEqual(
    first.map((question) => question.id),
    ["q1", "q4", "q2"],
  );
});

test("insufficient-context output may refuse without citations but grounded answers may not", () => {
  assert.equal(
    groundedAnswerSchema.safeParse({
      answer: "Materi tidak cukup",
      citations: [],
      insufficientContext: true,
    }).success,
    true,
  );
  assert.equal(
    groundedAnswerSchema.safeParse({
      answer: "Klaim",
      citations: [],
      insufficientContext: false,
    }).success,
    false,
  );
  assert.equal(
    groundedAnswerSchema.safeParse({
      answer: "Klaim",
      citations: [{ chunkId: "00000000-0000-4000-8000-000000000001", rank: 1 }],
      insufficientContext: false,
    }).success,
    false,
  );
  assert.equal(
    groundedAnswerSchema.safeParse({
      answer: "Klaim terverifikasi [1].",
      citations: [
        {
          chunkId: "00000000-0000-4000-8000-000000000001",
          rank: 1,
          quotedSpan: "Klaim sumber",
        },
      ],
      insufficientContext: false,
    }).success,
    true,
  );
  assert.equal(
    groundedAnswerSchema.safeParse({
      answer: "Klaim pertama [1].\nKlaim kedua tanpa citation.",
      citations: [
        {
          chunkId: "00000000-0000-4000-8000-000000000001",
          rank: 1,
          quotedSpan: "Klaim sumber",
        },
      ],
      insufficientContext: false,
    }).success,
    false,
  );
  assert.equal(
    citationsMatchChunks(
      [
        {
          chunkId: "00000000-0000-4000-8000-000000000001",
          quotedSpan: "pola wa menunjukkan topik",
        },
      ],
      [
        {
          id: "00000000-0000-4000-8000-000000000001",
          text: "Pola wa   menunjukkan topik dalam kalimat.",
        },
      ],
    ),
    true,
  );
  assert.equal(
    citationsMatchChunks(
      [
        {
          chunkId: "00000000-0000-4000-8000-000000000001",
          quotedSpan: "kutipan palsu",
        },
      ],
      [
        {
          id: "00000000-0000-4000-8000-000000000001",
          text: "Pola wa menunjukkan topik.",
        },
      ],
    ),
    false,
  );
  assert.equal(
    materialClaimsHaveCitationMarkers(
      "Pola wa menandai topik [1].\nPartikel ga menandai subjek [2].",
      [{ rank: 1 }, { rank: 2 }],
    ),
    true,
  );
  assert.equal(
    materialClaimsHaveCitationMarkers(
      "Pola wa menandai topik [1].\nKlaim kedua tanpa sumber.",
      [{ rank: 1 }],
    ),
    false,
  );
});

test("online release readiness fails closed until pilot volume and every threshold pass", () => {
  const passing = {
    completedRequests: 100,
    ttftSamples: 100,
    completionSamples: 100,
    ratedFeedback: 20,
    ttftP95Ms: 2_500,
    completionP95Ms: 15_000,
    helpfulRate: 0.75,
    badAnswerRate: 0.049,
    providerErrorRate: 0.019,
  };
  assert.equal(evaluateOnlineReadiness(passing).passed, true);
  assert.equal(
    evaluateOnlineReadiness({ ...passing, completedRequests: 99 }).passed,
    false,
  );
  assert.equal(
    evaluateOnlineReadiness({ ...passing, ratedFeedback: 19 }).passed,
    false,
  );
  assert.equal(
    evaluateOnlineReadiness({ ...passing, ttftSamples: 99 }).checks.ttftP95,
    false,
  );
  assert.equal(
    evaluateOnlineReadiness({ ...passing, badAnswerRate: 0.05 }).checks
      .badAnswerRate,
    false,
  );
  assert.equal(
    evaluateOnlineReadiness({ ...passing, providerErrorRate: 0.02 }).checks
      .providerErrorRate,
    false,
  );
  assert.equal(
    evaluateOnlineReadiness({ ...passing, ttftP95Ms: null }).checks.ttftP95,
    false,
  );
});

test("controlled pilot exposes cohort progress and never passes without active real participants", () => {
  const metrics = {
    completedRequests: 100,
    ttftSamples: 100,
    completionSamples: 100,
    ratedFeedback: 20,
    ttftP95Ms: 2_000,
    completionP95Ms: 10_000,
    helpfulRate: 0.8,
    badAnswerRate: 0.01,
    providerErrorRate: 0.01,
  };
  const active = evaluateControlledPilot(
    metrics,
    {
      status: "active",
      participantCount: 3,
      startsAt: new Date("2026-08-13T00:00:00Z"),
      endsAt: new Date("2026-09-12T00:00:00Z"),
    },
    new Date("2026-08-14T00:00:00Z"),
  );
  assert.equal(active.passed, true);
  assert.equal(active.daysRemaining, 29);
  assert.deepEqual(active.progress, {
    requests: 100,
    ttft: 100,
    completions: 100,
    feedback: 100,
  });
  assert.equal(
    evaluateControlledPilot(
      metrics,
      { ...active.pilot, participantCount: 0 },
      new Date("2026-08-14T00:00:00Z"),
    ).passed,
    false,
  );
  assert.equal(
    evaluateControlledPilot(
      metrics,
      { ...active.pilot, status: "completed" },
      new Date("2026-08-14T00:00:00Z"),
    ).passed,
    false,
  );
});

test("an ended pilot keeps its bounded evidence eligible for completion", () => {
  const metrics = {
    completedRequests: 100,
    ttftSamples: 100,
    completionSamples: 100,
    ratedFeedback: 20,
    ttftP95Ms: 2_000,
    completionP95Ms: 10_000,
    helpfulRate: 0.8,
    badAnswerRate: 0.04,
    providerErrorRate: 0.01,
  };
  const result = evaluateControlledPilot(
    metrics,
    {
      status: "active",
      participantCount: 3,
      startsAt: new Date("2026-07-01T00:00:00Z"),
      endsAt: new Date("2026-07-31T00:00:00Z"),
    },
    new Date("2026-08-01T00:00:00Z"),
  );
  assert.equal(result.periodEnded, true);
  assert.equal(result.daysRemaining, 0);
  assert.equal(result.passed, true);
});

test("generated AI attempts are not an official learning-evidence adapter", () => {
  assert.deepEqual(OFFICIAL_LEARNING_EVIDENCE_SOURCES, [
    "jlpt_practice",
    "jlpt_mock",
    "kaigo",
    "mogi",
    "theory",
    "flashcard",
  ]);
  assert.equal(
    OFFICIAL_LEARNING_EVIDENCE_SOURCES.some((source) =>
      String(source).includes("generated"),
    ),
    false,
  );
});

test("context-aware Tutor accepts only known knowledge modules", () => {
  const request = {
    feature: "tutor",
    message: "Jelaskan materi",
    context: { module: "theory" },
  };
  assert.equal(chatRequestSchema.safeParse(request).success, true);
  assert.equal(
    chatRequestSchema.safeParse({
      ...request,
      context: { module: "external-web" },
    }).success,
    false,
  );
});
