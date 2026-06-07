import fs from "node:fs";
import path from "node:path";
import postgres from "postgres";

const connectionString = process.env.DATABASE_URL || "postgresql://postgres:root@localhost:5432/kursus_jepang";

async function main() {
  console.log("Reading imported-questions-kakomonn.json...");
  const jsonPath = path.resolve("lib/kaigofukushi/imported-questions-kakomonn.json");
  if (!fs.existsSync(jsonPath)) {
    console.error(`File not found at ${jsonPath}`);
    process.exit(1);
  }

  const rawData = fs.readFileSync(jsonPath, "utf8");
  const allQuestions = JSON.parse(rawData);
  console.log(`Total questions loaded from JSON: ${allQuestions.length}`);

  // Filter questions using the same rules as lib/kaigofukushi/questions.ts
  const filteredQuestions = allQuestions.filter(
    (q) =>
      q.id &&
      Number.isFinite(q.year) &&
      q.examRound &&
      q.subjectId &&
      q.subjectName &&
      Number.isFinite(q.number) &&
      q.promptHtml &&
      Array.isArray(q.choices) &&
      q.choices.length >= 2 &&
      q.correctChoiceId &&
      q.choices.some((c) => String(c.id) === String(q.correctChoiceId)) &&
      q.explanationHtml !== undefined
  );

  console.log(`Filtered questions to import: ${filteredQuestions.length}`);

  console.log("Connecting to database...");
  const sql = postgres(connectionString);

  try {
    // We will insert in batches of 200
    const batchSize = 200;
    let insertedCount = 0;

    for (let i = 0; i < filteredQuestions.length; i += batchSize) {
      const batch = filteredQuestions.slice(i, i + batchSize);
      
      const insertData = batch.map((q) => ({
        id: String(q.id),
        source: "kaigofukushi",
        year: Number(q.year),
        exam_round: String(q.examRound),
        subject_id: Number(q.subjectId),
        subject_name: String(q.subjectName),
        number: Number(q.number),
        prompt_html: String(q.promptHtml),
        choices: JSON.stringify(q.choices.map(c => ({ id: String(c.id), label: String(c.label), html: String(c.html) }))),
        correct_choice_id: String(q.correctChoiceId),
        explanation_html: String(q.explanationHtml),
      }));

      // Bulk insert using postgres-js helpers
      await sql`
        INSERT INTO questions ${sql(insertData, 
          'id', 'source', 'year', 'exam_round', 'subject_id', 'subject_name', 
          'number', 'prompt_html', 'choices', 'correct_choice_id', 'explanation_html'
        )}
        ON CONFLICT (id) DO UPDATE SET
          source = EXCLUDED.source,
          year = EXCLUDED.year,
          exam_round = EXCLUDED.exam_round,
          subject_id = EXCLUDED.subject_id,
          subject_name = EXCLUDED.subject_name,
          number = EXCLUDED.number,
          prompt_html = EXCLUDED.prompt_html,
          choices = EXCLUDED.choices,
          correct_choice_id = EXCLUDED.correct_choice_id,
          explanation_html = EXCLUDED.explanation_html
      `;

      insertedCount += batch.length;
      console.log(`Inserted ${insertedCount}/${filteredQuestions.length} questions...`);
    }

    console.log("Seeding finished successfully!");
  } catch (err) {
    console.error("Seeding failed:", err);
    process.exit(1);
  } finally {
    await sql.end();
  }
}

main();
