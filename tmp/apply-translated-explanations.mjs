import postgres from 'postgres';
import fs from 'fs';

const sql = postgres('postgresql://imam:imam072018@localhost:5432/kursus_jepang');

// Load translated explanations
const translated = JSON.parse(fs.readFileSync('tmp/translated-explanations.json', 'utf8'));

console.log(`Loaded ${translated.length} translated explanations`);

let updated = 0;
let skipped = 0;

for (const item of translated) {
  const { level, test_url, order_index, translated_explanation } = item;
  
  if (!translated_explanation || translated_explanation.trim() === '') {
    console.log(`  [SKIP] ${level} | order=${order_index} - empty translation`);
    skipped++;
    continue;
  }
  
  const result = await sql`
    UPDATE nihonez_questions
    SET explanation = ${translated_explanation},
        explanation_status = 'translated',
        explanation_translated_at = NOW(),
        explanation_translation_version = ${`n${level}-batch-translated-id-v1`},
        explanation_translation_provider = 'ai-translated'
    WHERE level = ${level}::text
      AND test_url = ${test_url}::text
      AND order_index = ${order_index}::int
      AND explanation IS DISTINCT FROM ${translated_explanation}
  `;
  
  if (result.count > 0) {
    updated++;
    if (updated % 100 === 0) {
      console.log(`  Progress: ${updated}/${translated.length} updated`);
    }
  } else {
    console.log(`  [SKIP] ${level} | order=${order_index} - no matching row or already up to date`);
    skipped++;
  }
}

console.log(`\nFinished!`);
console.log(`  Updated: ${updated}`);
console.log(`  Skipped: ${skipped}`);
console.log(`  Total processed: ${translated.length}`);

await sql.end();