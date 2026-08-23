import assert from "node:assert/strict";
import test from "node:test";
import { OpenAiCompatibleProvider } from "../../lib/ai/provider/openai-compatible";
import { classifyAiGenerationFailure, reliableGenerate } from "../../lib/ai/provider/reliability";

test("provider failures are normalized into safe public states", () => {
  assert.equal(classifyAiGenerationFailure(new DOMException("Timed out", "TimeoutError")), "timeout");
  assert.equal(classifyAiGenerationFailure(new Error("AI_PROVIDER_503")), "provider_unavailable");
  assert.equal(classifyAiGenerationFailure(new Error("AI_CIRCUIT_OPEN")), "provider_unavailable");
  assert.equal(classifyAiGenerationFailure(new TypeError("fetch failed")), "provider_unavailable");
  assert.equal(classifyAiGenerationFailure(new Error("AI_CITATION_INVALID")), "generation_failed");
});

test("a single timeout is retried before the provider is treated as unavailable", async () => {
  let calls = 0;
  const provider = {
    generate: async () => {
      calls += 1;
      if (calls === 1) throw new DOMException("Timed out", "TimeoutError");
      return { content: "{}", inputTokens: 1, outputTokens: 1, usageKind: "verified" as const, model: "test" };
    },
    stream: async function* () { yield { type: "done" as const }; },
    healthCheck: async () => ({ ok: true, latencyMs: 0 }),
    capabilities: () => ({ streaming: false, structuredOutput: true, usage: true, contextLimit: 1_000 }),
  };
  const result = await reliableGenerate(provider, { messages: [{ role: "user", content: "test" }], maxTokens: 1 }, "timeout-retry-test");
  assert.equal(result.attempts, 2);
  assert.equal(calls, 2);
});

test("OpenAI-compatible adapter reports verified provider usage", async (context) => {
  const originalFetch = globalThis.fetch;
  context.after(() => { globalThis.fetch = originalFetch; });
  globalThis.fetch = async (_input, init) => {
    assert.equal(init?.method, "POST");
    assert.equal((init?.headers as Record<string, string>).authorization, "Bearer secret");
    const body = JSON.parse(String(init?.body));
    assert.equal(body.reasoning_effort, "none");
    assert.deepEqual(body.thinking, { type: "disabled" });
    assert.deepEqual(body.response_format, { type: "json_object" });
    return Response.json({ choices: [{ message: { content: "{\"answer\":\"はい\"}" } }], usage: { prompt_tokens: 12, completion_tokens: 4 } });
  };
  const provider = new OpenAiCompatibleProvider({ baseUrl: "https://provider.invalid", apiKey: "secret", model: "pilot", capabilities: { streaming: false, structuredOutput: true, usage: true, contextLimit: null } });
  const result = await provider.generate({ messages: [{ role: "user", content: "test" }], maxTokens: 20, reasoningMode: "disabled" });
  assert.equal(result.content, "{\"answer\":\"はい\"}");
  assert.equal(result.inputTokens, 12);
  assert.equal(result.usageKind, "verified");
});

test("OpenAI-compatible adapter rejects output truncated by the provider", async (context) => {
  const originalFetch = globalThis.fetch;
  context.after(() => { globalThis.fetch = originalFetch; });
  globalThis.fetch = async () => Response.json({ choices: [{ finish_reason: "length", message: { content: "{\"answer\":" } }] });
  const provider = new OpenAiCompatibleProvider({ baseUrl: "https://provider.invalid", apiKey: "secret", model: "pilot", capabilities: { streaming: false, structuredOutput: true, usage: false, contextLimit: null } });
  await assert.rejects(() => provider.generate({ messages: [{ role: "user", content: "test" }], maxTokens: 20 }), /AI_PROVIDER_TRUNCATED_OUTPUT/);
});

test("non-streaming provider has a complete stream fallback", async (context) => {
  const originalFetch = globalThis.fetch;
  context.after(() => { globalThis.fetch = originalFetch; });
  globalThis.fetch = async () => Response.json({ choices: [{ message: { content: "jawaban" } }] });
  const provider = new OpenAiCompatibleProvider({ baseUrl: "https://provider.invalid", apiKey: "secret", model: "pilot", capabilities: { streaming: false, structuredOutput: false, usage: false, contextLimit: null } });
  const events = [];
  for await (const event of provider.stream({ messages: [{ role: "user", content: "test" }], maxTokens: 20 })) events.push(event);
  assert.deepEqual(events.map((event) => event.type), ["delta", "usage", "done"]);
});
