import assert from "node:assert/strict";
import test from "node:test";
import { randomUUID } from "node:crypto";
import { agentContextSchema, agentModelOutputSchema, sanitizeAgentContext } from "../../lib/ai/agent/contracts";
import { runAgent } from "../../lib/ai/agent/runtime";
import { createLearningActionTools, createNavigationTools, createReadOnlyContextTools, ToolRegistry, emptyToolInput, textResult } from "../../lib/ai/agent/tools";
import { answerPolicy, scopesForMode } from "../../lib/ai/agent/policy";
import { buildDeterministicSuggestions } from "../../lib/ai/agent/suggestions";

const context = agentContextSchema.parse({ surface: "lesson", route: "/theory/N4/grammar", program: "JLPT", level: "N4", material: "grammar" });

test("agent context never exposes an unanswered correct answer", () => {
  const safe = sanitizeAgentContext({ ...context, correctAnswer: "B", explanation: "secret", answerStatus: "unanswered" });
  assert.equal(safe.correctAnswer, undefined);
  assert.equal(safe.explanation, undefined);
});

test("agent context never exposes protected data during an active exam", () => {
  const safe = sanitizeAgentContext({ ...context, activeExam: true, correctAnswer: "B", explanation: "secret" });
  assert.equal(safe.correctAnswer, undefined);
  assert.equal(safe.answerLocked, false);
});

test("tool registry executes read tools and blocks them during active exams", async () => {
  const registry = createReadOnlyContextTools();
  const result = await registry.execute("getCurrentLearningContext", {}, { userId: "u1", requestId: randomUUID(), idempotencyKey: "x", mode: "tutor", context, });
  assert.equal(result.name, "getCurrentLearningContext");
  await assert.rejects(() => registry.execute("getCurrentLearningContext", {}, { userId: "u1", requestId: randomUUID(), idempotencyKey: "x", mode: "tutor", context: { ...context, activeExam: true }, }), /AI_ACTIVE_EXAM_TOOL_DENIED/);
});

test("navigation tools only accept same-origin application routes", async () => {
  const registry = createNavigationTools();
  const result = await registry.execute("navigateToLesson", { href: "/theory/N4/grammar", label: "Buka materi" }, { userId: "u1", requestId: randomUUID(), idempotencyKey: "x", mode: "tutor", context });
  assert.equal((result.result as { href: string }).href, "/theory/N4/grammar");
  await assert.rejects(() => registry.execute("navigateToLesson", { href: "https://evil.invalid", label: "Evil" }, { userId: "u1", requestId: randomUUID(), idempotencyKey: "x", mode: "tutor", context }), /Invalid/);
});

test("agent completes a bounded tool-call loop and returns tool events", async () => {
  const tools = createReadOnlyContextTools();
  let calls = 0;
  const result = await runAgent({
    request: { requestId: randomUUID(), userId: "u1", message: "Saya bingung", mode: "tutor", context, history: [] },
    tools,
    model: async ({ toolResults }) => {
      calls += 1;
      if (!toolResults.length) return { type: "tool_calls", calls: [{ id: "call-1", name: "getCurrentLearningContext", input: {} }] };
      return { type: "final", response: { answer: "Mari kita bahas materi ini.", citations: [], scopesUsed: ["platform_context"], suggestions: [] } };
    },
  });
  assert.equal(calls, 2);
  assert.equal(result.events.length, 2);
  assert.equal(result.response.answer, "Mari kita bahas materi ini.");
});

test("agent fails closed when the model exceeds the tool loop limit", async () => {
  const tools = new ToolRegistry().register({ name: "noop", description: "noop", input: emptyToolInput, output: textResult, modes: ["tutor"], kind: "read", execute: async () => ({ text: "ok" }) });
  await assert.rejects(() => runAgent({ request: { requestId: randomUUID(), userId: "u1", message: "x", mode: "tutor", context, history: [] }, tools, maxSteps: 1, model: async () => ({ type: "tool_calls", calls: [{ id: "1", name: "noop", input: {} }] }) }), /AI_TOOL_LOOP_LIMIT/);
});

test("learning actions receive an idempotency key and remain supplementary", async () => {
  let received: string | undefined;
  const tools = createLearningActionTools({
    createPracticeSession: async ({ idempotencyKey }) => { received = idempotencyKey; return { sessionId: "s1", href: "/ai/practice/s1", label: "Mulai latihan" }; },
    createFlashcardReview: async () => ({ sessionId: "f1", href: "/flashcards/review/f1", label: "Review flashcard" }),
    startConversationPractice: async () => ({ sessionId: "c1", href: "/ai/conversation/c1", label: "Mulai percakapan" }),
  });
  const result = await tools.execute("createPracticeSession", { topics: ["grammar"], count: 10 }, { userId: "u1", requestId: randomUUID(), idempotencyKey: "req:call", mode: "practice", context });
  assert.equal(received, "req:call");
  assert.equal((result.result as { sessionId: string }).sessionId, "s1");
  assert.equal(result.kind, "learning_action");
});

test("hybrid tutor can use general Japanese knowledge when platform retrieval is empty", () => {
  assert.deepEqual(answerPolicy({ mode: "tutor", context, hasPlatformEvidence: false }), { allowed: true, code: "general_knowledge" });
  assert.ok(scopesForMode("tutor", context).includes("general_japanese"));
});

test("practice mode refuses answer leakage before a learner submits", () => {
  assert.deepEqual(answerPolicy({ mode: "practice", context: { ...context, surface: "quiz", answerStatus: "unanswered", answerLocked: false }, hasPlatformEvidence: true }), { allowed: false, code: "answer_not_locked" });
});

test("suggestions are deterministic and prioritize the weakest topic", () => {
  const suggestions = buildDeterministicSuggestions({ ...context, weaknesses: [{ category: "grammar", accuracy: 51, attempts: 8 }, { category: "kanji", accuracy: 82, attempts: 10 }], recentMistakes: ["は vs が"] });
  assert.equal(suggestions[0].id, "practice-weakest-topic");
  assert.equal(suggestions[0].input && (suggestions[0].input as { topic: string }).topic, "grammar");
});

test("agent accepts a provider response without the optional final wrapper", () => {
  const parsed = agentModelOutputSchema.parse({ answer: "Nama saya Ilham dalam bahasa Jepang adalah 私の名前はイルハムです。", citations: [], scopesUsed: ["general_japanese"], suggestions: [] });
  assert.equal(parsed.type, "final");
  if (parsed.type === "final") assert.match(parsed.response.answer, /イルハム/);
});
