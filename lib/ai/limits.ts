export type AiLimits = { requests: number; inputTokens: number; outputTokens: number };

export function effectiveAiLimits(
  feature: { dailyLimit: number; inputTokenLimit: number; outputTokenLimit: number },
  entitlement: { dailyLimit?: number | null; inputTokenLimit?: number | null; outputTokenLimit?: number | null },
): AiLimits {
  return {
    requests: entitlement.dailyLimit ?? feature.dailyLimit,
    inputTokens: entitlement.inputTokenLimit ?? feature.inputTokenLimit,
    outputTokens: entitlement.outputTokenLimit ?? feature.outputTokenLimit,
  };
}
