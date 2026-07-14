import { pgTable, text, integer, jsonb, timestamp, index } from "drizzle-orm/pg-core";

export const nihonezQuestions = pgTable("nihonez_questions", {
  id: text("id").primaryKey(), // e.g. "nihonez-n5-july2025-q01"
  testName: text("test_name").notNull(), // e.g. "JLPT N5 Mock Test – July 2025"
  testUrl: text("test_url").notNull(), // URL sumber halaman test
  level: text("level").notNull(), // "N1" | "N2" | "N3" | "N4" | "N5"
  sectionName: text("section_name").notNull(), // e.g. "Vocabulary" | "Grammar" | "Reading" | "Listening"
  questionNumber: integer("question_number"), // nomor soal dalam test asli
  questionText: text("question_text").notNull(), // teks soal lengkap
  questionHtml: text("question_html"),
  options: jsonb("options").$type<string[]>().notNull(), // 4 pilihan jawaban
  optionsHtml: jsonb("options_html").$type<string[]>(),
  correctAnswer: text("correct_answer").notNull(), // "A" | "B" | "C" | "D" atau teks jawaban benar
  explanation: text("explanation"), // pembahasan jawaban
  imageUrls: jsonb("image_urls").$type<string[]>(), // URL gambar jika ada
  audioUrl: text("audio_url"), // URL audio jika ada
  sourceImageUrls: jsonb("source_image_urls").$type<string[]>(),
  sourceAudioUrl: text("source_audio_url"),
  passageHtml: text("passage_html"),
  sectionCode: text("section_code"),
  subsectionName: text("subsection_name"),
  subsectionOrder: integer("subsection_order"),
  orderIndex: integer("order_index"),
  status: text("status").default("imported").notNull(), // imported, reviewed, published, archived
  scrapedAt: timestamp("scraped_at").defaultNow().notNull(), // kapan soal di-scrape
  createdAt: timestamp("created_at").defaultNow().notNull(),
  // Explanation tracking (added migration 0017)
  explanationSource: text("explanation_source"), // URL atau identifier sumber pembahasan
  explanationScrapedAt: timestamp("explanation_scraped_at"), // kapan pembahasan terakhir di-scrape
  explanationStatus: text("explanation_status").default("missing"), // missing | scraped | unavailable | conflict
  // Translation tracking (added migration 0018). `explanation` stays untouched as the
  // original-language source; `explanationId` is the Indonesian translation shown to users.
  explanationId: text("explanation_id"), // pembahasan bahasa Indonesia hasil translasi
  explanationTranslatedAt: timestamp("explanation_translated_at"), // kapan translasi terakhir dibuat/diperbarui
  explanationTranslationVersion: text("explanation_translation_version"), // versi prompt/skema translasi, e.g. "v1"
  explanationTranslationProvider: text("explanation_translation_provider"), // e.g. "claude-sonnet-5-manual"
}, (t) => ({
  idxLevel: index("idx_nihonez_questions_level").on(t.level),
  idxSection: index("idx_nihonez_questions_section").on(t.sectionName),
  idxLevelSection: index("idx_nihonez_questions_level_section").on(t.level, t.sectionName),
  idxTestName: index("idx_nihonez_questions_test_name").on(t.testName),
  idxStatus: index("idx_nihonez_questions_status").on(t.status),
  idxTestOrder: index("idx_nihonez_questions_test_order").on(t.testUrl, t.orderIndex),
}));
