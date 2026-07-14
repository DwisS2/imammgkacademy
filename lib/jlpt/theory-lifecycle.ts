export const THEORY_CONTENT_STATUSES = ["draft", "published", "archived"] as const;

export type TheoryContentStatus = (typeof THEORY_CONTENT_STATUSES)[number];
export type TheoryDeleteAction = "hard_delete" | "archive";

export function isTheoryContentStatus(value: string): value is TheoryContentStatus {
  return (THEORY_CONTENT_STATUSES as readonly string[]).includes(value);
}

export function isTheoryContentActive(input: {
  status: string | null | undefined;
  isArchived: boolean | null | undefined;
}) {
  return input.status === "published" && input.isArchived !== true;
}

export function resolveTheoryDeleteAction(input: { usageCount: number }): TheoryDeleteAction {
  return input.usageCount > 0 ? "archive" : "hard_delete";
}

export function isTheoryMajorEdit(input: {
  levelChanged?: boolean;
  typeChanged?: boolean;
  unitChanged?: boolean;
  answerChanged?: boolean;
}) {
  return Boolean(input.levelChanged || input.typeChanged || input.unitChanged || input.answerChanged);
}
