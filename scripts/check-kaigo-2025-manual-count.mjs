import { readFile } from "node:fs/promises";

const INPUT_PATH = "lib/kaigofukushi/imported-questions-kakomonn.json";

const questions = JSON.parse(await readFile(INPUT_PATH, "utf8"));
const y2025 = questions.filter((question) => question.year === 2025);
const manual = y2025.filter((question) =>
  question.explanationHtml?.includes("kaigo-id-manual")
);
const auto = y2025.filter((question) =>
  question.explanationHtml?.includes("kaigo-id-auto")
);
const firstNonManual = y2025.find(
  (question) => !question.explanationHtml?.includes("kaigo-id-manual")
);

console.log(JSON.stringify({
  total2025: y2025.length,
  manual: manual.length,
  auto: auto.length,
  firstNonManual: firstNonManual?.id ?? null,
}, null, 2));
