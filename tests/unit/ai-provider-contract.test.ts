import assert from "node:assert/strict";
import test from "node:test";
import { OpenAiCompatibleProvider } from "../../lib/ai/provider/openai-compatible";
import { classifyAiGenerationFailure } from "../../lib/ai/provider/reliability";

test("provider failures are normalized into safe public states", () => {
  assert.equal(classifyAiGenerationFailure(new DOMException("Timed out", "TimeoutError")), "timeout");
  assert.equal(classifyAiGenerationFailure(new Error("AI_PROVIDER_503")), "provider_unavailable");
  assert.equal(classifyAiGenerationFailure(new Error("AI_CIRCUIT_OPEN")), "provider_unavailable");
  assert.equal(classifyAiGenerationFailure(new TypeError("fetch failed")), "provider_unavailable");
  assert.equal(classifyAiGenerationFailure(new Error("AI_CITATION_INVALID")), "generation_failed");
});

test("OpenAI-compatible adapter reports verified provider usage", async (context) => {
  const originalFetch = globalThis.fetch;
  context.after(() => { globalThis.fetch = originalFetch; });
  globalThis.fetch = async (_input, init) => {
    assert.equal(init?.method, "POST");
    assert.equal((init?.headers as Record<string, string>).authorization, "Bearer secret");
    return Response.json({ choices: [{ message: { content: "{\"answer\":\"はい\"}" } }], usage: { prompt_tokens: 12, completion_tokens: 4 } });
  };
  const provider = new OpenAiCompatibleProvider({ baseUrl: "https://provider.invalid", apiKey: "secret", model: "pilot", capabilities: { streaming: false, structuredOutput: false, usage: true, contextLimit: null } });
  const result = await provider.generate({ messages: [{ role: "user", content: "test" }], maxTokens: 20 });
  assert.equal(result.content, "{\"answer\":\"はい\"}");
  assert.equal(result.inputTokens, 12);
  assert.equal(result.usageKind, "verified");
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
