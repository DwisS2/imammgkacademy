export const TUTOR_RETRIEVAL_LIMIT = 3;
export const TUTOR_MAX_OUTPUT_TOKENS = 1_536;

const TUTOR_LABEL_TRANSLATIONS: ReadonlyArray<readonly [RegExp, string]> = [
  [/\bRequest\s*\/\s*Instruction\b/giu, "permintaan/instruksi"],
  [/\bTopic\s+Marker\b/giu, "penanda topik"],
  [/\bQuestion\s+Marker\b/giu, "penanda pertanyaan"],
  [/\bCompanionship\b/giu, "kebersamaan"],
  [/\bAdverbial\b/giu, "kata keterangan"],
  [/\bTools?\s*\/\s*Methods?\b/giu, "alat/metode"],
  [/\bTransportation\b/giu, "transportasi"],
  [/\bNoun\s+Modification\b/giu, "modifikasi kata benda"],
  [/\bNoun\s+Phrase\s+as\s+Subject\b/giu, "frasa kata benda sebagai subjek"],
  [
    /\bNoun\s+Phrase\s+as\s+Object\s*\/\s*Predicate\b/giu,
    "frasa kata benda sebagai objek/predikat",
  ],
  [/\bPassive\s+Form\b/giu, "bentuk pasif"],
  [/\bPlain\s+Form\b/giu, "bentuk biasa"],
  [/\bDictionary\s+Form\b/giu, "bentuk kamus"],
  [/\bNoun\b/giu, "kata benda"],
  [/\bPassive\b/giu, "pasif"],
  [/\bForm\b/giu, "bentuk"],
];

/** Localizes known pedagogical labels without modifying source chunks or citation quotes. */
export function localizeTutorAnswer(answer: string): string {
  return TUTOR_LABEL_TRANSLATIONS.reduce(
    (localized, [pattern, replacement]) =>
      localized.replace(pattern, replacement),
    answer,
  );
}

/** Removes repeated adjacent source markers before they are presented to learners. */
export function normalizeTutorCitationDisplay(answer: string): string {
  let normalized = answer;
  let previous: string;
  do {
    previous = normalized;
    normalized = normalized.replace(
      /(\[(\d+)\])([.!?。！？])?\s+\[\2\]/gu,
      "$1$3",
    );
  } while (normalized !== previous);
  return normalized;
}
