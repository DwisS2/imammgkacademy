import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

test("AI source registration has a CommonJS-compatible async entrypoint", () => {
  const source = readFileSync("scripts/register-ai-sources.ts", "utf8");

  assert.match(source, /async function main\(\)/);
  assert.match(source, /void main\(\)\.catch/);
  assert.match(source, /finally/);
});

test("AI evaluation scripts have CommonJS-compatible async entrypoints", () => {
  for (const path of ["scripts/run-ai-eval.ts", "scripts/build-ai-eval-submission.ts"]) {
    const source = readFileSync(path, "utf8");
    assert.match(source, /async function main\(\)/);
    assert.match(source, /void main\(\)\.catch/);
  }

  const packageJson = JSON.parse(readFileSync("package.json", "utf8")) as { scripts: Record<string, string> };
  assert.match(packageJson.scripts["ai:eval:run"], /--env-file=\.env/);
  assert.match(packageJson.scripts["ai:eval:build"], /--env-file=\.env/);
  const runner = readFileSync("scripts/run-ai-eval.ts", "utf8");
  assert.match(runner, /checkpointBinding/);
  assert.match(runner, /outputTokenLimit: TUTOR_MAX_OUTPUT_TOKENS/);
  assert.match(runner, /reasoningMode: "disabled"/);
  assert.match(runner, /hashExecutableEvalCase/);
  assert.match(runner, /rename\(checkpointTempPath, checkpointPath\)/);
});

test("Tutor production and executable eval share the fixed evaluated output budget", () => {
  const route = readFileSync("app/api/ai/chat/route.ts", "utf8");
  const runner = readFileSync("scripts/run-ai-eval.ts", "utf8");
  assert.match(route, /maxTokens: requestOutputLimit/);
  assert.match(runner, /TUTOR_MAX_OUTPUT_TOKENS/);
  assert.match(route, /limit: TUTOR_RETRIEVAL_LIMIT/);
  assert.match(runner, /TUTOR_RETRIEVAL_LIMIT/);
});
