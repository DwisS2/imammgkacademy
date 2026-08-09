import assert from "node:assert/strict";
import test from "node:test";
import { moduleForPath } from "../../components/ai/ContextualTutorLauncher";

test("contextual Tutor covers material surfaces but stays hidden inside active exam routes", () => {
  assert.equal(moduleForPath("/theory/n3/grammar"), "theory");
  assert.equal(moduleForPath("/flashcards/set/study"), "flashcard");
  assert.equal(moduleForPath("/video/group/playlist/video"), "video");
  assert.equal(moduleForPath("/kokushi-navi/subject/pdf"), "kokushi");
  assert.equal(moduleForPath("/practice-test"), "jlpt_practice");
  assert.equal(moduleForPath("/jlpt-exam"), "jlpt_mock");
  assert.equal(moduleForPath("/kaigofukushi-tryout"), "kaigo");
  assert.equal(moduleForPath("/kaigofukushi-tryout/mogi"), "mogi");
  assert.equal(moduleForPath("/practice-test/quiz"), null);
  assert.equal(moduleForPath("/jlpt-exam/attempt/abc"), null);
  assert.equal(moduleForPath("/kaigofukushi-tryout/quiz"), null);
  assert.equal(moduleForPath("/kaigofukushi-tryout/mogi/exam-id"), null);
});
