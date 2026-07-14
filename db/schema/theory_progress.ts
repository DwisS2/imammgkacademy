import { boolean, index, integer, pgTable, text, timestamp, unique, uuid } from "drizzle-orm/pg-core";
import { users } from "./users";
import { theoryItems } from "./theory_items";

export const theoryItemProgress = pgTable("theory_item_progress", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: uuid("user_id").references(() => users.id, { onDelete: "cascade" }).notNull(),
  itemId: text("item_id").references(() => theoryItems.id, { onDelete: "restrict" }).notNull(),
  lessonId: text("lesson_id").notNull(),
  level: text("level").notNull(),
  materialType: text("material_type").notNull(),
  firstOpenedAt: timestamp("first_opened_at").defaultNow().notNull(),
  lastOpenedAt: timestamp("last_opened_at").defaultNow().notNull(),
  lastActivityAt: timestamp("last_activity_at").defaultNow().notNull(),
  viewedCount: integer("viewed_count").default(1).notNull(),
  activeLearningSeconds: integer("active_learning_seconds").default(0).notNull(),
  completedAt: timestamp("completed_at"),
  status: text("status").default("viewed").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
}, (t) => ({
  unq: unique().on(t.userId, t.itemId),
  userIdx: index("theory_item_progress_user_idx").on(t.userId),
  itemIdx: index("theory_item_progress_item_idx").on(t.itemId),
  lessonIdx: index("theory_item_progress_lesson_idx").on(t.lessonId),
  levelTypeIdx: index("theory_item_progress_level_type_idx").on(t.level, t.materialType),
  activityIdx: index("theory_item_progress_activity_idx").on(t.lastActivityAt),
}));

export const theoryLessonProgress = pgTable("theory_lesson_progress", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: uuid("user_id").references(() => users.id, { onDelete: "cascade" }).notNull(),
  lessonId: text("lesson_id").notNull(),
  level: text("level").notNull(),
  materialType: text("material_type").notNull(),
  unit: integer("unit").notNull(),
  status: text("status").default("belum_mulai").notNull(),
  itemsViewed: integer("items_viewed").default(0).notNull(),
  totalItems: integer("total_items").default(0).notNull(),
  progressPercent: integer("progress_percent").default(0).notNull(),
  lastItemId: text("last_item_id").references(() => theoryItems.id, { onDelete: "set null" }),
  lastMaterialType: text("last_material_type"),
  firstStartedAt: timestamp("first_started_at"),
  lastActivityAt: timestamp("last_activity_at"),
  completedAt: timestamp("completed_at"),
  masteredAt: timestamp("mastered_at"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
}, (t) => ({
  unq: unique().on(t.userId, t.lessonId),
  userIdx: index("theory_lesson_progress_user_idx").on(t.userId),
  lessonIdx: index("theory_lesson_progress_lesson_idx").on(t.lessonId),
  levelTypeIdx: index("theory_lesson_progress_level_type_idx").on(t.level, t.materialType),
  statusIdx: index("theory_lesson_progress_status_idx").on(t.status),
  activityIdx: index("theory_lesson_progress_activity_idx").on(t.lastActivityAt),
  completedIdx: index("theory_lesson_progress_completed_idx").on(t.completedAt),
}));

export const theoryQuizAttempts = pgTable("theory_quiz_attempts", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: uuid("user_id").references(() => users.id, { onDelete: "cascade" }).notNull(),
  lessonId: text("lesson_id").notNull(),
  level: text("level").notNull(),
  materialType: text("material_type").notNull(),
  unit: integer("unit").notNull(),
  status: text("status").default("started").notNull(),
  attemptNumber: integer("attempt_number").notNull(),
  startedAt: timestamp("started_at").defaultNow().notNull(),
  completedAt: timestamp("completed_at"),
  totalQuestions: integer("total_questions").default(0).notNull(),
  answeredQuestions: integer("answered_questions").default(0).notNull(),
  correctAnswers: integer("correct_answers").default(0).notNull(),
  wrongAnswers: integer("wrong_answers").default(0).notNull(),
  skippedAnswers: integer("skipped_answers").default(0).notNull(),
  score: integer("score").default(0).notNull(),
  durationSeconds: integer("duration_seconds").default(0).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
}, (t) => ({
  userIdx: index("theory_quiz_attempts_user_idx").on(t.userId),
  lessonIdx: index("theory_quiz_attempts_lesson_idx").on(t.lessonId),
  statusIdx: index("theory_quiz_attempts_status_idx").on(t.status),
  startedIdx: index("theory_quiz_attempts_started_idx").on(t.startedAt),
  userLessonStartedIdx: index("theory_quiz_attempts_user_lesson_started_idx").on(t.userId, t.lessonId, t.startedAt),
}));

export const theoryQuizAttemptQuestions = pgTable("theory_quiz_attempt_questions", {
  id: uuid("id").defaultRandom().primaryKey(),
  attemptId: uuid("attempt_id").references(() => theoryQuizAttempts.id, { onDelete: "cascade" }).notNull(),
  questionId: text("question_id").references(() => theoryItems.id, { onDelete: "restrict" }).notNull(),
  questionKind: text("question_kind").default("meaning").notNull(),
  questionText: text("question_text").notNull(),
  correctAnswer: text("correct_answer"),
  orderIndex: integer("order_index").default(0).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
}, (t) => ({
  unq: unique().on(t.attemptId, t.questionId),
  attemptIdx: index("theory_quiz_attempt_questions_attempt_idx").on(t.attemptId),
  questionIdx: index("theory_quiz_attempt_questions_question_idx").on(t.questionId),
}));

export const theoryQuizAnswers = pgTable("theory_quiz_answers", {
  id: uuid("id").defaultRandom().primaryKey(),
  attemptId: uuid("attempt_id").references(() => theoryQuizAttempts.id, { onDelete: "cascade" }).notNull(),
  questionId: text("question_id").references(() => theoryItems.id, { onDelete: "restrict" }).notNull(),
  questionKind: text("question_kind").default("meaning").notNull(),
  questionText: text("question_text").notNull(),
  selectedAnswer: text("selected_answer"),
  correctAnswer: text("correct_answer"),
  isCorrect: boolean("is_correct").notNull(),
  answeredAt: timestamp("answered_at").defaultNow().notNull(),
  durationSeconds: integer("duration_seconds").default(0).notNull(),
}, (t) => ({
  unq: unique().on(t.attemptId, t.questionId),
  attemptIdx: index("theory_quiz_answers_attempt_idx").on(t.attemptId),
  questionIdx: index("theory_quiz_answers_question_idx").on(t.questionId),
}));
