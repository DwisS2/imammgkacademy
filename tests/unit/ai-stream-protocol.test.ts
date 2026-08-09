import assert from "node:assert/strict";
import test from "node:test";
import { consumeValidatedAnswerStream, createValidatedAnswerStream, splitValidatedAnswer, validatedAnswerEvents } from "../../lib/ai/stream-protocol";

const ids = { messageId: "00000000-0000-4000-8000-000000000001", conversationId: "00000000-0000-4000-8000-000000000002", requestId: "00000000-0000-4000-8000-000000000003" };

test("validated stream emits metadata, Unicode-safe deltas, and citations only after validation", async () => {
  const answer = "日本語を少しずつ説明します。";
  const citation = { chunkId: "00000000-0000-4000-8000-000000000004", rank: 1, quotedSpan: "日本語" };
  const events = validatedAnswerEvents({ ...ids, answer, insufficientContext: false, citations: [citation] }, 4);
  const deltas: string[] = [];
  let completed = 0;
  const result = await consumeValidatedAnswerStream(createValidatedAnswerStream(events, { onDone: () => { completed += 1; } }), (text) => deltas.push(text));

  assert.equal(deltas.join(""), answer);
  assert.deepEqual(result.citations, [citation]);
  assert.equal(events[0]?.type, "start");
  assert.equal(events.at(-1)?.type, "done");
  assert.equal(splitValidatedAnswer("😀日本", 1).join(""), "😀日本");
  assert.equal(completed, 1);
});

test("consumer handles arbitrary transport chunk boundaries and rejects partial streams", async () => {
  const encoded = new TextEncoder().encode(`${JSON.stringify({ type: "start", ...ids, insufficientContext: false })}\n${JSON.stringify({ type: "delta", text: "回答" })}\n${JSON.stringify({ type: "done", citations: [] })}\n`);
  const fragmented = new ReadableStream<Uint8Array>({ start(controller) { for (const byte of encoded) controller.enqueue(Uint8Array.of(byte)); controller.close(); } });
  let answer = "";
  await consumeValidatedAnswerStream(fragmented, (text) => { answer += text; });
  assert.equal(answer, "回答");

  const partial = new ReadableStream<Uint8Array>({ start(controller) { controller.enqueue(new TextEncoder().encode(`${JSON.stringify({ type: "start", ...ids, insufficientContext: false })}\n`)); controller.close(); } });
  await assert.rejects(() => consumeValidatedAnswerStream(partial), /AI_STREAM_INCOMPLETE/);
});

test("server stream records cancellation before the done event", async () => {
  const events = validatedAnswerEvents({ ...ids, answer: "jawaban panjang", insufficientContext: false, citations: [] }, 2);
  let cancelled = 0;
  let completed = 0;
  const reader = createValidatedAnswerStream(events, { onCancel: () => { cancelled += 1; }, onDone: () => { completed += 1; } }).getReader();
  await reader.read();
  await reader.cancel();
  assert.equal(cancelled, 1);
  assert.equal(completed, 0);
});
