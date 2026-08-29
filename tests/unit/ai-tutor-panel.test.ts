import test from "node:test";
import assert from "node:assert/strict";
import {
  changeTutorTextSize,
  nextTutorPanelMode,
  toggleTutorPanelMode,
  tutorTextSizePx,
} from "../../lib/ai/tutor-panel";

test("Tutor panel transitions compact, expanded, fullscreen, and back", () => {
  assert.equal(toggleTutorPanelMode("compact", false), "expanded");
  assert.equal(toggleTutorPanelMode("expanded", false), "fullscreen");
  assert.equal(toggleTutorPanelMode("fullscreen", false), "expanded");
  assert.equal(nextTutorPanelMode("fullscreen", false), "expanded");
  assert.equal(nextTutorPanelMode("expanded", false), "compact");
  assert.equal(nextTutorPanelMode("compact", false), "closed");
});

test("mobile bottom sheet opens fullscreen and Escape restores it", () => {
  assert.equal(toggleTutorPanelMode("bottom-sheet", true), "fullscreen");
  assert.equal(nextTutorPanelMode("fullscreen", true), "bottom-sheet");
});

test("text size is bounded and uses readable conversation sizes", () => {
  assert.equal(changeTutorTextSize("small", "decrease"), "small");
  assert.equal(changeTutorTextSize("small", "increase"), "normal");
  assert.equal(changeTutorTextSize("normal", "increase"), "large");
  assert.equal(changeTutorTextSize("large", "increase"), "large");
  assert.deepEqual(tutorTextSizePx, { small: 15, normal: 16, large: 18 });
});
