export type MockExamState = {
  mode: "exam" | "practice";
  status: "active" | "completed" | "abandoned";
  currentSection: string | null;
  sectionStartedAt: Date | null;
  breakDeadlineAt: Date | null;
  lockedSections: string[];
};

export function canStartSection(attempt: MockExamState) {
  return attempt.mode === "exam"
    && attempt.status === "active"
    && Boolean(attempt.currentSection)
    && !attempt.sectionStartedAt
    && !attempt.breakDeadlineAt
    && !attempt.lockedSections.includes(attempt.currentSection!);
}

export function canSubmitSection(attempt: MockExamState) {
  return attempt.mode === "exam"
    && attempt.status === "active"
    && Boolean(attempt.currentSection)
    && Boolean(attempt.sectionStartedAt)
    && !attempt.breakDeadlineAt
    && !attempt.lockedSections.includes(attempt.currentSection!);
}

export function canCompletePractice(attempt: MockExamState) {
  return attempt.mode === "practice" && attempt.status === "active";
}

export function sectionDeadline(now: Date, durationSeconds: number) {
  return new Date(now.getTime() + Math.max(0, durationSeconds) * 1000);
}
