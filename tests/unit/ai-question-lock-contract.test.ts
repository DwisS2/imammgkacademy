import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { validateGeneratedAttemptAnswers } from "../../lib/ai/generated-exercise";
import { effectiveAiLimits } from "../../lib/ai/limits";

test("Ask AI verifies answer membership before protected-context retrieval and lock insertion", () => {
  const router = readFileSync("lib/trpc/routers/ai.ts", "utf8");
  const procedure = router.slice(
    router.indexOf("prepareQuestionLock:"),
    router.indexOf("getLearningProfile:"),
  );

  assert.match(procedure, /innerJoin\(jlptSessionQuestions/);
  assert.ok(
    procedure.indexOf("if (!valid)") <
      procedure.indexOf("retrieveDirectQuestionContext(tx"),
  );
  assert.ok(
    procedure.indexOf("retrieveDirectQuestionContext(tx") <
      procedure.indexOf("insert(aiQuestionLocks)"),
  );
});

test("generated exercise answers cannot be revealed during an active exam", () => {
  const router = readFileSync("lib/trpc/routers/ai.ts", "utf8");
  const procedure = router.slice(
    router.indexOf("submitGeneratedAttempt:"),
    router.indexOf("generateStudyPlan:"),
  );

  assert.match(procedure, /hasActiveExam\(ctx\.db, ctx\.user\.id\)/);
  assert.ok(
    procedure.indexOf("hasActiveExam") <
      procedure.indexOf("correctAnswer: aiGeneratedQuestions.correctAnswer"),
  );
});

test("generated exercise explanations require one valid answer per question", () => {
  const questions = [
    { orderIndex: 0, options: ["A", "B"] },
    { orderIndex: 1, options: ["C", "D"] },
  ];
  assert.equal(validateGeneratedAttemptAnswers(questions, {}), false);
  assert.equal(validateGeneratedAttemptAnswers(questions, { 0: "A" }), false);
  assert.equal(
    validateGeneratedAttemptAnswers(questions, { 0: "A", 1: "X" }),
    false,
  );
  assert.equal(
    validateGeneratedAttemptAnswers(questions, { 0: "A", 1: "D", 2: "extra" }),
    false,
  );
  assert.equal(
    validateGeneratedAttemptAnswers(questions, { 0: "A", 1: "D" }),
    true,
  );
});

test("deterministic adaptive and planner mutations enforce active config with atomic quota reservation", () => {
  const router = readFileSync("lib/trpc/routers/ai.ts", "utf8");
  const adaptive = router.slice(
    router.indexOf("generateAdaptiveSession:"),
    router.indexOf("generateSupplementaryExercise:"),
  );
  const planner = router.slice(
    router.indexOf("generateStudyPlan:"),
    router.indexOf("submitFeedback:"),
  );

  for (const procedure of [adaptive, planner]) {
    assert.match(procedure, /resolveAiFeatureConfig/);
    assert.match(procedure, /reserveAiUsage/);
    assert.match(procedure, /status: "success"/);
    assert.match(procedure, /status: "error"/);
  }
});

test("generated exercise persistence closes the usage reservation atomically or records an error", () => {
  const router = readFileSync("lib/trpc/routers/ai.ts", "utf8");
  const procedure = router.slice(
    router.indexOf("generateSupplementaryExercise:"),
    router.indexOf("submitGeneratedAttempt:"),
  );
  const persistence = procedure.slice(procedure.indexOf("let saved"));

  assert.match(persistence, /transaction\(async \(tx\)/);
  assert.ok(
    persistence.indexOf("insert(aiGeneratedExercises)") <
      persistence.indexOf('status: "success"'),
  );
  assert.match(persistence, /AI_GENERATED_EXERCISE_PERSIST_FAILED/);
  assert.match(persistence, /status: "error"/);
});

test("generated practice reports an unavailable feature before provider configuration", () => {
  const router = readFileSync("lib/trpc/routers/ai.ts", "utf8");
  const procedure = router.slice(
    router.indexOf("generateSupplementaryExercise:"),
    router.indexOf("submitGeneratedAttempt:"),
  );

  assert.match(
    procedure,
    /if \(!feature\) throw new TRPCError\(\{ code: "FORBIDDEN", message: "Latihan buatan AI belum tersedia" \}\)/,
  );
  assert.ok(
    procedure.indexOf("if (!feature)") <
      procedure.indexOf("if (!feature.providerConfigId)"),
  );
});

test("grounded chat persists messages, citations, and usage state atomically", () => {
  const route = readFileSync("app/api/ai/chat/route.ts", "utf8");
  const groundedPersistence = route.slice(
    route.indexOf("const savedTurn = await db.transaction"),
    route.indexOf("const events = validatedAnswerEvents"),
  );
  const refusalPersistence = route.slice(
    route.indexOf("const saved = await db.transaction"),
    route.indexOf("return json({ answer: saved.refusal.content"),
  );

  for (const persistence of [groundedPersistence, refusalPersistence]) {
    assert.match(persistence, /tx\.insert\(aiMessages\)/);
    assert.match(persistence, /tx\s*\.update\(aiUsageEvents\)/);
  }
  assert.match(groundedPersistence, /tx\.insert\(aiCitations\)/);
  assert.doesNotMatch(groundedPersistence, /db\.insert\(aiMessages\)/);
});

test("new chat conversations are created only after quota reservation inside turn persistence", () => {
  const route = readFileSync("app/api/ai/chat/route.ts", "utf8");
  const beforeFirstReservation = route.slice(
    route.indexOf("const [conversation]"),
    route.indexOf("const reservation = await reserveAiUsage"),
  );

  assert.doesNotMatch(beforeFirstReservation, /insert\(aiConversations\)/);
  assert.match(
    route,
    /conversation\s*\?\?\s*\(\s*await tx\s*\.insert\(aiConversations\)/,
  );
});

test("package limits override feature defaults independently", () => {
  const feature = {
    dailyLimit: 30,
    inputTokenLimit: 100_000,
    outputTokenLimit: 20_000,
  };
  assert.deepEqual(
    effectiveAiLimits(feature, {
      dailyLimit: 5,
      inputTokenLimit: null,
      outputTokenLimit: 2_000,
    }),
    { requests: 5, inputTokens: 100_000, outputTokens: 2_000 },
  );
});
