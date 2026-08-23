import type { AiGenerateRequest, AiGenerateResult, AiProvider } from "./types";

type Circuit = { failures: number[]; openedAt: number | null };
const circuits = new Map<string, Circuit>();
const transient = (error: unknown) =>
  (error instanceof Error && /^AI_PROVIDER_(429|5\d\d)$/.test(error.message)) ||
  (error instanceof Error && error.message === "AI_PROVIDER_TRUNCATED_OUTPUT") ||
  classifyAiGenerationFailure(error) === "timeout";

export type AiGenerationFailure = "timeout" | "provider_unavailable" | "generation_failed";

export function classifyAiGenerationFailure(error: unknown): AiGenerationFailure {
  if (error instanceof DOMException && error.name === "TimeoutError") return "timeout";
  if (error instanceof Error && (error.name === "TimeoutError" || /timeout|timed out/i.test(error.message))) return "timeout";
  if (error instanceof TypeError) return "provider_unavailable";
  if (error instanceof Error && /^(AI_PROVIDER_|AI_CIRCUIT_OPEN|AI_PROVIDER_RETRY_EXHAUSTED)/.test(error.message)) return "provider_unavailable";
  return "generation_failed";
}

export async function reliableGenerate(provider: AiProvider, request: AiGenerateRequest, circuitKey: string): Promise<AiGenerateResult & { attempts: number }> {
  const now = Date.now();
  const circuit = circuits.get(circuitKey) ?? { failures: [], openedAt: null };
  circuit.failures = circuit.failures.filter((time) => now - time <= 60_000);
  if (circuit.openedAt && now - circuit.openedAt < 30_000) throw new Error("AI_CIRCUIT_OPEN");
  if (circuit.openedAt) { circuit.openedAt = null; circuit.failures = []; }
  circuits.set(circuitKey, circuit);
  for (let attempt = 0; attempt < 2; attempt += 1) {
    try {
      const result = await provider.generate(request);
      circuit.failures = [];
      return { ...result, attempts: attempt + 1 };
    } catch (error) {
      circuit.failures.push(Date.now());
      if (circuit.failures.length >= 5) circuit.openedAt = Date.now();
      if (attempt === 1 || request.signal?.aborted || !transient(error)) throw error;
      await new Promise((resolve) => setTimeout(resolve, 150 + Math.floor(Math.random() * 200)));
    }
  }
  throw new Error("AI_PROVIDER_RETRY_EXHAUSTED");
}
