import fs from "node:fs";

const questions = JSON.parse(
  fs.readFileSync("lib/kaigofukushi/imported-questions-kakomonn.json", "utf8"),
).filter((question) => question.year === 2021);
const bilingualParagraph =
  /<p(?:\s+class="([^"]*)")?><strong>日本語：<\/strong>([\s\S]*?)<br><strong>Indonesia:<\/strong>\s*([\s\S]*?)<\/p>/g;
const failures = [];
let completed = 0;

for (const question of questions) {
  const explanation = question.explanationHtml ?? "";
  if (!explanation.includes('class="kaigo-id-explanation kaigo-id-manual"')) {
    continue;
  }
  const paragraphs = [...explanation.matchAll(bilingualParagraph)];
  const choices = paragraphs.filter((match) =>
    match[1]?.split(/\s+/).includes("kaigo-id-choice"),
  );
  const correct = choices.filter((match) =>
    match[1]?.split(/\s+/).includes("is-correct"),
  );
  const correctIndex = question.choices.findIndex(
    (choice) => String(choice.id) === String(question.correctChoiceId),
  );
  if (paragraphs.length !== 8) failures.push(`${question.id}: ${paragraphs.length} paragraphs`);
  if (choices.length !== 5) failures.push(`${question.id}: ${choices.length} choices`);
  if (correct.length !== 1) failures.push(`${question.id}: ${correct.length} correct markers`);
  if (correctIndex < 0) failures.push(`${question.id}: correct choice missing`);
  else if (!choices[correctIndex]?.[1]?.split(/\s+/).includes("is-correct")) {
    failures.push(`${question.id}: wrong correct marker`);
  }
  for (const [, , japanese, indonesian] of paragraphs) {
    if (!/[\u3040-\u30ff\u3400-\u9fff]/.test(japanese) || !indonesian.trim()) {
      failures.push(`${question.id}: invalid bilingual paragraph`);
      break;
    }
  }
  completed += 1;
}

if (questions.length !== 124) failures.push(`Expected 124 questions, found ${questions.length}`);
console.log(`2021 bilingual manual explanations: ${completed}/${questions.length}`);
if (failures.length) {
  console.error(failures.join("\n"));
  process.exitCode = 1;
} else {
  console.log("Current bilingual batches passed.");
}
