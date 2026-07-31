import postgres from 'postgres';
import fs from 'fs';

const sql = postgres('postgresql://postgres:root@localhost:5432/kursus_jepang');
const items = JSON.parse(fs.readFileSync('tmp/translate-remaining-5.json', 'utf8'));

for (const item of items) {
  await sql`
    UPDATE nihonez_questions
    SET explanation = ${item.translated_explanation},
        explanation_status = 'translated',
        explanation_translated_at = NOW(),
        explanation_translation_version = 'manual-cleanup-v1',
        explanation_translation_provider = 'ai-translated'
    WHERE level = ${item.level}::text
      AND test_url = ${item.test_url}::text
      AND order_index = ${item.order_index}::int
  `;
}

console.log(`updated ${items.length}`);
await sql.end();
