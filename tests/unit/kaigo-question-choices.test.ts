import test from "node:test";
import assert from "node:assert/strict";
import { hasChoiceId, normalizeQuestionChoices } from "@/lib/kaigofukushi/choices";

test("normalizes already-array choices without changing order", () => {
  const choices = [
    { id: "1", label: "1", html: "A" },
    { id: "2", label: "2", html: "B" },
  ];

  assert.deepEqual(normalizeQuestionChoices(choices), choices);
});

test("normalizes legacy JSON string choices", () => {
  const choices = JSON.stringify([
    { id: "1", label: "1", html: "A" },
    { id: "2", label: "2", html: "B" },
  ]);

  assert.deepEqual(normalizeQuestionChoices(choices), [
    { id: "1", label: "1", html: "A" },
    { id: "2", label: "2", html: "B" },
  ]);
});

test("normalizes object choices", () => {
  assert.deepEqual(normalizeQuestionChoices({ "1": "A", "2": "B" }), [
    { id: "1", label: "1", html: "A" },
    { id: "2", label: "2", html: "B" },
  ]);
});

test("returns empty array for malformed string without throwing", () => {
  const warnings: string[] = [];
  assert.deepEqual(normalizeQuestionChoices("not valid json", { questionId: "x", warn: (message) => warnings.push(message) }), []);
  assert.equal(warnings.length, 1);
});

test("hasChoiceId uses normalized choices", () => {
  assert.equal(hasChoiceId(JSON.stringify([{ id: "a", label: "A", html: "Alpha" }]), "a"), true);
  assert.equal(hasChoiceId(JSON.stringify([{ id: "a", label: "A", html: "Alpha" }]), "b"), false);
});
