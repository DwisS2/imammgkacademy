import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  isTheoryContentActive,
  isTheoryMajorEdit,
  resolveTheoryDeleteAction,
} from "@/lib/jlpt/theory-lifecycle";

describe("theory lifecycle rules", () => {
  it("only treats published non-archived content as active", () => {
    assert.equal(isTheoryContentActive({ status: "published", isArchived: false }), true);
    assert.equal(isTheoryContentActive({ status: "draft", isArchived: false }), false);
    assert.equal(isTheoryContentActive({ status: "published", isArchived: true }), false);
    assert.equal(isTheoryContentActive({ status: "archived", isArchived: true }), false);
  });

  it("archives used items and hard-deletes unused items", () => {
    assert.equal(resolveTheoryDeleteAction({ usageCount: 0 }), "hard_delete");
    assert.equal(resolveTheoryDeleteAction({ usageCount: 1 }), "archive");
  });

  it("classifies answer or lesson membership changes as major edits", () => {
    assert.equal(isTheoryMajorEdit({}), false);
    assert.equal(isTheoryMajorEdit({ answerChanged: true }), true);
    assert.equal(isTheoryMajorEdit({ unitChanged: true }), true);
  });
});
