import postgres from 'postgres';
const sql = postgres('postgresql://postgres:root@localhost:5432/kursus_jepang');
const rows = await sql`
  SELECT level, test_url, order_index, question_number, explanation
  FROM nihonez_questions
  WHERE level IN ('N2', 'N3')
    AND explanation IS NOT NULL
    AND explanation != ''
  ORDER BY level, order_index
`;
const indoKeywords = ['Jawaban', 'Pembahasan', 'Analisis', 'Pilihan', 'Benar', 'Salah', 'tidak', 'yang', 'dan', 'adalah', 'untuk', 'dari', 'ke', 'di', 'pada', 'dengan', 'ini', 'itu', 'seperti', 'karena', 'tetapi', 'juga', 'sudah', 'belum', 'masih', 'hanya', 'saja'];
const engKeywords = ['Answer', 'Correct', 'Incorrect', 'Explanation', 'Translation', 'Why', 'Options', 'means', 'is not', 'is a', 'This', 'The ', 'of the', 'in the', 'to be', 'has been', 'are used', 'is used', 'was used', 'will be', 'can be', 'should be', 'must be', 'may be', 'might be', 'could be', 'would be', 'is written', 'is read', 'is called', 'is known', 'is used to', 'refers to', 'consists of', 'contains', 'includes', 'such as', 'for example', 'in other words', 'on the other hand', 'in contrast', 'similar to', 'different from', 'compared to', 'as well as', 'in addition', 'however', 'therefore', 'moreover', 'furthermore', 'nevertheless', 'consequently', 'accordingly', 'hence', 'thus', 'so that', 'in order to', 'due to', 'owing to', 'as a result', 'in fact', 'in general', 'in particular', 'for instance', 'that is', 'i.e.', 'e.g.', 'is correct', 'is not a', 'is the', 'are the', 'was the', 'were the'];
const remaining = [];
for (const r of rows) {
  const exp = r.explanation || '';
  const engScore = engKeywords.filter(kw => exp.includes(kw)).length;
  const indoScore = indoKeywords.filter(kw => exp.includes(kw)).length;
  if (engScore > indoScore && engScore >= 2) remaining.push(r);
}
console.log(JSON.stringify(remaining, null, 2));
await sql.end();
