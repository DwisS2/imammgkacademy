export function canExposeKnowledgeChunk(input: {
  answerVisibility: string;
  parentKey: string | null;
  allowedProtectedParentKeys: string[];
}) {
  if (input.answerVisibility === "public") return true;
  return (
    input.answerVisibility === "protected" &&
    Boolean(input.parentKey) &&
    input.allowedProtectedParentKeys.includes(input.parentKey!)
  );
}

const normalizeQuotedText = (value: string) =>
  value.normalize("NFKC").replace(/\s+/g, " ").trim().toLocaleLowerCase();

export function citationsMatchChunks(
  citations: Array<{ chunkId: string; quotedSpan?: string }>,
  chunks: Array<{ id: string; text: string }>,
) {
  const textById = new Map(
    chunks.map((chunk) => [chunk.id, normalizeQuotedText(chunk.text)]),
  );
  return citations.every((citation) => {
    const chunkText = textById.get(citation.chunkId);
    const quote = citation.quotedSpan
      ? normalizeQuotedText(citation.quotedSpan)
      : "";
    return Boolean(chunkText && quote && chunkText.includes(quote));
  });
}

export function materialClaimsHaveCitationMarkers(
  answer: string,
  citations: Array<{ rank: number }>,
) {
  const validRanks = new Set(citations.map((citation) => citation.rank));
  const claims = answer
    .split(/(?<=[!?\u3002\uFF01\uFF1F])\s+|(?<!\.)\.(?!\.)\s+|\n+/u)
    .map((claim) => claim.trim())
    .filter(Boolean);
  return (
    claims.length > 0 &&
    claims.every((claim) =>
      [...claim.matchAll(/\[(\d+)\]/g)].some((match) =>
        validRanks.has(Number(match[1])),
      ),
    )
  );
}

export function attachMissingCitationMarkers(
  answer: string,
  citations: Array<{ rank: number }>,
) {
  const ranks = [...new Set(citations.map((citation) => citation.rank))];
  if (!ranks.length) return answer;
  const validRanks = new Set(ranks);
  const markers = ranks.map((rank) => `[${rank}]`).join("");

  return answer.replace(
    /([^.!?。！？\n]+)([.!?。！？]+|(?=\n|$))/gu,
    (segment, body: string, punctuation: string) => {
      if (!body.trim()) return segment;
      const alreadyCited = [...body.matchAll(/\[(\d+)\]/g)].some((match) =>
        validRanks.has(Number(match[1])),
      );
      return alreadyCited
        ? segment
        : `${body.trimEnd()} ${markers}${punctuation}`;
    },
  );
}

const sourceRoutes: Record<string, string> = {
  theory: "/theory",
  jlpt_practice: "/practice-test",
  jlpt_mock: "/jlpt-exam",
  kaigo: "/kaigofukushi-tryout",
  mogi: "/kaigofukushi-tryout/mogi",
  flashcard: "/flashcards",
  video: "/video",
  kokushi_pdf: "/kokushi-navi",
};

export function knowledgeSourceHref(module: string) {
  return sourceRoutes[module] ?? null;
}
