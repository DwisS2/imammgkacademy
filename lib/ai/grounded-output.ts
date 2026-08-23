import { groundedAnswerBaseSchema, groundedAnswerSchema } from "./contracts";
import {
  attachMissingCitationMarkers,
  citationsMatchChunks,
} from "./knowledge/visibility";
import { parseProviderJson } from "./provider/structured-output";
import type { AiMessage } from "./provider/types";

type GroundedChunk = { id: string; text: string };

function parseNormalizedLiteralCitations(raw: string, chunks: GroundedChunk[]) {
  const withoutReasoning = raw.trim().replace(/^(?:<think>[\s\S]*?<\/think>\s*)+/i, "");
  const unfenced = withoutReasoning.replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/, "");
  let value: unknown;
  try {
    value = JSON.parse(unfenced);
    if (typeof value === "string") value = JSON.parse(value);
  } catch { return null; }
  if (!value || typeof value !== "object") return null;
  const candidate = value as { answer?: unknown; citations?: unknown; insufficientContext?: unknown };
  if (!Array.isArray(candidate.citations) || typeof candidate.answer !== "string" || typeof candidate.insufficientContext !== "boolean") return null;
  const byId = new Map(chunks.map((chunk) => [chunk.id, chunk]));
  const normalizeEvidenceText = (value: string) =>
    value.normalize("NFKC").replace(/\s+/g, " ").trim().toLocaleLowerCase();
  const usedRanks = new Set<number>();
  const citations = candidate.citations.map((citation) => {
    if (!citation || typeof citation !== "object") return citation;
    const item = citation as { chunkId?: unknown; rank?: unknown; quotedSpan?: unknown };
    const chunk = typeof item.chunkId === "string" ? byId.get(item.chunkId) : undefined;
    if (!chunk || typeof item.quotedSpan !== "string" || typeof item.rank !== "number") return citation;
    const quote = item.quotedSpan.trim();
    if (!quote || !normalizeEvidenceText(chunk.text).includes(normalizeEvidenceText(quote))) return citation;
    let rank = item.rank;
    while (usedRanks.has(rank)) rank += 1;
    usedRanks.add(rank);
    return { ...item, rank, quotedSpan: quote.slice(0, 120) };
  });
  try {
    const base = groundedAnswerBaseSchema.parse({ ...candidate, citations });
    const answer = groundedAnswerSchema.parse({
      ...base,
      answer: attachMissingCitationMarkers(base.answer, base.citations),
    });
    if (!answer.insufficientContext && !citationsMatchChunks(answer.citations, chunks)) return null;
    return answer;
  } catch { return null; }
}

function parseAndValidate(raw: string, chunks: GroundedChunk[]) {
  let answer;
  try {
    answer = parseProviderJson(raw, groundedAnswerSchema);
  } catch (error) {
    const normalized = parseNormalizedLiteralCitations(raw, chunks);
    if (normalized) return normalized;
    const candidate = parseProviderJson(raw, groundedAnswerBaseSchema);
    if (candidate.insufficientContext)
      throw error;
    answer = groundedAnswerSchema.parse({
      ...candidate,
      citations: candidate.citations,
      answer: attachMissingCitationMarkers(
        candidate.answer,
        candidate.citations,
      ),
    });
  }
  if (
    !answer.insufficientContext &&
    !citationsMatchChunks(answer.citations, chunks)
  )
    throw new Error("AI_CITATION_INVALID");
  return answer;
}

export async function parseOrRepairGroundedAnswer(input: {
  raw: string;
  messages: AiMessage[];
  chunks: GroundedChunk[];
  repair(messages: AiMessage[]): Promise<string>;
}) {
  try {
    return {
      answer: parseAndValidate(input.raw, input.chunks),
      repaired: false,
    };
  } catch {
    const repairedRaw = await input.repair([
      ...input.messages,
      { role: "assistant", content: input.raw },
      {
        role: "user",
        content:
          "Perbaiki menjadi satu objek JSON valid sesuai schema tanpa menambah fakta. Setiap quotedSpan wajib disalin persis sebagai potongan teks berurutan dari chunk_id yang dirujuk dalam CONTEXT, harus sangat singkat dan maksimal 120 karakter; jangan menyalin seluruh chunk dan jangan memparafrasakan quotedSpan. Pastikan rank citation cocok dengan penanda [rank] pada answer.",
      },
    ]);
    return {
      answer: parseAndValidate(repairedRaw, input.chunks),
      repaired: true,
    };
  }
}
