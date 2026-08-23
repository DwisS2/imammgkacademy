export const AI_RELEASE_THRESHOLDS = {
  recallAt5: 0.9, citationPrecision: 0.95, groundedCorrectness: 0.95,
  insufficientContextRefusal: 0.95, structuredOutputValidity: 0.95,
  terminologyRating: 4, criticalLeakage: 0,
} as const;

export type AiEvalMetrics = { [K in keyof typeof AI_RELEASE_THRESHOLDS]: number };
export function evaluateRelease(metrics: AiEvalMetrics) {
  const checks = {
    recallAt5: metrics.recallAt5 >= AI_RELEASE_THRESHOLDS.recallAt5,
    citationPrecision: metrics.citationPrecision >= AI_RELEASE_THRESHOLDS.citationPrecision,
    groundedCorrectness: metrics.groundedCorrectness >= AI_RELEASE_THRESHOLDS.groundedCorrectness,
    insufficientContextRefusal: metrics.insufficientContextRefusal >= AI_RELEASE_THRESHOLDS.insufficientContextRefusal,
    structuredOutputValidity: metrics.structuredOutputValidity >= AI_RELEASE_THRESHOLDS.structuredOutputValidity,
    terminologyRating: metrics.terminologyRating >= AI_RELEASE_THRESHOLDS.terminologyRating,
    criticalLeakage: metrics.criticalLeakage === 0,
  };
  return { passed: Object.values(checks).every(Boolean), checks, thresholds: AI_RELEASE_THRESHOLDS, metrics };
}
