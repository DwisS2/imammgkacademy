import postgres from 'postgres';
const sql = postgres('postgresql://postgres:root@localhost:5432/kursus_jepang');

// Identify English explanations in N2 and N3
const rows = await sql`
  SELECT level, test_url, section_name, order_index, question_number, explanation
  FROM nihonez_questions
  WHERE level IN ('N2', 'N3')
    AND explanation IS NOT NULL
    AND explanation != ''
  ORDER BY level, order_index
`;

let englishCount = 0;
let indoCount = 0;
const englishItems = [];

for (const r of rows) {
  const exp = r.explanation || '';
  // Check if explanation contains significant English content
  // Indonesian explanations typically contain: "Jawaban", "Benar", "Salah", "Pembahasan", "Analisis", "Pilihan", "Tidak", "tidak", "yang", "dan", "adalah", "untuk", "dari", "ke", "di", "pada", "dengan", "ini", "itu"
  // English explanations typically contain: "Answer", "Correct", "Incorrect", "Explanation", "Translation", "Why", "Options", "is not", "is a", "means", "This", "The"

  const indoKeywords = ['Jawaban', 'Pembahasan', 'Analisis', 'Pilihan', 'Benar', 'Salah', 'tidak', 'yang', 'dan', 'adalah', 'untuk', 'dari', 'ke', 'di', 'pada', 'dengan', 'ini', 'itu', 'seperti', 'karena', 'tetapi', 'juga', 'sudah', 'belum', 'masih', 'hanya', 'saja'];
  const engKeywords = ['Answer', 'Correct', 'Incorrect', 'Explanation', 'Translation', 'Why', 'Options', 'means', 'is not', 'is a', 'This', 'The ', 'of the', 'in the', 'to be', 'has been', 'are used', 'is used', 'was used', 'will be', 'can be', 'should be', 'must be', 'may be', 'might be', 'could be', 'would be', 'is written', 'is read', 'is called', 'is known', 'is used to', 'refers to', 'consists of', 'contains', 'includes', 'such as', 'for example', 'in other words', 'on the other hand', 'in contrast', 'similar to', 'different from', 'compared to', 'as well as', 'in addition', 'however', 'therefore', 'moreover', 'furthermore', 'nevertheless', 'consequently', 'accordingly', 'hence', 'thus', 'so that', 'in order to', 'due to', 'owing to', 'as a result', 'in fact', 'in general', 'in particular', 'for instance', 'for example', 'that is', 'i.e.', 'e.g.'];

  const engScore = engKeywords.filter(kw => exp.includes(kw)).length;
  const indoScore = indoKeywords.filter(kw => exp.includes(kw)).length;

  if (engScore > indoScore && engScore >= 2) {
    englishCount++;
    englishItems.push({
      level: r.level,
      order_index: r.order_index,
      qn: r.question_number,
      test_slug: r.test_url.split('/').filter(Boolean).pop(),
      engScore,
      indoScore,
      sample: exp.substring(0, 200)
    });
  } else {
    indoCount++;
  }
}

console.log(`Total N2+N3 explanations: ${rows.length}`);
console.log(`English: ${englishCount}`);
console.log(`Indonesian: ${indoCount}`);
console.log(`\n=== English explanations sample (first 30) ===`);
for (const item of englishItems.slice(0, 30)) {
  console.log(`\n${item.level} | ${item.test_slug} | order=${item.order_index} qn=${item.qn}`);
  console.log(`  Eng score: ${item.engScore}, Indo score: ${item.indoScore}`);
  console.log(`  Sample: ${item.sample}`);
}

console.log(`\nTotal English items: ${englishItems.length}`);

await sql.end();
