export type NormalizedQuestionChoice = {
  id: string;
  label: string;
  html: string;
};

type NormalizeQuestionChoicesOptions = {
  questionId?: string;
  warn?: (message: string) => void;
};

function warn(options: NormalizeQuestionChoicesOptions | undefined, message: string) {
  options?.warn?.(message);
}

function parseMaybeJson(value: unknown): unknown {
  if (typeof value !== "string") return value;

  const trimmed = value.trim();
  if (!trimmed) return value;

  try {
    return parseMaybeJson(JSON.parse(trimmed));
  } catch {
    return value;
  }
}

function normalizeChoice(value: unknown, index: number): NormalizedQuestionChoice | null {
  const fallbackId = String(index + 1);

  if (typeof value === "string" || typeof value === "number" || typeof value === "boolean") {
    const text = String(value);
    return { id: fallbackId, label: fallbackId, html: text };
  }

  if (!value || typeof value !== "object") return null;

  const record = value as Record<string, unknown>;
  const id = record.id ?? record.value ?? record.key ?? fallbackId;
  const label = record.label ?? record.option ?? record.id ?? id;
  const html = record.html ?? record.text ?? record.content ?? record.label ?? record.value;

  if (html === null || html === undefined) return null;

  return {
    id: String(id),
    label: String(label),
    html: String(html),
  };
}

export function normalizeQuestionChoices(
  choices: unknown,
  options?: NormalizeQuestionChoicesOptions,
): NormalizedQuestionChoice[] {
  const parsed = parseMaybeJson(choices);

  if (Array.isArray(parsed)) {
    const normalized = parsed
      .map((choice, index) => normalizeChoice(choice, index))
      .filter((choice): choice is NormalizedQuestionChoice => choice !== null);

    if (normalized.length !== parsed.length) {
      warn(options, `Question ${options?.questionId ?? "unknown"} has ${parsed.length - normalized.length} invalid choices`);
    }

    return normalized;
  }

  if (parsed && typeof parsed === "object") {
    const entries = Object.entries(parsed as Record<string, unknown>);
    const normalized = entries
      .map(([key, value], index) => {
        if (value && typeof value === "object" && !Array.isArray(value)) {
          return normalizeChoice({ id: key, ...(value as Record<string, unknown>) }, index);
        }
        return normalizeChoice({ id: key, label: key, html: value }, index);
      })
      .filter((choice): choice is NormalizedQuestionChoice => choice !== null);

    if (normalized.length > 0) return normalized;
  }

  if (typeof parsed === "string") {
    warn(options, `Question ${options?.questionId ?? "unknown"} has non-JSON string choices`);
    return [];
  }

  warn(options, `Question ${options?.questionId ?? "unknown"} has unsupported choices format`);
  return [];
}

export function hasChoiceId(choices: unknown, choiceId: string | null) {
  if (choiceId === null) return false;
  return normalizeQuestionChoices(choices).some((choice) => choice.id === choiceId);
}
