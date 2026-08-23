import assert from "node:assert/strict";
import test from "node:test";
import { parseOrRepairGroundedAnswer } from "../../lib/ai/grounded-output";

const chunk = {
  id: "11111111-1111-4111-8111-111111111111",
  text: "neko yang berarti kucing.",
};

test("runtime safely attaches omitted inline markers when citation evidence is valid", async () => {
  let providerRepairCalled = false;
  const resolved = await parseOrRepairGroundedAnswer({
    raw: JSON.stringify({
      answer: "neko berarti kucing. Contohnya juga relevan.",
      citations: [{ chunkId: chunk.id, rank: 1, quotedSpan: "neko yang berarti kucing" }],
      insufficientContext: false,
    }),
    messages: [],
    chunks: [chunk],
    repair: async () => {
      providerRepairCalled = true;
      return "";
    },
  });

  assert.equal(providerRepairCalled, false);
  assert.equal(resolved.answer.answer, "neko berarti kucing [1]. Contohnya juga relevan [1].");
});

test("runtime never repairs missing markers when quoted evidence is invalid", async () => {
  let providerRepairCalled = false;
  await assert.rejects(
    parseOrRepairGroundedAnswer({
      raw: JSON.stringify({
        answer: "neko berarti kucing.",
        citations: [{ chunkId: chunk.id, rank: 1, quotedSpan: "kutipan palsu" }],
        insufficientContext: false,
      }),
      messages: [],
      chunks: [chunk],
      repair: async () => {
        providerRepairCalled = true;
        return "bukan JSON";
      },
    }),
  );
  assert.equal(providerRepairCalled, true);
});

test("runtime normalizes duplicate provider citation ranks without changing evidence", async () => {
  const resolved = await parseOrRepairGroundedAnswer({
    raw: JSON.stringify({
      answer: "neko means cat [1]. Another example is relevant [1].",
      citations: [
        { chunkId: chunk.id, rank: 1, quotedSpan: "neko yang berarti kucing" },
        { chunkId: chunk.id, rank: 1, quotedSpan: "yang berarti kucing" },
      ],
      insufficientContext: false,
    }),
    messages: [],
    chunks: [chunk],
    repair: async () => {
      throw new Error("repair should not be called");
    },
  });

  assert.deepEqual(resolved.answer.citations.map((citation) => citation.rank), [1, 2]);
  assert.equal(resolved.repaired, false);
});

test("runtime accepts one safely unwrapped JSON response", async () => {
  const resolved = await parseOrRepairGroundedAnswer({
    raw: JSON.stringify(JSON.stringify({
      answer: "neko berarti kucing [1].",
      citations: [{ chunkId: chunk.id, rank: 1, quotedSpan: "neko yang berarti kucing" }],
      insufficientContext: false,
    })),
    messages: [],
    chunks: [chunk],
    repair: async () => {
      throw new Error("repair should not be called");
    },
  });

  assert.equal(resolved.repaired, false);
  assert.equal(resolved.answer.answer, "neko berarti kucing [1].");
});
