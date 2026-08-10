import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

test("AI source registration has a CommonJS-compatible async entrypoint", () => {
  const source = readFileSync("scripts/register-ai-sources.ts", "utf8");

  assert.match(source, /async function main\(\)/);
  assert.match(source, /void main\(\)\.catch/);
  assert.match(source, /finally/);
});
