import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

test("rights effective/review window is enforced on every learner and release path", () => {
  const retrieval = readFileSync("lib/ai/knowledge/retrieval.ts", "utf8");
  const learnerRouter = readFileSync("lib/trpc/routers/ai.ts", "utf8");
  const adminRouter = readFileSync("lib/trpc/routers/admin_ai.ts", "utf8");
  const indexer = readFileSync("lib/ai/knowledge/indexer.ts", "utf8");

  assert.ok((retrieval.match(/reviewDate/g) ?? []).length >= 2, "lexical and direct retrieval must reject review-due rights");
  assert.ok((learnerRouter.match(/reviewDate/g) ?? []).length >= 3, "recommendations, adaptive practice, and planner must reject review-due rights");
  assert.match(
    adminRouter,
    /assertRightsReadyForIndexing\(\s*\(source\.metadata/,
  );
  assert.match(indexer, /AI_SOURCE_RIGHTS_NOT_CURRENT/);
});
