import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const scriptDirectory = path.dirname(fileURLToPath(import.meta.url));
const repositoryRoot = path.resolve(scriptDirectory, "..");
const dataPath = path.join(
  repositoryRoot,
  "lib",
  "kaigofukushi",
  "imported-questions-kakomonn.json",
);

const questions = JSON.parse(fs.readFileSync(dataPath, "utf8")).filter(
  (question) => question.year === 2024,
);
const errors = [];
const stripTags = (value) =>
  value.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();

for (const question of questions) {
  const html = question.explanationHtml ?? "";
  const label = question.id ?? `number-${question.number}`;
  const choiceSections = [
    ...html.matchAll(
      /<section class="kaigo-id-choice (is-correct|is-wrong)">\s*<h4>Pilihan ([1-5])\./g,
    ),
  ];
  const bilingualParagraphs = [
    ...html.matchAll(
      /<p><span class="kaigo-id-jp">([\s\S]*?)<\/span><br \/>([\s\S]*?)<\/p>/g,
    ),
  ];
  const correctSections = choiceSections.filter(
    (match) => match[1] === "is-correct",
  );
  const wrongSections = choiceSections.filter(
    (match) => match[1] === "is-wrong",
  );
  const expectedCorrectCount = /2つ選びなさい/u.test(question.promptHtml)
    ? 2
    : 1;

  if (!html.includes('class="kaigo-id-explanation kaigo-id-manual"')) {
    errors.push(`${label}: wrapper explanation tidak ada`);
  }
  if (choiceSections.length !== 5) {
    errors.push(`${label}: choice section ${choiceSections.length}, seharusnya 5`);
  }
  if (correctSections.length !== expectedCorrectCount) {
    errors.push(
      `${label}: correct section ${correctSections.length}, seharusnya ${expectedCorrectCount}`,
    );
  }
  if (wrongSections.length !== 5 - expectedCorrectCount) {
    errors.push(
      `${label}: wrong section ${wrongSections.length}, seharusnya ${5 - expectedCorrectCount}`,
    );
  }
  if (
    !correctSections.some(
      (section) => section[2] === String(question.correctChoiceId),
    )
  ) {
    errors.push(
      `${label}: correctChoiceId ${question.correctChoiceId} tidak ditandai benar`,
    );
  }
  if (bilingualParagraphs.length < 8) {
    errors.push(
      `${label}: paragraf bilingual ${bilingualParagraphs.length}, minimal 8`,
    );
  }
  if (!/[\u3040-\u30ff\u3400-\u9fff]/u.test(html)) {
    errors.push(`${label}: teks Jepang tidak ditemukan`);
  }
  if (/\u00c3|\u00e2\u20ac|\u00e4\u00bb\u2039|\u00e3\u0081/u.test(html)) {
    errors.push(`${label}: indikasi mojibake ditemukan`);
  }
  if (
    !question.choices?.some(
      (choice) => String(choice.id) === String(question.correctChoiceId),
    )
  ) {
    errors.push(`${label}: correctChoiceId tidak ada dalam choices`);
  }

  for (const [index, paragraph] of bilingualParagraphs.entries()) {
    if (!stripTags(paragraph[1])) {
      errors.push(`${label}: teks Jepang kosong pada paragraf ${index + 1}`);
    }
    if (!stripTags(paragraph[2])) {
      errors.push(`${label}: teks Indonesia kosong pada paragraf ${index + 1}`);
    }
  }
}

if (questions.length !== 125) {
  errors.push(`jumlah soal 2024 ${questions.length}, seharusnya 125`);
}

if (errors.length > 0) {
  console.error(errors.join("\n"));
  process.exitCode = 1;
} else {
  console.log(
    `Audit lulus: ${questions.length}/125 soal tahun 2024 memiliki penjelasan bilingual yang valid.`,
  );
}
