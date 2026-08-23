import assert from "node:assert/strict";
import test from "node:test";
import { PgDialect } from "drizzle-orm/pg-core";
import { chunksInGeneration, chunksOutsideGeneration } from "../../lib/ai/knowledge/indexer";

test("index finalization selects chunks outside the completed generation without relying on clocks", () => {
  const query = new PgDialect().sqlToQuery(chunksOutsideGeneration("source-id", "generation-id"));

  assert.match(query.sql, /metadata[^]*generation[^]*<>/);
  assert.deepEqual(query.params, ["source-id", "generation-id"]);

  const currentQuery = new PgDialect().sqlToQuery(chunksInGeneration("source-id", "generation-id"));
  assert.match(currentQuery.sql, /metadata[^]*generation[^]*=/);
  assert.deepEqual(currentQuery.params, ["source-id", "generation-id"]);
});
