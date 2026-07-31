import postgres from 'postgres';
const sql = postgres('postgresql://postgres:root@localhost:5432/kursus_jepang');

async function verify() {
  const stats = await sql`
    SELECT 
      level,
      COUNT(*) as total,
      COUNT(explanation) FILTER (WHERE explanation IS NOT NULL AND explanation != '') as has_explanation,
      COUNT(*) FILTER (WHERE explanation_status = 'translated') as ai_translated
    FROM nihonez_questions
    GROUP BY level
    ORDER BY level;
  `;
  console.table(stats);
  process.exit(0);
}
verify();
