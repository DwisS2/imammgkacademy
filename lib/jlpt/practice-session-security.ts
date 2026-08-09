export type PracticeMutationDecision =
  | "allowed"
  | "not_found"
  | "session_locked"
  | "question_not_in_session";

export function practiceMutationDecision(input: {
  actorUserId: string;
  sessionUserId: string | null;
  sessionStatus: string | null;
  questionBelongsToSession: boolean;
}): PracticeMutationDecision {
  if (!input.sessionUserId || input.sessionUserId !== input.actorUserId) {
    return "not_found";
  }
  if (input.sessionStatus !== "active") return "session_locked";
  if (!input.questionBelongsToSession) return "question_not_in_session";
  return "allowed";
}
