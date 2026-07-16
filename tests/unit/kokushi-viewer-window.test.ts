import test from "node:test";
import assert from "node:assert/strict";
import {
  PDF_VIRTUALIZATION_THRESHOLD,
  resolvePdfRenderWindow,
} from "@/lib/kokushi-navi/viewer-window";

test("small PDFs keep the full lightweight page structure", () => {
  assert.deepEqual(resolvePdfRenderWindow({ totalPages: 20, currentPage: 10 }), {
    virtualized: false,
    startPage: 1,
    endPage: 20,
  });
});

test("large PDFs render only a stable window around the current page", () => {
  assert.deepEqual(resolvePdfRenderWindow({
    totalPages: PDF_VIRTUALIZATION_THRESHOLD + 70,
    currentPage: 60,
  }), {
    virtualized: true,
    startPage: 57,
    endPage: 63,
  });
  assert.deepEqual(resolvePdfRenderWindow({ totalPages: 120, currentPage: 1 }), {
    virtualized: true,
    startPage: 1,
    endPage: 4,
  });
  assert.deepEqual(resolvePdfRenderWindow({ totalPages: 120, currentPage: 120 }), {
    virtualized: true,
    startPage: 117,
    endPage: 120,
  });
});
