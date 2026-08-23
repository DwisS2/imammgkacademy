import type { AgentContext, KnowledgeScope, TutorMode } from "./contracts";

const modeScopes: Record<TutorMode, KnowledgeScope[]> = {
  tutor: ["platform_context", "learner_data", "platform_content", "general_japanese"],
  practice: ["platform_context", "learner_data", "platform_content", "general_japanese"],
  conversation: ["platform_context", "learner_data", "general_japanese"],
  review: ["platform_context", "learner_data", "platform_content"],
};

export function scopesForMode(mode: TutorMode, context: AgentContext) {
  return modeScopes[mode].filter((scope) => context.allowedScopes.includes(scope));
}

export function answerPolicy(input: { mode: TutorMode; context: AgentContext; hasPlatformEvidence: boolean }) {
  if (input.context.activeExam) return { allowed: false, code: "active_exam" as const };
  if ((input.mode === "practice" || input.mode === "review") && input.context.surface === "quiz" && !input.context.answerLocked && input.context.answerStatus !== "incorrect") {
    return { allowed: false, code: "answer_not_locked" as const };
  }
  return {
    allowed: true,
    code: input.hasPlatformEvidence ? "platform_grounded" as const : "general_knowledge" as const,
  };
}

export function materialClaimsNeedCitation(scope: KnowledgeScope) {
  return scope === "platform_context" || scope === "platform_content" || scope === "learner_data";
}
