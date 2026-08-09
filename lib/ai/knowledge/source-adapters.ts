import { sql } from "drizzle-orm";
import type { db as database } from "@/db";
import type { aiKnowledgeSources } from "@/db/schema";
import type { IndexChunkInput } from "./indexer";

type Source = typeof aiKnowledgeSources.$inferSelect;
type Row = Record<string, unknown>;
const rows = (result: Awaited<ReturnType<typeof database.execute>>) => [...result] as Row[];
const value = (row: Row, key: string) => row[key];

export function publicMogiOptions(options: unknown) {
  if (!Array.isArray(options)) return [];
  return options.map((option) => {
    const item = option as Record<string, unknown>;
    return { no: item.no, text_ja: item.text_ja };
  });
}

function questionChunks(items: Row[], prefix: string, fields: { id: string; prompt: string; options: string; answer: string; explanation: string; category?: string; level?: string }): IndexChunkInput[] {
  return items.flatMap((row) => {
    const id = String(value(row, fields.id));
    return [
      { chunkKey: `${prefix}:${id}:prompt`, parentKey: `${prefix}:${id}`, text: { prompt: value(row, fields.prompt), options: value(row, fields.options) }, category: fields.category ? String(value(row, fields.category) ?? "") : undefined, jlptLevel: fields.level ? String(value(row, fields.level) ?? "") : undefined, answerVisibility: "public" as const },
      { chunkKey: `${prefix}:${id}:answer`, parentKey: `${prefix}:${id}`, text: { correctAnswer: value(row, fields.answer), explanation: value(row, fields.explanation) }, category: fields.category ? String(value(row, fields.category) ?? "") : undefined, jlptLevel: fields.level ? String(value(row, fields.level) ?? "") : undefined, answerVisibility: "protected" as const },
    ];
  });
}

export async function loadSourceBatch(db: typeof database, source: Source, cursor: string | null, limit = 100): Promise<{ chunks: IndexChunkInput[]; nextCursor: string | null; done: boolean }> {
  const after = cursor ?? "";
  let items: Row[];
  let chunks: IndexChunkInput[];
  if (source.module === "theory") {
    items = rows(await db.execute(sql`select id, title, reading, meaning, data, level, type, unit from theory_items where source = ${source.sourceKey} and status = 'published' and is_archived = false and id > ${after} order by id limit ${limit}`));
    chunks = items.map((row) => ({ chunkKey: `theory:${row.id}`, text: { title: row.title, reading: row.reading, meaning: row.meaning, data: row.data }, jlptLevel: String(row.level), category: String(row.type), metadata: { unit: row.unit } }));
  } else if (source.module === "jlpt_practice") {
    items = rows(await db.execute(sql`select id, question_text, options, correct_answer, explanation, section, level from jlpt_questions where status = 'published' and data_source = ${source.sourceKey} and id > ${after} order by id limit ${limit}`));
    chunks = questionChunks(items, "jlpt-practice", { id: "id", prompt: "question_text", options: "options", answer: "correct_answer", explanation: "explanation", category: "section", level: "level" });
  } else if (source.module === "jlpt_mock") {
    items = rows(await db.execute(sql`select id, coalesce(question_html, question_text) prompt, options, correct_answer, coalesce(explanation_id, explanation) explanation, section_code, level from nihonez_questions where status = 'published' and id > ${after} order by id limit ${limit}`));
    chunks = questionChunks(items, "jlpt-mock", { id: "id", prompt: "prompt", options: "options", answer: "correct_answer", explanation: "explanation", category: "section_code", level: "level" });
  } else if (source.module === "kaigo") {
    items = rows(await db.execute(sql`select id, prompt_html, choices, correct_choice_id, explanation_html, subject_name from questions where source = ${source.sourceKey} and is_verified = true and id > ${after} order by id limit ${limit}`));
    chunks = questionChunks(items, "kaigo", { id: "id", prompt: "prompt_html", options: "choices", answer: "correct_choice_id", explanation: "explanation_html", category: "subject_name" });
  } else if (source.module === "mogi") {
    items = rows(await db.execute(sql`select id::text, question_ja, options, answer::text, explanation, theme from mogi_questions where is_archived = false and id::text > ${after} order by id::text limit ${limit}`));
    items = items.map((row) => ({ ...row, explanation: { explanation: row.explanation, optionAnalysis: row.options }, options: publicMogiOptions(row.options) }));
    chunks = questionChunks(items, "mogi", { id: "id", prompt: "question_ja", options: "options", answer: "answer", explanation: "explanation", category: "theme" });
  } else if (source.module === "flashcard") {
    items = rows(await db.execute(sql`select id::text, term, reading, definition, set_id::text from flashcard_cards where is_archived = false and id::text > ${after} order by id::text limit ${limit}`));
    chunks = items.map((row) => ({ chunkKey: `flashcard:${row.id}`, text: { term: row.term, reading: row.reading, definition: row.definition }, metadata: { setId: row.set_id } }));
  } else if (source.module === "video") throw new Error("VIDEO_TRANSCRIPT_REQUIRED");
  else if (source.module === "kokushi_pdf") throw new Error("PDF_EXTRACTED_TEXT_REQUIRED");
  else throw new Error("SOURCE_ADAPTER_NOT_CONFIGURED");
  const nextCursor = items.length ? String(items.at(-1)!.id) : cursor;
  return { chunks, nextCursor, done: items.length < limit };
}
