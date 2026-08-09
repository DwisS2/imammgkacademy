import { z } from "zod";

const citationEventSchema = z.object({ chunkId: z.string().uuid(), rank: z.number().int().positive(), quotedSpan: z.string().optional(), sourceTitle: z.string().optional(), sourceHref: z.string().nullable().optional(), page: z.number().nullable().optional(), timestampSeconds: z.number().nullable().optional() });
export const validatedAnswerEventSchema = z.discriminatedUnion("type", [
  z.object({ type: z.literal("start"), messageId: z.string().uuid(), conversationId: z.string().uuid(), requestId: z.string().uuid(), insufficientContext: z.boolean() }),
  z.object({ type: z.literal("delta"), text: z.string().min(1) }),
  z.object({ type: z.literal("done"), citations: z.array(citationEventSchema) }),
]);
export type ValidatedAnswerEvent = z.infer<typeof validatedAnswerEventSchema>;

export function splitValidatedAnswer(text: string, maximumCodePoints = 96) {
  if (!Number.isInteger(maximumCodePoints) || maximumCodePoints < 1) throw new Error("AI_STREAM_INVALID_CHUNK_SIZE");
  const codePoints = Array.from(text);
  const chunks: string[] = [];
  for (let index = 0; index < codePoints.length; index += maximumCodePoints) chunks.push(codePoints.slice(index, index + maximumCodePoints).join(""));
  return chunks;
}

export function validatedAnswerEvents(input: { answer: string; messageId: string; conversationId: string; requestId: string; insufficientContext: boolean; citations: z.infer<typeof citationEventSchema>[] }, maximumCodePoints = 96): ValidatedAnswerEvent[] {
  return [
    { type: "start", messageId: input.messageId, conversationId: input.conversationId, requestId: input.requestId, insufficientContext: input.insufficientContext },
    ...splitValidatedAnswer(input.answer, maximumCodePoints).map((text) => ({ type: "delta" as const, text })),
    { type: "done", citations: input.citations },
  ].map((event) => validatedAnswerEventSchema.parse(event));
}

export function createValidatedAnswerStream(events: ValidatedAnswerEvent[], callbacks: { onDone?: () => void | Promise<void>; onCancel?: () => void | Promise<void> } = {}) {
  const encoder = new TextEncoder();
  let index = 0;
  let finished = false;
  return new ReadableStream<Uint8Array>({
    async pull(controller) {
      if (index >= events.length) { controller.close(); return; }
      const event = events[index++];
      controller.enqueue(encoder.encode(`${JSON.stringify(event)}\n`));
      if (event.type === "done") {
        finished = true;
        await callbacks.onDone?.();
        controller.close();
      }
    },
    async cancel() { if (!finished) await callbacks.onCancel?.(); },
  });
}

export async function consumeValidatedAnswerStream(stream: ReadableStream<Uint8Array>, onDelta: (text: string) => void = () => undefined) {
  const reader = stream.getReader();
  const decoder = new TextDecoder();
  let buffer = "";
  let start: Extract<ValidatedAnswerEvent, { type: "start" }> | null = null;
  let done: Extract<ValidatedAnswerEvent, { type: "done" }> | null = null;
  while (true) {
    const result = await reader.read();
    buffer += decoder.decode(result.value, { stream: !result.done });
    const lines = buffer.split("\n");
    buffer = lines.pop() ?? "";
    for (const line of lines) {
      if (!line.trim()) continue;
      const event = validatedAnswerEventSchema.parse(JSON.parse(line));
      if (event.type === "start") start = event;
      else if (event.type === "delta") onDelta(event.text);
      else done = event;
    }
    if (result.done) break;
  }
  if (buffer.trim()) throw new Error("AI_STREAM_UNTERMINATED_EVENT");
  if (!start || !done) throw new Error("AI_STREAM_INCOMPLETE");
  return { ...start, citations: done.citations };
}
