export const AI_ONLINE_THRESHOLDS = {
  ttftP95Ms: 2_500,
  completionP95Ms: 15_000,
  helpfulRate: 0.75,
  badAnswerRate: 0.05,
  providerErrorRate: 0.02,
  minimumCompletedRequests: 100,
  minimumRatedFeedback: 20,
} as const;

export type AiOnlineMetrics = {
  completedRequests: number;
  ttftSamples: number;
  completionSamples: number;
  ratedFeedback: number;
  ttftP95Ms: number | null;
  completionP95Ms: number | null;
  helpfulRate: number | null;
  badAnswerRate: number | null;
  providerErrorRate: number | null;
};

export function evaluateOnlineReadiness(metrics: AiOnlineMetrics) {
  const enoughRequests = metrics.completedRequests >= AI_ONLINE_THRESHOLDS.minimumCompletedRequests;
  const enoughTtftSamples = metrics.ttftSamples >= AI_ONLINE_THRESHOLDS.minimumCompletedRequests;
  const enoughCompletionSamples = metrics.completionSamples >= AI_ONLINE_THRESHOLDS.minimumCompletedRequests;
  const enoughFeedback = metrics.ratedFeedback >= AI_ONLINE_THRESHOLDS.minimumRatedFeedback;
  const checks = {
    minimumCompletedRequests: enoughRequests,
    minimumTtftSamples: enoughTtftSamples,
    minimumCompletionSamples: enoughCompletionSamples,
    minimumRatedFeedback: enoughFeedback,
    ttftP95: enoughTtftSamples && metrics.ttftP95Ms !== null && metrics.ttftP95Ms <= AI_ONLINE_THRESHOLDS.ttftP95Ms,
    completionP95: enoughCompletionSamples && metrics.completionP95Ms !== null && metrics.completionP95Ms <= AI_ONLINE_THRESHOLDS.completionP95Ms,
    helpfulRate: enoughFeedback && metrics.helpfulRate !== null && metrics.helpfulRate >= AI_ONLINE_THRESHOLDS.helpfulRate,
    badAnswerRate: enoughFeedback && metrics.badAnswerRate !== null && metrics.badAnswerRate < AI_ONLINE_THRESHOLDS.badAnswerRate,
    providerErrorRate: enoughRequests && metrics.providerErrorRate !== null && metrics.providerErrorRate < AI_ONLINE_THRESHOLDS.providerErrorRate,
  };
  return { passed: Object.values(checks).every(Boolean), checks, metrics, thresholds: AI_ONLINE_THRESHOLDS };
}
