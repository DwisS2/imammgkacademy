import fs from "node:fs";

const filePath = "lib/kaigofukushi/imported-questions-kakomonn.json";
const questions = JSON.parse(fs.readFileSync(filePath, "utf8")).filter(
  (question) => question.year === 2023,
);
const errors = [];
let completed = 0;
const stripTags = (value) =>
  value.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();

for (const question of questions) {
  const html = question.explanationHtml ?? "";
  if (!html.includes("kaigo-id-jp")) continue;
  completed += 1;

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
  const expectedCorrectCount = /2つ選びなさい/u.test(question.promptHtml)
    ? 2
    : 1;
  const correctSections = choiceSections.filter(
    (section) => section[1] === "is-correct",
  );

  if (!html.includes('class="kaigo-id-explanation kaigo-id-manual"')) {
    errors.push(`${question.id}: wrapper bilingual tidak ada`);
  }
  if (choiceSections.length !== 5) {
    errors.push(`${question.id}: ditemukan ${choiceSections.length} pilihan`);
  }
  if (correctSections.length !== expectedCorrectCount) {
    errors.push(
      `${question.id}: ditemukan ${correctSections.length} jawaban benar, seharusnya ${expectedCorrectCount}`,
    );
  }
  if (
    !correctSections.some(
      (section) => section[2] === String(question.correctChoiceId),
    )
  ) {
    errors.push(`${question.id}: correctChoiceId tidak ditandai benar`);
  }
  if (bilingualParagraphs.length < 8) {
    errors.push(
      `${question.id}: hanya ${bilingualParagraphs.length} paragraf bilingual`,
    );
  }
  if (!/[\u3040-\u30ff\u3400-\u9fff]/u.test(html)) {
    errors.push(`${question.id}: teks Jepang tidak ditemukan`);
  }
  if (/\u00c3|\u00e2\u20ac|\u00e4\u00bb\u2039|\u00e3\u0081/u.test(html)) {
    errors.push(`${question.id}: indikasi mojibake ditemukan`);
  }
  if (
    !question.choices?.some(
      (choice) => String(choice.id) === String(question.correctChoiceId),
    )
  ) {
    errors.push(`${question.id}: correctChoiceId tidak ada dalam choices`);
  }

  for (const [index, paragraph] of bilingualParagraphs.entries()) {
    if (!stripTags(paragraph[1])) {
      errors.push(`${question.id}: teks Jepang kosong pada paragraf ${index + 1}`);
    }
    if (!stripTags(paragraph[2])) {
      errors.push(
        `${question.id}: teks Indonesia kosong pada paragraf ${index + 1}`,
      );
    }
  }
}

if (questions.length !== 125) {
  errors.push(`jumlah soal tahun 2023 adalah ${questions.length}, bukan 125`);
}
if (completed !== 125) {
  errors.push(`jumlah soal bilingual tahun 2023 adalah ${completed}, bukan 125`);
}

if (errors.length > 0) {
  console.error(errors.join("\n"));
  process.exitCode = 1;
} else {
  console.log(
    `Audit lulus: ${completed}/125 soal tahun 2023 sudah bilingual dan valid.`,
  );
}
