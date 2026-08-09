export function canExposeKnowledgeChunk(input: { answerVisibility: string; parentKey: string | null; allowedProtectedParentKeys: string[] }) {
  if (input.answerVisibility === "public") return true;
  return input.answerVisibility === "protected" && Boolean(input.parentKey) && input.allowedProtectedParentKeys.includes(input.parentKey!);
}

const normalizeQuotedText = (value: string) => value.normalize("NFKC").replace(/\s+/g, " ").trim().toLocaleLowerCase();

export function citationsMatchChunks(
  citations: Array<{ chunkId: string; quotedSpan?: string }>,
  chunks: Array<{ id: string; text: string }>,
) {
  const textById = new Map(chunks.map((chunk) => [chunk.id, normalizeQuotedText(chunk.text)]));
  return citations.every((citation) => {
    const chunkText = textById.get(citation.chunkId);
    const quote = citation.quotedSpan ? normalizeQuotedText(citation.quotedSpan) : "";
    return Boolean(chunkText && quote && chunkText.includes(quote));
  });
}
