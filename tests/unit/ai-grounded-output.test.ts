import assert from "node:assert/strict";
import test from "node:test";
import { parseOrRepairGroundedAnswer } from "../../lib/ai/grounded-output";

const chunkId = "00000000-0000-4000-8000-000000000001";
const chunks = [{ id: chunkId, text: "Partikel は menandai topik kalimat." }];
const messages = [{ role: "user" as const, content: "CONTEXT" }];

test("grounded output repairs a paraphrased citation with a literal source quote", async () => {
  let repairs = 0;
  const result = await parseOrRepairGroundedAnswer({
    raw: JSON.stringify({ answer: "は menandai topik [1].", citations: [{ chunkId, rank: 1, quotedSpan: "Penanda topik" }], insufficientContext: false }),
    messages,
    chunks,
    repair: async () => {
      repairs += 1;
      return JSON.stringify({ answer: "は menandai topik [1].", citations: [{ chunkId, rank: 1, quotedSpan: "menandai topik" }], insufficientContext: false });
    },
  });
  assert.equal(repairs, 1);
  assert.equal(result.repaired, true);
  assert.equal(result.answer.citations[0].quotedSpan, "menandai topik");
});

test("grounded output does not call repair for an already valid response", async () => {
  const result = await parseOrRepairGroundedAnswer({
    raw: JSON.stringify({ answer: "は menandai topik [1].", citations: [{ chunkId, rank: 1, quotedSpan: "menandai topik" }], insufficientContext: false }),
    messages,
    chunks,
    repair: async () => { throw new Error("repair should not run"); },
  });
  assert.equal(result.repaired, false);
});

test("grounded output fails closed when repaired citations are still unsupported", async () => {
  await assert.rejects(() => parseOrRepairGroundedAnswer({
    raw: "not-json",
    messages,
    chunks,
    repair: async () => JSON.stringify({ answer: "klaim [1].", citations: [{ chunkId, rank: 1, quotedSpan: "kutipan palsu" }], insufficientContext: false }),
  }), /AI_CITATION_INVALID/);
});
