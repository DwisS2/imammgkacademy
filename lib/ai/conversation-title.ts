const MAX_CONVERSATION_TITLE_LENGTH = 72;

function cleanTitle(value: string) {
  return value
    .replace(/[*_`#>\[\]]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

/** Deterministic title generation for privacy-conscious admin listings. */
export function buildConversationTitle(
  message: string | null | undefined,
  feature?: string | null,
) {
  const clean = cleanTitle(String(message ?? ""));
  const lower = clean.toLocaleLowerCase("id-ID");
  let generated = clean;
  if (!clean) generated = "Untitled conversation";
  else if (/\b(apa bahasa jepangnya|terjemah(kan|an)|translate)\b/i.test(lower))
    generated = "Terjemahan bahasa Jepang";
  else if (
    /\b(arti|makna)\b.*\b(kanji|kosakata|kata)\b/i.test(lower) ||
    /\b(kanji|kosakata|kata)\b.*\b(arti|makna)\b/i.test(lower)
  )
    generated = "Penjelasan kosakata atau kanji";
  else if (/\b(grammar|tata bahasa|partikel|pola kalimat)\b/i.test(lower))
    generated = "Penjelasan grammar Jepang";
  else if (/\b(salah|jawaban|koreksi|benar)\b/i.test(lower))
    generated = "Review jawaban latihan";
  else if (/\b(percakapan|conversation|berbicara|bicara)\b/i.test(lower))
    generated = "Latihan percakapan Jepang";
  else if (feature && /practice|quiz|tryout/i.test(feature))
    generated = "Latihan bahasa Jepang";
  else if (feature && /review/i.test(feature)) generated = "Review belajar";
  else if (feature && /conversation/i.test(feature))
    generated = "Latihan percakapan Jepang";
  return generated.length > MAX_CONVERSATION_TITLE_LENGTH
    ? `${generated.slice(0, MAX_CONVERSATION_TITLE_LENGTH - 1).trim()}…`
    : generated;
}
