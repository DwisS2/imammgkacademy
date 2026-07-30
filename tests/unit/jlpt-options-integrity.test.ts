import assert from "node:assert/strict";
import test from "node:test";
import { classifyOptionsIntegrity } from "../../lib/jlpt/options-integrity";

test("options integrity normalizes markup, entities, and whitespace", () => {
  const result = classifyOptionsIntegrity(["A & B", "東京 行き"], ["<strong>A &amp; B</strong>", "東京\n行き"], "B");
  assert.equal(result.status, "MATCH");
});

test("options integrity distinguishes order and text mismatches", () => {
  assert.equal(classifyOptionsIntegrity(["satu", "dua"], ["dua", "satu"], "A").status, "ORDER_MISMATCH");
  assert.equal(classifyOptionsIntegrity(["satu", "dua"], ["satu", "tiga"], "A").status, "TEXT_MISMATCH");
});

test("options integrity reports missing, invalid, and unparsable HTML", () => {
  assert.equal(classifyOptionsIntegrity(["satu", "dua"], null, "A").status, "MISSING_OPTIONS_HTML");
  assert.equal(classifyOptionsIntegrity(["satu", "dua"], ["satu", 2], "A").status, "UNPARSABLE");
  assert.equal(classifyOptionsIntegrity(["satu", "dua"], ["satu", '<img src="x" onerror="alert(1)">dua'], "A").status, "INVALID_HTML");
});

test("options integrity reports an absent or out-of-range answer first", () => {
  assert.equal(classifyOptionsIntegrity(["satu", "dua"], null, "C").status, "CORRECT_ANSWER_MISSING");
});

test("question 9001 corrected option contract is a semantic match", () => {
  const options = ["食料品を自宅まで届けること", "弁当を自宅まで届けること", "車で移動販売を行うこと", "店への移動手段を増やすこと"];
  const result = classifyOptionsIntegrity(options, options, "C");
  assert.equal(result.status, "MATCH");
  assert.equal(result.normalizedOptionsHtml[2], "車で移動販売を行うこと");
});
