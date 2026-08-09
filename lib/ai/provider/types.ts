export type AiMessage = { role: "system" | "user" | "assistant"; content: string };
export type AiGenerateRequest = { messages: AiMessage[]; temperature?: number; maxTokens: number; signal?: AbortSignal };
export type AiGenerateResult = { content: string; inputTokens: number; outputTokens: number; usageKind: "verified" | "estimated"; model: string };
export type AiStreamEvent = { type: "delta"; text: string } | { type: "usage"; inputTokens: number; outputTokens: number; usageKind: "verified" | "estimated" } | { type: "done" };
export type ProviderCapabilities = { streaming: boolean; structuredOutput: boolean; usage: boolean; contextLimit: number | null };
export type ProviderHealth = { ok: boolean; latencyMs: number; error?: string };

export interface AiProvider {
  generate(request: AiGenerateRequest): Promise<AiGenerateResult>;
  stream(request: AiGenerateRequest): AsyncIterable<AiStreamEvent>;
  healthCheck(): Promise<ProviderHealth>;
  capabilities(): ProviderCapabilities;
}
