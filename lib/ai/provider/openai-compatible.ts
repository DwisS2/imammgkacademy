import type { AiGenerateRequest, AiGenerateResult, AiProvider, AiStreamEvent, ProviderCapabilities, ProviderHealth } from "./types";

type Config = { baseUrl: string; apiKey: string; model: string; capabilities: ProviderCapabilities; timeoutMs?: number };

function estimateTokens(text: string) { return Math.max(1, Math.ceil(text.length / 4)); }
function messageText(input: AiGenerateRequest) {
  return input.messages.map((message) => typeof message.content === "string" ? message.content : message.content.map((part) => part.type === "text" ? part.text : `[image:${part.image_url.url.length}]`).join(" ")).join("\n");
}

export class OpenAiCompatibleProvider implements AiProvider {
  constructor(private readonly config: Config) {}
  capabilities() { return this.config.capabilities; }

  private async request(input: AiGenerateRequest, stream: boolean) {
    const timeout = AbortSignal.timeout(this.config.timeoutMs ?? 20_000);
    const signal = input.signal ? AbortSignal.any([input.signal, timeout]) : timeout;
    return fetch(`${this.config.baseUrl.replace(/\/$/, "")}/v1/chat/completions`, {
      method: "POST", signal,
      headers: { authorization: `Bearer ${this.config.apiKey}`, "content-type": "application/json" },
      body: JSON.stringify({ model: this.config.model, messages: input.messages, temperature: input.temperature ?? 0.2, max_tokens: input.maxTokens, stream, ...(this.config.capabilities.structuredOutput ? { response_format: { type: "json_object" } } : {}), ...(input.reasoningMode === "disabled" ? { reasoning_effort: "none", thinking: { type: "disabled" } } : {}) }),
    });
  }

  async generate(input: AiGenerateRequest): Promise<AiGenerateResult> {
    const response = await this.request(input, false);
    if (!response.ok) throw new Error(`AI_PROVIDER_${response.status}`);
    const body = await response.json() as { choices?: Array<{ finish_reason?: string | null; message?: { content?: string } }>; usage?: { prompt_tokens?: number; completion_tokens?: number } };
    const choice = body.choices?.[0];
    if (choice?.finish_reason === "length") throw new Error("AI_PROVIDER_TRUNCATED_OUTPUT");
    const content = choice?.message?.content;
    if (typeof content !== "string") throw new Error("AI_PROVIDER_INVALID_RESPONSE");
    return { content, inputTokens: body.usage?.prompt_tokens ?? estimateTokens(messageText(input)), outputTokens: body.usage?.completion_tokens ?? estimateTokens(content), usageKind: body.usage ? "verified" : "estimated", model: this.config.model };
  }

  async *stream(input: AiGenerateRequest): AsyncIterable<AiStreamEvent> {
    if (!this.config.capabilities.streaming) {
      const result = await this.generate(input);
      yield { type: "delta", text: result.content };
      yield { type: "usage", inputTokens: result.inputTokens, outputTokens: result.outputTokens, usageKind: result.usageKind };
      yield { type: "done" };
      return;
    }
    const response = await this.request(input, true);
    if (!response.ok || !response.body) throw new Error(`AI_PROVIDER_${response.status}`);
    const reader = response.body.pipeThrough(new TextDecoderStream()).getReader();
    let buffer = "";
    let output = "";
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      buffer += value;
      const lines = buffer.split("\n"); buffer = lines.pop() ?? "";
      for (const line of lines) {
        if (!line.startsWith("data:")) continue;
        const data = line.slice(5).trim();
        if (!data || data === "[DONE]") continue;
        const parsed = JSON.parse(data) as { choices?: Array<{ delta?: { content?: string } }>; usage?: { prompt_tokens?: number; completion_tokens?: number } };
        const delta = parsed.choices?.[0]?.delta?.content;
        if (delta) { output += delta; yield { type: "delta", text: delta }; }
        if (parsed.usage) yield { type: "usage", inputTokens: parsed.usage.prompt_tokens ?? 0, outputTokens: parsed.usage.completion_tokens ?? estimateTokens(output), usageKind: "verified" };
      }
    }
    if (!this.config.capabilities.usage) yield { type: "usage", inputTokens: estimateTokens(messageText(input)), outputTokens: estimateTokens(output), usageKind: "estimated" };
    yield { type: "done" };
  }

  async healthCheck(): Promise<ProviderHealth> {
    const started = Date.now();
    try { await this.generate({ messages: [{ role: "user", content: "Jawab OK." }], maxTokens: 4 }); return { ok: true, latencyMs: Date.now() - started }; }
    catch (error) { return { ok: false, latencyMs: Date.now() - started, error: error instanceof Error ? error.message : "unknown" }; }
  }
}
