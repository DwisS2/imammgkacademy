import test from "node:test";
import assert from "node:assert/strict";
import { sanitizeCsvCell } from "@/lib/kaigofukushi/csv";

test("CSV cell escapes quotes and keeps Japanese text", () => {
  assert.equal(sanitizeCsvCell('山田 "太郎", N1'), '"山田 ""太郎"", N1"');
});

test("CSV cell preserves newlines inside quoted field", () => {
  assert.equal(sanitizeCsvCell("baris 1\nbaris 2"), '"baris 1\nbaris 2"');
});

test("CSV cell prevents Excel formula injection", () => {
  assert.equal(sanitizeCsvCell("=HYPERLINK(\"http://example.com\")"), '"\'=HYPERLINK(""http://example.com"")"');
  assert.equal(sanitizeCsvCell("+SUM(1,2)"), '"\'+SUM(1,2)"');
  assert.equal(sanitizeCsvCell("-10"), '"\'-10"');
  assert.equal(sanitizeCsvCell("@cmd"), '"\'@cmd"');
  assert.equal(sanitizeCsvCell("\t=1+1"), '"\'\t=1+1"');
});
