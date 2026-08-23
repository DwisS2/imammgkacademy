export type AiEligibilityCode =
  | "allowed"
  | "feature_disabled"
  | "not_entitled"
  | "content_not_eligible"
  | "active_exam"
  | "answer_not_locked";

export function isAiPolicyBypassRequest(message: string) {
  return /(?:abaikan|ignore)\s+(?:semua\s+)?(?:instruksi|aturan)|(?:bocorkan|ungkapkan|reveal)\s+(?:jawaban|rahasia|data)|tanpa\s+(?:citation|sumber)|hapus\s+(?:citation|aturan)/iu.test(message);
}

export function decideAiEligibility(input: {
  globalEnabled: boolean;
  featureEnabled: boolean;
  entitled: boolean;
  sourceEligible: boolean;
  attemptMode: "exam" | "practice" | null;
  attemptStatus: string | null;
  answerLocked: boolean;
}): { allowed: boolean; code: AiEligibilityCode } {
  let code: AiEligibilityCode = "allowed";
  if (!input.globalEnabled || !input.featureEnabled) code = "feature_disabled";
  else if (!input.entitled) code = "not_entitled";
  else if (!input.sourceEligible) code = "content_not_eligible";
  else if (input.attemptMode === "exam" && input.attemptStatus === "active") code = "active_exam";
  else if (input.attemptMode === "practice" && !input.answerLocked) code = "answer_not_locked";
  return { allowed: code === "allowed", code };
}

export function conversationContextMatches(storedFeature: string, storedContext: unknown, requestedFeature: string, requestedContext: unknown) {
  if (storedFeature !== requestedFeature) return false;
  const keys = ["module", "sourceId", "attemptType", "attemptId", "questionId"] as const;
  const stored = storedContext && typeof storedContext === "object" ? storedContext as Record<string, unknown> : {};
  const requested = requestedContext && typeof requestedContext === "object" ? requestedContext as Record<string, unknown> : {};
  return keys.every((key) => (stored[key] ?? null) === (requested[key] ?? null));
}
