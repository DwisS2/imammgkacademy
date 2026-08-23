import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

test("development database pool survives server-module reloads and stays bounded", () => {
  const source = readFileSync("db/index.ts", "utf8");

  assert.match(source, /globalForDb\.kursusJepangDbClient \?\?/);
  assert.match(source, /globalForDb\.kursusJepangDbClient = dbClient/);
  assert.match(source, /NODE_ENV === "development" \? 5 : 10/);
});
