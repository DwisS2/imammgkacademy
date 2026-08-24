import assert from "node:assert/strict";
import test from "node:test";
import {
  contextForPath,
  moduleForPath,
} from "../../components/ai/ContextualTutorLauncher";

test("contextual Tutor covers learning surfaces and completed JLPT review routes", () => {
  assert.equal(moduleForPath("/theory/n3/grammar"), "theory");
  assert.equal(moduleForPath("/flashcards/set/study"), "flashcard");
  assert.equal(moduleForPath("/video/group/playlist/video"), "video");
  assert.equal(moduleForPath("/kokushi-navi/subject/pdf"), "kokushi");
  assert.equal(moduleForPath("/practice-test"), "jlpt_practice");
  assert.equal(moduleForPath("/jlpt-exam"), "jlpt_mock");
  assert.equal(moduleForPath("/kaigofukushi-tryout"), "kaigo");
  assert.equal(moduleForPath("/kaigofukushi-tryout/mogi"), "mogi");
  assert.equal(moduleForPath("/practice-test/quiz"), "jlpt_practice");
  assert.equal(moduleForPath("/jlpt-exam/attempt/abc"), "jlpt_mock");
  assert.equal(moduleForPath("/kaigofukushi-tryout/quiz"), null);
  assert.equal(moduleForPath("/kaigofukushi-tryout/mogi/exam-id"), "mogi");
});

test("theory launcher carries level and material type into Tutor context", () => {
  assert.deepEqual(contextForPath("/theory/n3/grammar"), {
    module: "theory",
    level: "N3",
    materialType: "grammar",
  });
});
