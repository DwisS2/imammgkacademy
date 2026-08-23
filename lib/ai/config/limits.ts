import type { AiMode } from "./modes";

export const AI_LIMITS: Record<
  AiMode,
  { requests: number; inputTokens: number; outputTokens: number }
> = {
  tutor: { requests: 30, inputTokens: 100_000, outputTokens: 20_000 },
  practice: { requests: 3, inputTokens: 100_000, outputTokens: 20_000 },
  conversation: { requests: 20, inputTokens: 100_000, outputTokens: 20_000 },
  review: { requests: 20, inputTokens: 100_000, outputTokens: 20_000 },
};
