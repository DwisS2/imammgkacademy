import { readFile, writeFile } from "node:fs/promises";

const INPUT_PATH = "lib/kaigofukushi/imported-questions-kakomonn.json";

function originalExplanation(html = "") {
  if (!html.includes("kaigo-id-original")) return html;
  const start = html.indexOf('
  </div>`;
}

const questions = JSON.parse(await readFile(INPUT_PATH, "utf8"));
const question = questions.find((item) => item.id === "2025-001");

if (!question) {
  throw new Error("Question 2025-001 was not found.");
}

question.explanationHtml = build2025001(originalExplanation(question.explanationHtml || ""));

await writeFile(INPUT_PATH, `${JSON.stringify(questions, null, 2)}\n`, "utf8");

console.log("Updated manual sentence-by-sentence explanation for 2025-001.");
