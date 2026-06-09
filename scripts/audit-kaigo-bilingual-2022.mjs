import fs from "node:fs";

const file = "lib/kaigofukushi/imported-questions-kakomonn.json";
const questions = JSON.parse(fs.readFileSync(file, "utf8")).filter(
  (question) => question.year === 2022,
);
const bilingualParagraph =
  /<p(?:\s+class="([^"]*)")?><strong>日本語：<\/strong>([\s\S]*?)<br><strong>Indonesia:<\/strong>\s*([\s\S]*?)<\/p>/g;
const mojibake = /(?:Ã£.|Ã‚.|Ã¢â‚¬|Ã¯Â¿Â½|ï¿½|æ—¥æœ¬)/;
const failures = [];
let completed = 0;

for (const question of questions) {
  const explanation = question.explanationHtml ?? "";
  if (!explanation.includes('class="kaigo-id-explanation kaigo-id-manual"')) {
    failures.push(`${question.id}: missing manual explanation wrapper`);
    continue;
  }

  const paragraphs = [...explanation.matchAll(bilingualParagraph)];
  const choiceParagraphs = paragraphs.filter((match) =>
    match[1]?.split(/\s+/).includes("kaigo-id-choice"),
  );
  const correctParagraphs = choiceParagraphs.filter((match) =>
    match[1]?.split(/\s+/).includes("is-correct"),
  );
  const correctIndex =
    question.choices.findIndex(
      (choice) => String(choice.id) === String(question.correctChoiceId),
    ) + 1;

  if (paragraphs.length !== 8) {
    failures.push(`${question.id}: ${paragraphs.length} bilingual paragraphs`);
  }
  if (choiceParagraphs.length !== 5) {
    failures.push(`${question.id}: ${choiceParagraphs.length} choice paragraphs`);
  }
  if (correctParagraphs.length !== 1) {
    failures.push(`${question.id}: ${correctParagraphs.length} correct markers`);
  }
  if (correctIndex < 1) {
    failures.push(`${question.id}: correctChoiceId does not exist in choices`);
  } else if (
    choiceParagraphs[correctIndex - 1] &&
    !choiceParagraphs[correctIndex - 1][1]?.split(/\s+/).includes("is-correct")
  ) {
    failures.push(`${question.id}: correct choice is not marked`);
  }

  for (const [, , japanese, indonesian] of paragraphs) {
    if (!japanese.trim() || !indonesian.trim()) {
      failures.push(`${question.id}: empty Japanese or Indonesian paragraph`);
      break;
    }
    if (!/[\u3040-\u30ff\u3400-\u9fff]/.test(japanese)) {
      failures.push(`${question.id}: Japanese side has no Japanese characters`);
      break;
    }
    if (mojibake.test(japanese) || mojibake.test(indonesian)) {
      failures.push(`${question.id}: possible mojibake`);
      break;
    }
  }

  completed += 1;
}

if (questions.length !== 125) {
  failures.push(`Expected 125 questions for 2022, found ${questions.length}`);
}
if (completed !== 125) {
  failures.push(`Expected 125 manual explanations, found ${completed}`);
}

console.log(`2022 bilingual manual explanations: ${completed}/${questions.length}`);

if (failures.length) {
  console.error(failures.join("\n"));
  process.exitCode = 1;
} else {
  console.log("Audit passed.");
}
