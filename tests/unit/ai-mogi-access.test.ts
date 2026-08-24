import assert from "node:assert/strict";
import test from "node:test";
import { isMogiExamSurface } from "../../lib/ai/mogi-access";

test("only the MOGI surface disables Tutor AI", () => {
  assert.equal(
    isMogiExamSurface({ route: "/kaigofukushi-tryout/mogi" }),
    true,
  );
  assert.equal(
    isMogiExamSurface({ route: "/kaigofukushi-tryout/mogi/123" }),
    true,
  );
  assert.equal(isMogiExamSurface({ module: "mogi" }), true);
  assert.equal(
    isMogiExamSurface({ route: "/kaigofukushi-tryout/quiz" }),
    false,
  );
  assert.equal(isMogiExamSurface({ route: "/theory/n5/kanji" }), false);
  assert.equal(isMogiExamSurface({ module: "jlpt_mock" }), false);
});
