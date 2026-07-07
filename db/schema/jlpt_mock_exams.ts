import {
  boolean,
  index,
  integer,
  jsonb,
  pgTable,
  text,
  timestamp,
  unique,
  uniqueIndex,
  uuid,
} from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { users } from "./users";
import { nihonezQuestions } from "./nihonez_questions";

export type MockExamMode = "exam" | "practice";
export type MockExamAttemptStatus = "active" | "completed" | "abandoned";
export type MockExamSectionCode = "vocabulary" | "grammar_reading" | "language_reading" | "listening";

export const jlptMockExams = pgTable("jlpt_mock_exams", {
  id: text("id").primaryKey(),
  title: text("title").notNull(),
  sourceUrl: text("source_url").notNull().unique(),
  level: text("level").notNull(),
  status: text("status").default("published").notNull(),
  sectionDurations: jsonb("section_durations").$type<Record<string, number>>().notNull(),
  questionCount: integer("question_count").default(0).notNull(),
  orderIndex: integer("order_index").default(0).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
}, (table) => ({
  levelStatusIdx: index("idx_jlpt_mock_exams_level_status").on(table.level, table.status),
}));

export const jlptMockExamQuestionOverrides = pgTable("jlpt_mock_exam_question_overrides", {
  questionId: text("question_id").primaryKey().references(() => nihonezQuestions.id, { onDelete: "cascade" }),
  questionText: text("question_text"),
  questionHtml: text("question_html"),
  options: jsonb("options").$type<string[]>(),
  optionsHtml: jsonb("options_html").$type<string[]>(),
  correctAnswer: text("correct_answer"),
  explanation: text("explanation"),
  passageHtml: text("passage_html"),
  imageUrls: jsonb("image_urls").$type<string[]>(),
  audioUrl: text("audio_url"),
  sectionCode: text("section_code"),
  subsectionName: text("subsection_name"),
  subsectionOrder: integer("subsection_order"),
  orderIndex: integer("order_index"),
  status: text("status"),
  updatedBy: uuid("updated_by").references(() => users.id, { onDelete: "set null" }),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const jlptMockExamAttempts = pgTable("jlpt_mock_exam_attempts", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: uuid("user_id").references(() => users.id, { onDelete: "cascade" }).notNull(),
  examId: text("exam_id").references(() => jlptMockExams.id, { onDelete: "cascade" }).notNull(),
  mode: text("mode").$type<MockExamMode>().notNull(),
  status: text("status").$type<MockExamAttemptStatus>().default("active").notNull(),
  currentSection: text("current_section").$type<MockExamSectionCode>(),
  sectionStartedAt: timestamp("section_started_at"),
  sectionDeadlineAt: timestamp("section_deadline_at"),
  breakStartedAt: timestamp("break_started_at"),
  breakDeadlineAt: timestamp("break_deadline_at"),
  sectionDurations: jsonb("section_durations").$type<Record<string, number>>().notNull(),
  lockedSections: jsonb("locked_sections").$type<string[]>().default([]).notNull(),
  playedAudioQuestions: jsonb("played_audio_questions").$type<string[]>().default([]).notNull(),
  audioPlaybackClaims: jsonb("audio_playback_claims").$type<Record<string, string>>().default({}).notNull(),
  totalQuestions: integer("total_questions").notNull(),
  answered: integer("answered").default(0).notNull(),
  correct: integer("correct").default(0).notNull(),
  scorePercent: integer("score_percent").default(0).notNull(),
  focusViolations: integer("focus_violations").default(0).notNull(),
  startedAt: timestamp("started_at").defaultNow().notNull(),
  lastActivityAt: timestamp("last_activity_at").defaultNow().notNull(),
  completedAt: timestamp("completed_at"),
  abandonedAt: timestamp("abandoned_at"),
}, (table) => ({
  userIdx: index("idx_jlpt_mock_attempts_user").on(table.userId),
  userStatusIdx: index("idx_jlpt_mock_attempts_user_status").on(table.userId, table.status),
  examIdx: index("idx_jlpt_mock_attempts_exam").on(table.examId),
  oneActiveAttempt: uniqueIndex("unq_jlpt_mock_attempts_active_user_exam")
    .on(table.userId, table.examId)
    .where(sql`${table.status} = 'active'`),
}));

export const jlptMockExamRateLimits = pgTable("jlpt_mock_exam_rate_limits", {
  userId: uuid("user_id").references(() => users.id, { onDelete: "cascade" }).notNull(),
  operation: text("operation").notNull(),
  count: integer("count").default(0).notNull(),
  resetAt: timestamp("reset_at").notNull(),
}, (table) => ({
  userOperationUnique: unique("unq_jlpt_mock_rate_limit_user_operation").on(table.userId, table.operation),
  resetAtIdx: index("idx_jlpt_mock_rate_limits_reset_at").on(table.resetAt),
}));

export const jlptMockExamAttemptQuestions = pgTable("jlpt_mock_exam_attempt_questions", {
  id: uuid("id").defaultRandom().primaryKey(),
  attemptId: uuid("attempt_id").references(() => jlptMockExamAttempts.id, { onDelete: "cascade" }).notNull(),
  sourceQuestionId: text("source_question_id").references(() => nihonezQuestions.id, { onDelete: "set null" }),
  sectionCode: text("section_code").$type<MockExamSectionCode>().notNull(),
  sectionName: text("section_name").notNull(),
  subsectionName: text("subsection_name"),
  questionNumber: integer("question_number"),
  orderIndex: integer("order_index").notNull(),
  questionText: text("question_text").notNull(),
  questionHtml: text("question_html"),
  options: jsonb("options").$type<string[]>().notNull(),
  optionsHtml: jsonb("options_html").$type<string[]>(),
  correctAnswer: text("correct_answer").notNull(),
  explanation: text("explanation"),
  passageHtml: text("passage_html"),
  imageUrls: jsonb("image_urls").$type<string[]>(),
  audioUrl: text("audio_url"),
}, (table) => ({
  attemptOrderUnique: unique("unq_jlpt_mock_attempt_question_order").on(table.attemptId, table.orderIndex),
  attemptIdx: index("idx_jlpt_mock_attempt_questions_attempt").on(table.attemptId),
}));

export const jlptMockExamAnswers = pgTable("jlpt_mock_exam_answers", {
  id: uuid("id").defaultRandom().primaryKey(),
  attemptId: uuid("attempt_id").references(() => jlptMockExamAttempts.id, { onDelete: "cascade" }).notNull(),
  attemptQuestionId: uuid("attempt_question_id").references(() => jlptMockExamAttemptQuestions.id, { onDelete: "cascade" }).notNull(),
  chosenAnswer: text("chosen_answer"),
  isCorrect: boolean("is_correct").default(false).notNull(),
  timeSpentSeconds: integer("time_spent_seconds").default(0).notNull(),
  answeredAt: timestamp("answered_at").defaultNow().notNull(),
}, (table) => ({
  attemptQuestionUnique: unique("unq_jlpt_mock_answer_question").on(table.attemptId, table.attemptQuestionId),
  attemptIdx: index("idx_jlpt_mock_answers_attempt").on(table.attemptId),
}));

export const jlptMockExamQuestionBookmarks = pgTable("jlpt_mock_exam_question_bookmarks", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: uuid("user_id").references(() => users.id, { onDelete: "cascade" }).notNull(),
  questionId: text("question_id").references(() => nihonezQuestions.id, { onDelete: "cascade" }).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
}, (table) => ({
  userQuestionUnique: unique("unq_jlpt_mock_bookmark").on(table.userId, table.questionId),
}));

export const jlptMockExamQuestionNotes = pgTable("jlpt_mock_exam_question_notes", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: uuid("user_id").references(() => users.id, { onDelete: "cascade" }).notNull(),
  questionId: text("question_id").references(() => nihonezQuestions.id, { onDelete: "cascade" }).notNull(),
  content: text("content").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
}, (table) => ({
  userQuestionUnique: unique("unq_jlpt_mock_note").on(table.userId, table.questionId),
}));

export const jlptMockExamQuestionReports = pgTable("jlpt_mock_exam_question_reports", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: uuid("user_id").references(() => users.id, { onDelete: "cascade" }).notNull(),
  questionId: text("question_id").references(() => nihonezQuestions.id, { onDelete: "cascade" }).notNull(),
  category: text("category").notNull(),
  message: text("message"),
  status: text("status").default("open").notNull(),
  resolvedBy: uuid("resolved_by").references(() => users.id, { onDelete: "set null" }),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  resolvedAt: timestamp("resolved_at"),
}, (table) => ({
  statusIdx: index("idx_jlpt_mock_reports_status").on(table.status),
  questionIdx: index("idx_jlpt_mock_reports_question").on(table.questionId),
}));
