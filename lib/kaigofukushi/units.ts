export const KAIGO_UNIT_WARNING_CODES = {
  UNIT_REQUIRED_WARNING: "UNIT_REQUIRED_WARNING",
  UNIT_RESET_DUE_TO_SUBJECT_CHANGE: "UNIT_RESET_DUE_TO_SUBJECT_CHANGE",
} as const;

export const KAIGO_UNIT_ERROR_CODES = {
  UNIT_ARCHIVED: "UNIT_ARCHIVED",
  UNIT_SUBJECT_MISMATCH: "UNIT_SUBJECT_MISMATCH",
  UNIT_NOT_FOUND: "UNIT_NOT_FOUND",
} as const;

export type KaigoUnitWarningCode = typeof KAIGO_UNIT_WARNING_CODES[keyof typeof KAIGO_UNIT_WARNING_CODES];
export type KaigoUnitErrorCode = typeof KAIGO_UNIT_ERROR_CODES[keyof typeof KAIGO_UNIT_ERROR_CODES];

export type KaigoUnitMutationResult = {
  success: true;
  warnings: KaigoUnitWarningCode[];
};

export function slugifyKaigoUnit(value: string) {
  return value
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    || crypto.randomUUID();
}
