export function sanitizeDurationSeconds(value: number | undefined, maxSeconds = 86_400) {
  if (value === undefined) return undefined;
  if (!Number.isFinite(value)) return undefined;
  return Math.max(0, Math.min(maxSeconds, Math.round(value)));
}

export function hasAnswerChanged(
  previous: { chosenChoiceId: string | null; isSkipped: boolean; isCorrect: boolean } | null | undefined,
  next: { chosenChoiceId: string | null; isSkipped: boolean; isCorrect: boolean },
) {
  if (!previous) return false;
  return (
    previous.chosenChoiceId !== next.chosenChoiceId ||
    previous.isSkipped !== next.isSkipped ||
    previous.isCorrect !== next.isCorrect
  );
}
