import fs from "node:fs";
import path from "node:path";
import postgres from "postgres";

const connectionString = process.env.DATABASE_URL || "postgresql://postgres:root@localhost:5432/kursus_jepang";

async function main() {
  console.log("Reading imported-questions.json...");
  const jsonPath = path.resolve("lib/jlpt/imported-questions.json");
  if (!fs.existsSync(jsonPath)) {
    console.error(`File not found at ${jsonPath}`);
    process.exit(1);
  }

  const rawData = fs.readFileSync(jsonPath, "utf8");
  const allQuestions = JSON.parse(rawData);
  console.log(`Total questions loaded from JSON: ${allQuestions.length}`);

  // Validate and de-duplicate questions by id
  const seenIds = new Set();
  const uniqueQuestions = [];
  let duplicateCount = 0;

  for (const q of allQuestions) {
    if (
      q.id &&
      q.level &&
      q.section &&
      q.text &&
      Array.isArray(q.options) &&
      q.options.length >= 2 &&
      q.correctAnswer
    ) {
      const id = String(q.id);
      if (seenIds.has(id)) {
        duplicateCount++;
        continue;
      }
      seenIds.add(id);
      uniqueQuestions.push(q);
    }
  }

  console.log(`Filtered questions: ${uniqueQuestions.length} unique, skipped ${duplicateCount} duplicates.`);

  const filteredQuestions = uniqueQuestions;

  if (filteredQuestions.length === 0) {
    console.error("No valid questions found to seed!");
    process.exit(1);
  }

  console.log("Connecting to database...");
  const sql = postgres(connectionString);

  try {
    const batchSize = 100;
    let insertedCount = 0;

    for (let i = 0; i < filteredQuestions.length; i += batchSize) {
      const batch = filteredQuestions.slice(i, i + batchSize);

      const insertData = batch.map((q) => ({
        id: String(q.id),
        level: String(q.level),
        section: String(q.section),
        status: "published",
        question_text: String(q.text),
        options: JSON.stringify(q.options),
        correct_answer: String(q.correctAnswer),
        explanation: String(q.explanation || ""),
        course: q.course ? String(q.course) : null,
        source_url: q.sourceUrl && q.sourceUrl !== "" ? String(q.sourceUrl) : null,
        audio_url: q.audioUrl && q.audioUrl !== "" ? String(q.audioUrl) : null,
        image_urls: Array.isArray(q.imageUrls) && q.imageUrls.length > 0 ? JSON.stringify(q.imageUrls) : null,
        data_source: q.source ? String(q.source) : "learntowork",
        created_at: new Date()
      }));

      // Bulk insert
      await sql`
        INSERT INTO jlpt_questions ${sql(insertData, 
          'id', 'level', 'section', 'status', 'question_text', 'options', 
          'correct_answer', 'explanation', 'course', 'source_url', 'audio_url', 
          'image_urls', 'data_source', 'created_at'
        )}
        ON CONFLICT (id) DO UPDATE SET
          level = EXCLUDED.level,
          section = EXCLUDED.section,
          status = EXCLUDED.status,
          question_text = EXCLUDED.question_text,
          options = EXCLUDED.options,
          correct_answer = EXCLUDED.correct_answer,
          explanation = EXCLUDED.explanation,
          course = EXCLUDED.course,
          source_url = EXCLUDED.source_url,
          audio_url = EXCLUDED.audio_url,
          image_urls = EXCLUDED.image_urls,
          data_source = EXCLUDED.data_source
      `;

      insertedCount += batch.length;
      console.log(`Inserted/Updated ${insertedCount}/${filteredQuestions.length} questions...`);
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
