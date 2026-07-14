import { router, publicProcedure, adminProcedure, theoryActiveProcedure } from "../trpc";
import { theoryItems } from "@/db/schema/theory_items";
import { theoryOverrides } from "@/db/schema/theory_overrides";
import { theoryBookmarks } from "@/db/schema/theory_bookmarks";
import { theoryUnitProgress } from "@/db/schema/theory_unit_progress";
import { theoryItemProgress, theoryLessonProgress, theoryQuizAnswers, theoryQuizAttemptQuestions, theoryQuizAttempts } from "@/db/schema/theory_progress";
import { users } from "@/db/schema/users";
import { eq, and, inArray, asc, desc, ilike, sql, count } from "drizzle-orm";
import { z } from "zod";
import { TRPCError } from "@trpc/server";
import type { Context } from "@/lib/trpc/context";
import {
  makeTheoryLessonId,
  normalizeTheoryTypeLabel,
  resolveTheoryActivityStatus,
  resolveTheoryLessonStatus,
  resolveTheoryStudentProgressStatus,
  theoryStatusLabel,
  THEORY_COMPLETION_THRESHOLD,
  THEORY_MASTERY_THRESHOLD,
} from "@/lib/jlpt/theory-monitoring";
import { sanitizeCsvCell } from "@/lib/kaigofukushi/csv";
import { resolveTheoryDeleteAction } from "@/lib/jlpt/theory-lifecycle";

const levelSchema = z.enum(["n1", "n2", "n3", "n4", "n5"]);
const typeSchema = z.enum(["kanji", "javi", "grammar"]);
const completedViaSchema = z.enum(["unit_test", "manual"]);
const questionKindSchema = z.enum(["meaning", "reading"]);
const contentStatusSchema = z.enum(["draft", "published", "archived"]);

function toLevelNumber(level: string): number {
  return parseInt(level.slice(1)); // "n5" -> 5, "n1" -> 1
}

type AuthedCtx = Context & { user: { id: string } };

function getCtxUserId(ctx: AuthedCtx) {
  return ctx.user.id;
}

function mergeOverride(item: Record<string, unknown>, fields: Record<string, unknown> | null) {
  if (!fields) return item;
  return { ...item, ...fields };
}

function getItemCorrectAnswer(item: typeof theoryItems.$inferSelect, questionKind: "meaning" | "reading") {
  const data = (item.data ?? {}) as Record<string, unknown>;
  if (questionKind === "reading") {
    return [data.onyomi, data.kunyomi, item.reading].filter(Boolean).join(" / ") || "-";
  }
  return item.meaning || "-";
}

function getItemQuestionText(item: typeof theoryItems.$inferSelect, questionKind: "meaning" | "reading") {
  if (questionKind === "reading") return item.title;
  return item.title || item.reading || item.id;
}

function activeTheoryItemConditions() {
  return [eq(theoryItems.status, "published"), eq(theoryItems.isArchived, false)];
}

async function refreshTheoryLessonProgress(db: Context["db"], input: {
  userId: string;
  level: string;
  materialType: string;
  unit: number;
  lastItemId?: string | null;
}) {
  const lessonId = makeTheoryLessonId(input.level, input.materialType, input.unit);
  const levelNumber = toLevelNumber(input.level);
  const now = new Date();

  const [[totalRow], [viewedRow], [quizRow]] = await Promise.all([
    db
      .select({ total: count() })
      .from(theoryItems)
      .where(and(
        eq(theoryItems.levelNumber, levelNumber),
        eq(theoryItems.type, input.materialType),
        eq(theoryItems.unit, input.unit),
        ...activeTheoryItemConditions(),
      )),
    db
      .select({ viewed: count() })
      .from(theoryItemProgress)
      .where(and(eq(theoryItemProgress.userId, input.userId), eq(theoryItemProgress.lessonId, lessonId))),
    db
      .select({
        bestScore: sql<number>`coalesce(max(${theoryQuizAttempts.score}), 0)::integer`,
        completedAttempts: sql<number>`count(*) filter (where ${theoryQuizAttempts.status} = 'completed')::integer`,
      })
      .from(theoryQuizAttempts)
      .where(and(eq(theoryQuizAttempts.userId, input.userId), eq(theoryQuizAttempts.lessonId, lessonId))),
  ]);

  const totalItems = Number(totalRow?.total ?? 0);
  const itemsViewed = Number(viewedRow?.viewed ?? 0);
  const progressPercent = totalItems > 0 ? Math.min(100, Math.round((itemsViewed / totalItems) * 100)) : 0;
  const bestQuizScore = Number(quizRow?.bestScore ?? 0);
  const hasCompletedQuiz = Number(quizRow?.completedAttempts ?? 0) > 0;
  const status = resolveTheoryLessonStatus({ itemsViewed, totalItems, bestQuizScore, hasCompletedQuiz });
  const completedAt = progressPercent >= THEORY_COMPLETION_THRESHOLD ? now : null;
  const masteredAt = status === "dikuasai" ? now : null;

  await db
    .insert(theoryLessonProgress)
    .values({
      userId: input.userId,
      lessonId,
      level: input.level,
      materialType: input.materialType,
      unit: input.unit,
      status,
      itemsViewed,
      totalItems,
      progressPercent,
      lastItemId: input.lastItemId ?? null,
      lastMaterialType: input.materialType,
      firstStartedAt: now,
      lastActivityAt: now,
      completedAt,
      masteredAt,
    })
    .onConflictDoUpdate({
      target: [theoryLessonProgress.userId, theoryLessonProgress.lessonId],
      set: {
        status,
        itemsViewed,
        totalItems,
        progressPercent,
        lastItemId: input.lastItemId ?? undefined,
        lastMaterialType: input.materialType,
        lastActivityAt: now,
        completedAt: completedAt ? sql`coalesce(${theoryLessonProgress.completedAt}, ${completedAt})` : theoryLessonProgress.completedAt,
        masteredAt: masteredAt ? sql`coalesce(${theoryLessonProgress.masteredAt}, ${masteredAt})` : theoryLessonProgress.masteredAt,
        updatedAt: now,
      },
    });

  return { lessonId, status, progressPercent, itemsViewed, totalItems };
}

function rowsOf<T>(result: unknown): T[] {
  if (Array.isArray(result)) return result as T[];
  const rows = (result as { rows?: T[] } | null)?.rows;
  return Array.isArray(rows) ? rows : [];
}

function toDateLike(value: unknown): Date | string | null {
  return value instanceof Date || typeof value === "string" ? value : null;
}

export const theoryRouter = router({
  getItems: theoryActiveProcedure
    .input(z.object({ level: levelSchema, type: typeSchema }))
    .query(async ({ ctx, input }) => {
      const levelNumber = toLevelNumber(input.level);

      const items = await ctx.db
        .select()
        .from(theoryItems)
        .where(
          and(
            eq(theoryItems.levelNumber, levelNumber),
            eq(theoryItems.type, input.type),
            ...activeTheoryItemConditions()
          )
        )
        .orderBy(theoryItems.unit, theoryItems.position, theoryItems.itemId);

      if (items.length === 0) return [];

      const overrides = await ctx.db
        .select()
        .from(theoryOverrides)
        .where(inArray(theoryOverrides.itemId, items.map((i) => i.id)));

      const overrideMap = new Map(
        overrides.map((o) => [o.itemId, o.fields as Record<string, unknown>])
      );

      return items.map((item) =>
        mergeOverride(item as Record<string, unknown>, overrideMap.get(item.id) ?? null)
      );
    }),

  getItem: theoryActiveProcedure
    .input(z.object({ id: z.string() }))
    .query(async ({ ctx, input }) => {
      const [item] = await ctx.db
        .select()
        .from(theoryItems)
        .where(and(eq(theoryItems.id, input.id), ...activeTheoryItemConditions()))
        .limit(1);

      if (!item) throw new TRPCError({ code: "NOT_FOUND" });

      const [override] = await ctx.db
        .select()
        .from(theoryOverrides)
        .where(eq(theoryOverrides.itemId, input.id))
        .limit(1);

      return mergeOverride(
        item as Record<string, unknown>,
        (override?.fields as Record<string, unknown>) ?? null
      );
    }),

  toggleBookmark: theoryActiveProcedure
    .input(z.object({ itemId: z.string() }))
    .mutation(async ({ ctx, input }) => {
      const userId = getCtxUserId(ctx);

      const existing = await ctx.db
        .select()
        .from(theoryBookmarks)
        .where(and(eq(theoryBookmarks.userId, userId), eq(theoryBookmarks.itemId, input.itemId)))
        .limit(1);

      if (existing.length > 0) {
        await ctx.db
          .delete(theoryBookmarks)
          .where(and(eq(theoryBookmarks.userId, userId), eq(theoryBookmarks.itemId, input.itemId)));
        return { bookmarked: false };
      }

      await ctx.db.insert(theoryBookmarks).values({ userId, itemId: input.itemId });
      return { bookmarked: true };
    }),

  getBookmarks: theoryActiveProcedure
    .input(z.object({ level: levelSchema, type: typeSchema }))
    .query(async ({ ctx, input }) => {
      const userId = getCtxUserId(ctx);
      const levelNumber = toLevelNumber(input.level);

      return ctx.db
        .select({ item: theoryItems, bookmarkedAt: theoryBookmarks.createdAt })
        .from(theoryBookmarks)
        .innerJoin(theoryItems, eq(theoryBookmarks.itemId, theoryItems.id))
        .where(
          and(
            eq(theoryBookmarks.userId, userId),
            eq(theoryItems.levelNumber, levelNumber),
            eq(theoryItems.type, input.type),
            ...activeTheoryItemConditions()
          )
        );
    }),

  getBookmarkedIds: theoryActiveProcedure
    .input(z.object({ level: levelSchema, type: typeSchema }))
    .query(async ({ ctx, input }) => {
      const userId = getCtxUserId(ctx);
      const levelNumber = toLevelNumber(input.level);

      const rows = await ctx.db
        .select({ itemId: theoryBookmarks.itemId })
        .from(theoryBookmarks)
        .innerJoin(theoryItems, eq(theoryBookmarks.itemId, theoryItems.id))
        .where(
          and(
            eq(theoryBookmarks.userId, userId),
            eq(theoryItems.levelNumber, levelNumber),
            eq(theoryItems.type, input.type),
            ...activeTheoryItemConditions()
          )
        );

      return rows.map((r) => r.itemId);
    }),

  getProgress: theoryActiveProcedure
    .input(z.object({ level: levelSchema, type: typeSchema }))
    .query(async ({ ctx, input }) => {
      const userId = getCtxUserId(ctx);

      return ctx.db
        .select()
        .from(theoryUnitProgress)
        .where(
          and(
            eq(theoryUnitProgress.userId, userId),
            eq(theoryUnitProgress.level, input.level),
            eq(theoryUnitProgress.type, input.type)
          )
        );
    }),

  getResume: theoryActiveProcedure
    .input(z.object({ level: levelSchema, type: typeSchema }))
    .query(async ({ ctx, input }) => {
      const userId = getCtxUserId(ctx);
      const [resume] = await ctx.db
        .select()
        .from(theoryLessonProgress)
        .where(and(
          eq(theoryLessonProgress.userId, userId),
          eq(theoryLessonProgress.level, input.level),
          eq(theoryLessonProgress.materialType, input.type),
        ))
        .orderBy(desc(theoryLessonProgress.lastActivityAt))
        .limit(1);

      if (!resume?.lastItemId) return resume ?? null;

      const [activeLastItem] = await ctx.db
        .select({ id: theoryItems.id })
        .from(theoryItems)
        .where(and(eq(theoryItems.id, resume.lastItemId), ...activeTheoryItemConditions()))
        .limit(1);
      if (activeLastItem) return resume;

      const [fallbackItem] = await ctx.db
        .select({ id: theoryItems.id })
        .from(theoryItems)
        .where(and(
          eq(theoryItems.levelNumber, toLevelNumber(input.level)),
          eq(theoryItems.type, input.type),
          eq(theoryItems.unit, resume.unit),
          ...activeTheoryItemConditions(),
        ))
        .orderBy(asc(theoryItems.position), asc(theoryItems.itemId))
        .limit(1);

      return { ...resume, lastItemId: fallbackItem?.id ?? null };
    }),

  trackItemOpened: theoryActiveProcedure
    .input(z.object({ itemId: z.string(), level: levelSchema, type: typeSchema, unit: z.number().int().positive() }))
    .mutation(async ({ ctx, input }) => {
      const userId = getCtxUserId(ctx);
      const levelNumber = toLevelNumber(input.level);
      const [item] = await ctx.db
        .select()
        .from(theoryItems)
        .where(and(
          eq(theoryItems.id, input.itemId),
          eq(theoryItems.levelNumber, levelNumber),
          eq(theoryItems.type, input.type),
          eq(theoryItems.unit, input.unit),
          ...activeTheoryItemConditions(),
        ))
        .limit(1);

      if (!item) throw new TRPCError({ code: "BAD_REQUEST", message: "Item tidak valid untuk lesson ini." });

      const now = new Date();
      const lessonId = makeTheoryLessonId(input.level, input.type, input.unit);
      await ctx.db
        .insert(theoryItemProgress)
        .values({
          userId,
          itemId: input.itemId,
          lessonId,
          level: input.level,
          materialType: input.type,
          firstOpenedAt: now,
          lastOpenedAt: now,
          lastActivityAt: now,
          viewedCount: 1,
          status: "viewed",
        })
        .onConflictDoUpdate({
          target: [theoryItemProgress.userId, theoryItemProgress.itemId],
          set: {
            lastOpenedAt: now,
            lastActivityAt: now,
            viewedCount: sql`${theoryItemProgress.viewedCount} + 1`,
            updatedAt: now,
          },
        });

      return refreshTheoryLessonProgress(ctx.db, {
        userId,
        level: input.level,
        materialType: input.type,
        unit: input.unit,
        lastItemId: input.itemId,
      });
    }),

  addActiveLearningTime: theoryActiveProcedure
    .input(z.object({ itemId: z.string(), seconds: z.number().int().min(1).max(300) }))
    .mutation(async ({ ctx, input }) => {
      const userId = getCtxUserId(ctx);
      const now = new Date();
      await ctx.db
        .update(theoryItemProgress)
        .set({
          activeLearningSeconds: sql`${theoryItemProgress.activeLearningSeconds} + ${input.seconds}`,
          lastActivityAt: now,
          updatedAt: now,
        })
        .where(and(eq(theoryItemProgress.userId, userId), eq(theoryItemProgress.itemId, input.itemId)));
      return { success: true };
    }),

  startQuizAttempt: theoryActiveProcedure
    .input(z.object({
      level: levelSchema,
      type: typeSchema,
      unit: z.number().int().positive(),
      questions: z.array(z.object({ itemId: z.string(), questionKind: questionKindSchema })).min(1).max(20),
    }))
    .mutation(async ({ ctx, input }) => {
      const userId = getCtxUserId(ctx);
      const lessonId = makeTheoryLessonId(input.level, input.type, input.unit);
      const levelNumber = toLevelNumber(input.level);
      const uniqueIds = Array.from(new Set(input.questions.map((q) => q.itemId)));
      const validItems = await ctx.db
        .select()
        .from(theoryItems)
        .where(and(
          inArray(theoryItems.id, uniqueIds),
          eq(theoryItems.levelNumber, levelNumber),
          eq(theoryItems.type, input.type),
          eq(theoryItems.unit, input.unit),
          ...activeTheoryItemConditions(),
        ));
      if (validItems.length !== uniqueIds.length) {
        throw new TRPCError({ code: "BAD_REQUEST", message: "Daftar soal Tes Bab tidak valid." });
      }
      const validItemMap = new Map(validItems.map((item) => [item.id, item]));

      const [attemptNumberRow] = await ctx.db
        .select({ next: sql<number>`coalesce(max(${theoryQuizAttempts.attemptNumber}), 0) + 1` })
        .from(theoryQuizAttempts)
        .where(and(eq(theoryQuizAttempts.userId, userId), eq(theoryQuizAttempts.lessonId, lessonId)));

      const [attempt] = await ctx.db
        .insert(theoryQuizAttempts)
        .values({
          userId,
          lessonId,
          level: input.level,
          materialType: input.type,
          unit: input.unit,
          status: "started",
          attemptNumber: Number(attemptNumberRow?.next ?? 1),
          totalQuestions: input.questions.length,
        })
        .returning();

      await ctx.db.insert(theoryQuizAttemptQuestions).values(input.questions.map((question, index) => {
        const item = validItemMap.get(question.itemId) as typeof theoryItems.$inferSelect | undefined;
        if (!item) throw new TRPCError({ code: "BAD_REQUEST", message: "Daftar soal Tes Bab tidak valid." });
        return {
          attemptId: attempt.id,
          questionId: question.itemId,
          questionKind: question.questionKind,
          questionText: getItemQuestionText(item, question.questionKind),
          correctAnswer: getItemCorrectAnswer(item, question.questionKind),
          orderIndex: index,
        };
      }));

      return { attemptId: attempt.id, attemptNumber: attempt.attemptNumber };
    }),

  submitQuizAttempt: theoryActiveProcedure
    .input(z.object({
      attemptId: z.string().uuid(),
      durationSeconds: z.number().int().min(0).max(86_400).default(0),
      answers: z.array(z.object({
        itemId: z.string(),
        questionKind: questionKindSchema,
        selectedAnswer: z.string().nullable(),
        durationSeconds: z.number().int().min(0).max(3600).default(0),
      })).min(1).max(20),
    }))
    .mutation(async ({ ctx, input }) => {
      const userId = getCtxUserId(ctx);
      const [attempt] = await ctx.db
        .select()
        .from(theoryQuizAttempts)
        .where(and(eq(theoryQuizAttempts.id, input.attemptId), eq(theoryQuizAttempts.userId, userId)))
        .limit(1);
      if (!attempt) throw new TRPCError({ code: "NOT_FOUND", message: "Attempt tidak ditemukan." });
      if (attempt.status === "completed") {
        return {
          score: attempt.score,
          correctAnswers: attempt.correctAnswers,
          totalQuestions: attempt.totalQuestions,
          alreadyCompleted: true,
        };
      }

      const snapshotRows = await ctx.db
        .select()
        .from(theoryQuizAttemptQuestions)
        .where(eq(theoryQuizAttemptQuestions.attemptId, input.attemptId));
      const snapshotMap = new Map(snapshotRows.map((row) => [row.questionId, row]));
      const now = new Date();
      const answerRows = input.answers.map((answer) => {
        const snapshot = snapshotMap.get(answer.itemId);
        if (!snapshot || snapshot.questionKind !== answer.questionKind) {
          throw new TRPCError({ code: "BAD_REQUEST", message: "Jawaban memuat item yang tidak valid." });
        }
        const correctAnswer = snapshot.correctAnswer ?? "";
        const isCorrect = (answer.selectedAnswer ?? "") === correctAnswer;
        return {
          attemptId: input.attemptId,
          questionId: answer.itemId,
          questionKind: answer.questionKind,
          questionText: snapshot.questionText,
          selectedAnswer: answer.selectedAnswer,
          correctAnswer,
          isCorrect,
          answeredAt: now,
          durationSeconds: answer.durationSeconds,
        };
      });

      await ctx.db
        .insert(theoryQuizAnswers)
        .values(answerRows)
        .onConflictDoNothing({ target: [theoryQuizAnswers.attemptId, theoryQuizAnswers.questionId] });

      const answeredQuestions = answerRows.filter((answer) => answer.selectedAnswer).length;
      const correctAnswers = answerRows.filter((answer) => answer.isCorrect).length;
      const skippedAnswers = answerRows.length - answeredQuestions;
      const wrongAnswers = answerRows.length - correctAnswers - skippedAnswers;
      const score = answerRows.length > 0 ? Math.round((correctAnswers / answerRows.length) * 100) : 0;

      await ctx.db
        .update(theoryQuizAttempts)
        .set({
          status: "completed",
          completedAt: now,
          answeredQuestions,
          correctAnswers,
          wrongAnswers,
          skippedAnswers,
          score,
          durationSeconds: input.durationSeconds,
          updatedAt: now,
        })
        .where(and(eq(theoryQuizAttempts.id, input.attemptId), eq(theoryQuizAttempts.status, "started")));

      await refreshTheoryLessonProgress(ctx.db, {
        userId,
        level: attempt.level,
        materialType: attempt.materialType,
        unit: attempt.unit,
      });

      if (score >= THEORY_MASTERY_THRESHOLD) {
        await ctx.db
          .insert(theoryUnitProgress)
          .values({
            userId,
            level: attempt.level,
            type: attempt.materialType,
            unit: attempt.unit,
            completedVia: "unit_test",
          })
          .onConflictDoUpdate({
            target: [theoryUnitProgress.userId, theoryUnitProgress.level, theoryUnitProgress.type, theoryUnitProgress.unit],
            set: { completedVia: "unit_test", completedAt: now },
          });
      }

      return { score, correctAnswers, totalQuestions: answerRows.length, passed: score >= THEORY_MASTERY_THRESHOLD };
    }),

  markUnitComplete: theoryActiveProcedure
    .input(
      z.object({
        level: levelSchema,
        type: typeSchema,
        unit: z.number().int().positive(),
        completedVia: completedViaSchema,
      })
    )
    .mutation(async ({ ctx, input }) => {
      const userId = getCtxUserId(ctx);

      await ctx.db
        .insert(theoryUnitProgress)
        .values({
          userId,
          level: input.level,
          type: input.type,
          unit: input.unit,
          completedVia: input.completedVia,
        })
        .onConflictDoUpdate({
          target: [
            theoryUnitProgress.userId,
            theoryUnitProgress.level,
            theoryUnitProgress.type,
            theoryUnitProgress.unit,
          ],
          set: { completedVia: input.completedVia, completedAt: new Date() },
        });

      return { success: true };
    }),

  unmarkUnitComplete: theoryActiveProcedure
    .input(
      z.object({
        level: levelSchema,
        type: typeSchema,
        unit: z.number().int().positive(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const userId = getCtxUserId(ctx);

      await ctx.db
        .delete(theoryUnitProgress)
        .where(
          and(
            eq(theoryUnitProgress.userId, userId),
            eq(theoryUnitProgress.level, input.level),
            eq(theoryUnitProgress.type, input.type),
            eq(theoryUnitProgress.unit, input.unit)
          )
        );

      return { success: true };
    }),

  guestGetItems: publicProcedure
    .input(z.object({ level: levelSchema, type: typeSchema }))
    .query(async ({ ctx, input }) => {
      const levelNumber = toLevelNumber(input.level);

      const items = await ctx.db
        .select()
        .from(theoryItems)
        .where(
          and(
            eq(theoryItems.levelNumber, levelNumber),
            eq(theoryItems.type, input.type),
            ...activeTheoryItemConditions()
          )
        )
        .orderBy(theoryItems.unit, theoryItems.position, theoryItems.itemId)
        .limit(5);

      if (items.length === 0) return [];

      const overrides = await ctx.db
        .select()
        .from(theoryOverrides)
        .where(inArray(theoryOverrides.itemId, items.map((i) => i.id)));

      const overrideMap = new Map(
        overrides.map((o) => [o.itemId, o.fields as Record<string, unknown>])
      );

      return items.map((item) =>
        mergeOverride(item as Record<string, unknown>, overrideMap.get(item.id) ?? null)
      );
    }),
});

const dataSchema = z.record(z.string(), z.unknown());

function buildItemId(type: string, level: string, unit: number): string {
  return `custom-${type}-${level}-u${unit}-${Date.now()}`;
}

export const adminTheoryRouter = router({
  // ── List & Read ────────────────────────────────────────────────────────────

  listItems: adminProcedure
    .input(
      z.object({
        level: levelSchema,
        type: typeSchema,
        unit: z.number().int().positive().optional(),
        search: z.string().optional(),
      })
    )
    .query(async ({ ctx, input }) => {
      const levelNumber = toLevelNumber(input.level);

      const conditions = [
        eq(theoryItems.levelNumber, levelNumber),
        eq(theoryItems.type, input.type),
        ...(input.unit ? [eq(theoryItems.unit, input.unit)] : []),
        ...(input.search
          ? [
              ilike(
                sql`COALESCE(${theoryItems.title},'') || ' ' || COALESCE(${theoryItems.reading},'') || ' ' || COALESCE(${theoryItems.meaning},'')`,
                `%${input.search}%`
              ),
            ]
          : []),
      ];

      const items = await ctx.db
        .select()
        .from(theoryItems)
        .where(and(...conditions))
        .orderBy(asc(theoryItems.unit), asc(theoryItems.position), asc(theoryItems.itemId))
        .limit(200);

      return items;
    }),

  listUnits: adminProcedure
    .input(z.object({ level: levelSchema, type: typeSchema }))
    .query(async ({ ctx, input }) => {
      const levelNumber = toLevelNumber(input.level);
      const rows = await ctx.db
        .selectDistinct({ unit: theoryItems.unit })
        .from(theoryItems)
        .where(and(eq(theoryItems.levelNumber, levelNumber), eq(theoryItems.type, input.type)))
        .orderBy(asc(theoryItems.unit));
      return rows.map((r) => r.unit);
    }),

  getItem: adminProcedure
    .input(z.object({ id: z.string() }))
    .query(async ({ ctx, input }) => {
      const [item] = await ctx.db
        .select()
        .from(theoryItems)
        .where(eq(theoryItems.id, input.id))
        .limit(1);
      if (!item) throw new TRPCError({ code: "NOT_FOUND" });

      const [override] = await ctx.db
        .select()
        .from(theoryOverrides)
        .where(eq(theoryOverrides.itemId, input.id))
        .limit(1);

      return mergeOverride(
        item as Record<string, unknown>,
        (override?.fields as Record<string, unknown>) ?? null
      );
    }),

  getAffectedCount: adminProcedure
    .input(z.object({ id: z.string() }))
    .query(async ({ ctx, input }) => {
      const [[bk], [progress], [lessonResumes], [answers], [attemptQuestions]] = await Promise.all([
        ctx.db.select({ c: count() }).from(theoryBookmarks).where(eq(theoryBookmarks.itemId, input.id)),
        ctx.db.select({ c: count() }).from(theoryItemProgress).where(eq(theoryItemProgress.itemId, input.id)),
        ctx.db.select({ c: count() }).from(theoryLessonProgress).where(eq(theoryLessonProgress.lastItemId, input.id)),
        ctx.db.select({ c: count() }).from(theoryQuizAnswers).where(eq(theoryQuizAnswers.questionId, input.id)),
        ctx.db.select({ c: count() }).from(theoryQuizAttemptQuestions).where(eq(theoryQuizAttemptQuestions.questionId, input.id)),
      ]);

      return {
        bookmarks: Number(bk?.c ?? 0),
        progress: Number(progress?.c ?? 0),
        lessonResumes: Number(lessonResumes?.c ?? 0),
        quizAnswers: Number(answers?.c ?? 0),
        attemptQuestions: Number(attemptQuestions?.c ?? 0),
      };
    }),

  // ── Create ─────────────────────────────────────────────────────────────────

  createItem: adminProcedure
    .input(
      z.object({
        level: levelSchema,
        type: typeSchema,
        unit: z.number().int().positive(),
        title: z.string().min(1).max(500),
        reading: z.string().optional(),
        meaning: z.string().optional(),
        audioUrl: z.string().optional(),
        status: contentStatusSchema.optional(),
        data: dataSchema.optional(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const levelNumber = toLevelNumber(input.level);
      const id = buildItemId(input.type, input.level, input.unit);
      const typeLabels: Record<string, string> = {
        kanji: "Kanji",
        javi: "Kosakata",
        grammar: "Tata Bahasa",
      };

      await ctx.db.insert(theoryItems).values({
        id,
        source: "custom",
        sourceUrl: "",
        level: input.level,
        levelNumber,
        type: input.type,
        typeLabel: typeLabels[input.type] ?? input.type,
        unit: input.unit,
        position: 0,
        status: "published",
        isArchived: false,
        publishedAt: new Date(),
        title: input.title,
        reading: input.reading ?? null,
        meaning: input.meaning ?? null,
        audioUrl: input.audioUrl ?? null,
        data: input.data ?? {},
      });

      return { id };
    }),

  // ── Update ─────────────────────────────────────────────────────────────────

  updateItem: adminProcedure
    .input(
      z.object({
        id: z.string(),
        unit: z.number().int().positive().optional(),
        title: z.string().min(1).max(500).optional(),
        reading: z.string().optional(),
        meaning: z.string().optional(),
        audioUrl: z.string().optional(),
        status: contentStatusSchema.optional(),
        data: dataSchema.optional(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const { id, ...fields } = input;

      const [existing] = await ctx.db
        .select({ id: theoryItems.id })
        .from(theoryItems)
        .where(eq(theoryItems.id, id))
        .limit(1);
      if (!existing) throw new TRPCError({ code: "NOT_FOUND" });

      const updates: Partial<typeof theoryItems.$inferInsert> = {
        updatedAt: new Date(),
        contentVersion: sql`${theoryItems.contentVersion} + 1` as unknown as number,
      };
      if (fields.unit !== undefined) updates.unit = fields.unit;
      if (fields.title !== undefined) updates.title = fields.title;
      if ("reading" in fields) updates.reading = fields.reading ?? null;
      if ("meaning" in fields) updates.meaning = fields.meaning ?? null;
      if ("audioUrl" in fields) updates.audioUrl = fields.audioUrl ?? null;
      if (fields.status !== undefined) {
        updates.status = fields.status;
        updates.isArchived = fields.status === "archived";
        updates.archivedAt = fields.status === "archived" ? new Date() : null;
        updates.publishedAt = fields.status === "published" ? new Date() : undefined;
      }
      if (fields.data !== undefined) updates.data = fields.data;

      await ctx.db.update(theoryItems).set(updates).where(eq(theoryItems.id, id));

      return { success: true };
    }),

  // ── Delete ─────────────────────────────────────────────────────────────────

  deleteItem: adminProcedure
    .input(z.object({ id: z.string() }))
    .mutation(async ({ ctx, input }) => {
      const [existing] = await ctx.db
        .select({ id: theoryItems.id })
        .from(theoryItems)
        .where(eq(theoryItems.id, input.id))
        .limit(1);
      if (!existing) throw new TRPCError({ code: "NOT_FOUND" });

      const [[bk], [progress], [lessonResumes], [answers], [attemptQuestions]] = await Promise.all([
        ctx.db.select({ c: count() }).from(theoryBookmarks).where(eq(theoryBookmarks.itemId, input.id)),
        ctx.db.select({ c: count() }).from(theoryItemProgress).where(eq(theoryItemProgress.itemId, input.id)),
        ctx.db.select({ c: count() }).from(theoryLessonProgress).where(eq(theoryLessonProgress.lastItemId, input.id)),
        ctx.db.select({ c: count() }).from(theoryQuizAnswers).where(eq(theoryQuizAnswers.questionId, input.id)),
        ctx.db.select({ c: count() }).from(theoryQuizAttemptQuestions).where(eq(theoryQuizAttemptQuestions.questionId, input.id)),
      ]);
      const usageCount =
        Number(bk?.c ?? 0) +
        Number(progress?.c ?? 0) +
        Number(lessonResumes?.c ?? 0) +
        Number(answers?.c ?? 0) +
        Number(attemptQuestions?.c ?? 0);
      const action = resolveTheoryDeleteAction({ usageCount });

      if (action === "archive") {
        const adminId = getCtxUserId(ctx);
        await ctx.db
          .update(theoryItems)
          .set({
            status: "archived",
            isArchived: true,
            archivedAt: new Date(),
            archivedBy: adminId,
            updatedAt: new Date(),
          })
          .where(eq(theoryItems.id, input.id));
        return { success: true, action, usageCount };
      }

      await ctx.db.delete(theoryItems).where(eq(theoryItems.id, input.id));
      return { success: true, action, usageCount };
    }),

  // ── Overrides (existing, kept for quick patches) ───────────────────────────

  overrideItem: adminProcedure
    .input(
      z.object({
        itemId: z.string(),
        fields: z.record(z.string(), z.unknown()),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const updatedBy = getCtxUserId(ctx);

      await ctx.db
        .insert(theoryOverrides)
        .values({ itemId: input.itemId, updatedBy, fields: input.fields })
        .onConflictDoUpdate({
          target: [theoryOverrides.itemId],
          set: { fields: input.fields, updatedBy, updatedAt: new Date() },
        });

      return { success: true };
    }),

  clearOverride: adminProcedure
    .input(z.object({ itemId: z.string() }))
    .mutation(async ({ ctx, input }) => {
      await ctx.db
        .delete(theoryOverrides)
        .where(eq(theoryOverrides.itemId, input.itemId));

      return { success: true };
    }),

  getOverride: adminProcedure
    .input(z.object({ itemId: z.string() }))
    .query(async ({ ctx, input }) => {
      const [override] = await ctx.db
        .select()
        .from(theoryOverrides)
        .where(eq(theoryOverrides.itemId, input.itemId))
        .limit(1);

      return override ?? null;
    }),

  monitoringOptions: adminProcedure.query(async ({ ctx }) => {
    const levels = await ctx.db
      .selectDistinct({ level: theoryItems.level })
      .from(theoryItems)
      .where(and(...activeTheoryItemConditions()))
      .orderBy(asc(theoryItems.level));
    const lessons = await ctx.db
      .selectDistinct({ level: theoryItems.level, type: theoryItems.type, unit: theoryItems.unit })
      .from(theoryItems)
      .where(and(...activeTheoryItemConditions()))
      .orderBy(asc(theoryItems.level), asc(theoryItems.type), asc(theoryItems.unit));
    return {
      levels: levels.map((row) => row.level),
      types: ["kanji", "javi", "grammar"].map((id) => ({ id, label: normalizeTheoryTypeLabel(id) })),
      lessons: lessons.map((row) => ({
        ...row,
        lessonId: makeTheoryLessonId(row.level, row.type, row.unit),
        label: `${row.level.toUpperCase()} ${normalizeTheoryTypeLabel(row.type)} Pelajaran ${row.unit}`,
      })),
    };
  }),

  monitoringDashboard: adminProcedure.query(async ({ ctx }) => {
    const sevenDaysAgoIso = new Date(Date.now() - 7 * 86_400_000).toISOString();
    const thirtyDaysAgoIso = new Date(Date.now() - 30 * 86_400_000).toISOString();

    const [summaryResult, activityResult, levelResult, typeResult, difficultResult, dropoffResult] = await Promise.all([
      ctx.db.execute(sql`
        with totals as (
          select count(distinct "level" || ':' || "type" || ':' || "unit")::integer as total_lessons
          from "theory_items"
          where "status" = 'published' and "is_archived" = false
        ),
        student_activity as (
          select
            u.id,
            count(distinct lp.lesson_id)::integer as started_lessons,
            count(distinct lp.lesson_id) filter (where lp.status in ('selesai_materi','perlu_mengulang','dikuasai'))::integer as completed_lessons,
            count(distinct lp.lesson_id) filter (where lp.status = 'dikuasai')::integer as mastered_lessons,
            coalesce(avg(lp.progress_percent), 0)::integer as avg_progress,
            max(lp.last_activity_at) as last_activity_at,
            coalesce(avg(qa.score) filter (where qa.status = 'completed'), 0)::integer as avg_score
          from users u
          left join theory_lesson_progress lp on lp.user_id = u.id
          left join theory_quiz_attempts qa on qa.user_id = u.id
          where u.role = 'user'
          group by u.id
        )
        select
          count(*)::integer as total_students,
          count(*) filter (where started_lessons > 0)::integer as started_students,
          count(*) filter (where started_lessons = 0)::integer as not_started_students,
          count(*) filter (where last_activity_at >= ${sevenDaysAgoIso}::timestamp)::integer as active_7d_students,
          count(*) filter (where started_lessons > 0 and last_activity_at < ${sevenDaysAgoIso}::timestamp)::integer as inactive_students,
          coalesce(sum(completed_lessons), 0)::integer as total_lessons_completed,
          coalesce(avg(avg_progress), 0)::integer as avg_progress,
          coalesce(avg(avg_score), 0)::integer as avg_quiz_score,
          coalesce(round(100.0 * sum(mastered_lessons) / nullif(sum(started_lessons), 0)), 0)::integer as mastery_rate,
          max((select total_lessons from totals))::integer as total_lessons
        from student_activity
      `),
      ctx.db.execute(sql`
        select to_char(date_trunc('day', last_activity_at), 'YYYY-MM-DD') as day,
               count(distinct user_id)::integer as students,
               count(*)::integer as events
        from theory_item_progress
        where last_activity_at >= ${thirtyDaysAgoIso}::timestamp
        group by date_trunc('day', last_activity_at)
        order by date_trunc('day', last_activity_at)
      `),
      ctx.db.execute(sql`
        select level,
               coalesce(round(avg(progress_percent)), 0)::integer as progress,
               count(*)::integer as lessons
        from theory_lesson_progress
        group by level
        order by progress asc
      `),
      ctx.db.execute(sql`
        select material_type,
               coalesce(round(avg(progress_percent)), 0)::integer as progress,
               count(*)::integer as lessons
        from theory_lesson_progress
        group by material_type
        order by progress asc
      `),
      ctx.db.execute(sql`
        select ti.id, ti.title, ti.level, ti.type, ti.unit,
               count(tqa.id) filter (where tqa.is_correct = false)::integer as wrong_count,
               count(tqa.id)::integer as total_answers,
               coalesce(round(100.0 * count(tqa.id) filter (where tqa.is_correct = true) / nullif(count(tqa.id), 0)), 0)::integer as correct_rate
        from theory_quiz_answers tqa
        inner join theory_items ti on ti.id = tqa.question_id
        group by ti.id
        having count(tqa.id) > 0
        order by wrong_count desc, correct_rate asc
        limit 10
      `),
      ctx.db.execute(sql`
        select lesson_id, level, material_type, unit,
               count(*)::integer as started_students,
               count(*) filter (where status in ('selesai_materi','perlu_mengulang','dikuasai'))::integer as completed_students,
               coalesce(round(avg(progress_percent)), 0)::integer as avg_progress
        from theory_lesson_progress
        group by lesson_id, level, material_type, unit
        order by avg_progress asc, started_students desc
        limit 10
      `),
    ]);

    const summary = rowsOf<Record<string, unknown>>(summaryResult)[0] ?? {};
    return {
      summary,
      activity: rowsOf(activityResult),
      progressByLevel: rowsOf(levelResult),
      progressByType: rowsOf<Record<string, unknown>>(typeResult).map((row) => ({ ...row, label: normalizeTheoryTypeLabel(String(row.material_type ?? "")) })),
      difficultItems: rowsOf(difficultResult),
      lowProgressLessons: rowsOf<Record<string, unknown>>(dropoffResult).map((row) => ({ ...row, typeLabel: normalizeTheoryTypeLabel(String(row.material_type ?? "")) })),
    };
  }),

  monitoringStudents: adminProcedure
    .input(z.object({
      page: z.number().int().min(1).default(1),
      limit: z.number().int().min(1).max(100).default(20),
      search: z.string().optional(),
      level: levelSchema.optional(),
      type: typeSchema.optional(),
      lessonId: z.string().optional(),
      activity: z.enum(["all", "not_started", "active_7d", "inactive_7d", "below_target", "needs_attention"]).default("all"),
      sortBy: z.enum(["name", "lastActivityAt", "overallProgress", "avgQuizScore", "lessonsCompleted"]).default("lastActivityAt"),
      sortDir: z.enum(["asc", "desc"]).default("desc"),
    }))
    .query(async ({ ctx, input }) => {
      const offset = (input.page - 1) * input.limit;
      const sevenDaysAgoIso = new Date(Date.now() - 7 * 86_400_000).toISOString();
      const filters = [];
      if (input.level) filters.push(sql`and lp.level = ${input.level}`);
      if (input.type) filters.push(sql`and lp.material_type = ${input.type}`);
      if (input.lessonId) filters.push(sql`and lp.lesson_id = ${input.lessonId}`);
      const progressFilter = filters.length > 0 ? sql.join(filters, sql` `) : sql``;
      const searchFilter = input.search ? sql`and (u.name ilike ${`%${input.search}%`} or u.email ilike ${`%${input.search}%`})` : sql``;

      const having =
        input.activity === "not_started" ? sql`where started_lessons = 0` :
        input.activity === "active_7d" ? sql`where last_activity_at >= ${sevenDaysAgoIso}::timestamp` :
        input.activity === "inactive_7d" ? sql`where started_lessons > 0 and last_activity_at < ${sevenDaysAgoIso}::timestamp` :
        input.activity === "below_target" ? sql`where overall_progress < 60 or avg_quiz_score < 75` :
        input.activity === "needs_attention" ? sql`where failed_attempts >= 3 or overall_progress < 30 or (started_lessons > 0 and last_activity_at < ${sevenDaysAgoIso}::timestamp)` :
        sql``;

      const orderBy = {
        name: sql`name`,
        lastActivityAt: sql`last_activity_at`,
        overallProgress: sql`overall_progress`,
        avgQuizScore: sql`avg_quiz_score`,
        lessonsCompleted: sql`lessons_completed`,
      }[input.sortBy];
      const orderDir = input.sortDir === "asc" ? sql`asc` : sql`desc`;

      const baseSql = sql`
        with student_rows as (
          select
            u.id,
            u.name,
            u.email,
            coalesce((array_agg(lp.level order by lp.last_activity_at desc) filter (where lp.level is not null))[1], '') as active_level,
            count(distinct lp.lesson_id) filter (where lp.items_viewed > 0)::integer as lessons_started,
            count(distinct lp.lesson_id) filter (where lp.status in ('selesai_materi','perlu_mengulang','dikuasai'))::integer as lessons_completed,
            coalesce(sum(lp.items_viewed), 0)::integer as items_viewed,
            coalesce(round(avg(lp.progress_percent)), 0)::integer as overall_progress,
            coalesce(round(avg(lp.progress_percent) filter (where lp.material_type = 'kanji')), 0)::integer as kanji_progress,
            coalesce(round(avg(lp.progress_percent) filter (where lp.material_type = 'javi')), 0)::integer as javi_progress,
            coalesce(round(avg(lp.progress_percent) filter (where lp.material_type = 'grammar')), 0)::integer as grammar_progress,
            coalesce(round(avg(qa.score) filter (where qa.status = 'completed')), 0)::integer as avg_quiz_score,
            count(qa.id) filter (where qa.status = 'completed')::integer as total_attempts,
            max(qa.completed_at) as last_attempt_at,
            max(lp.last_activity_at) as last_activity_at,
            count(qa.id) filter (where qa.status = 'completed' and qa.score < ${THEORY_MASTERY_THRESHOLD})::integer as failed_attempts,
            count(distinct lp.lesson_id) filter (where lp.status = 'dikuasai')::integer as mastered_lessons
          from users u
          left join theory_lesson_progress lp on lp.user_id = u.id ${progressFilter}
          left join theory_quiz_attempts qa on qa.user_id = u.id and qa.lesson_id = lp.lesson_id
          where u.role = 'user' ${searchFilter}
          group by u.id
        )
        select * from student_rows ${having}
      `;

      const [itemsResult, totalResult] = await Promise.all([
        ctx.db.execute(sql`${baseSql} order by ${orderBy} ${orderDir} nulls last limit ${input.limit} offset ${offset}`),
        ctx.db.execute(sql`select count(*)::integer as total from (${baseSql}) counted`),
      ]);

      const items = rowsOf<Record<string, unknown>>(itemsResult).map((row) => {
        const activityStatus = resolveTheoryActivityStatus({
          startedLessons: Number(row.lessons_started ?? 0),
          completedLessons: Number(row.lessons_completed ?? 0),
          totalLessons: Number(row.lessons_started ?? 0),
          lastActivityAt: toDateLike(row.last_activity_at),
        });
        const progressStatus = resolveTheoryStudentProgressStatus({
          overallProgress: Number(row.overall_progress ?? 0),
          masteryRate: Number(row.lessons_started ?? 0) > 0 ? Math.round((Number(row.mastered_lessons ?? 0) / Number(row.lessons_started)) * 100) : 0,
          averageQuizScore: Number(row.avg_quiz_score ?? 0),
          failedAttempts: Number(row.failed_attempts ?? 0),
          lastActivityAt: toDateLike(row.last_activity_at),
        });
        return { ...row, activityStatus, progressStatus };
      });
      const total = Number(rowsOf<Record<string, unknown>>(totalResult)[0]?.total ?? 0);
      return { items, total, page: input.page, limit: input.limit, totalPages: Math.ceil(total / input.limit) };
    }),

  monitoringStudentDetail: adminProcedure.input(z.object({ userId: z.string().uuid() })).query(async ({ ctx, input }) => {
    const [student] = await ctx.db.select({ id: users.id, name: users.name, email: users.email, createdAt: users.createdAt }).from(users).where(eq(users.id, input.userId)).limit(1);
    if (!student) throw new TRPCError({ code: "NOT_FOUND", message: "Siswa tidak ditemukan" });

    const [summaryResult, levelResult, lessonResult, weakResult, attempts] = await Promise.all([
      ctx.db.execute(sql`
        select
          count(distinct level)::integer as levels_started,
          count(distinct lesson_id)::integer as lessons_started,
          count(distinct lesson_id) filter (where status in ('selesai_materi','perlu_mengulang','dikuasai'))::integer as lessons_completed,
          coalesce(sum(items_viewed), 0)::integer as items_viewed,
          coalesce(round(avg(progress_percent)), 0)::integer as avg_progress,
          max(last_activity_at) as last_activity_at,
          count(distinct lesson_id) filter (where status = 'dikuasai')::integer as mastered_lessons
        from theory_lesson_progress
        where user_id = ${input.userId}
      `),
      ctx.db.execute(sql`
        select level, material_type,
               count(*)::integer as lessons_started,
               count(*) filter (where status in ('selesai_materi','perlu_mengulang','dikuasai'))::integer as lessons_completed,
               coalesce(round(avg(progress_percent)), 0)::integer as progress,
               coalesce((select round(avg(score))::integer from theory_quiz_attempts qa where qa.user_id = ${input.userId} and qa.level = theory_lesson_progress.level and qa.material_type = theory_lesson_progress.material_type and qa.status = 'completed'), 0)::integer as avg_score
        from theory_lesson_progress
        where user_id = ${input.userId}
        group by level, material_type
        order by level desc, material_type
      `),
      ctx.db.execute(sql`
        select lp.lesson_id, lp.level, lp.material_type, lp.unit, lp.items_viewed, lp.total_items, lp.progress_percent, lp.status, lp.last_activity_at,
               coalesce(max(qa.score), 0)::integer as best_score,
               count(qa.id) filter (where qa.status = 'completed')::integer as attempt_count
        from theory_lesson_progress lp
        left join theory_quiz_attempts qa on qa.user_id = lp.user_id and qa.lesson_id = lp.lesson_id
        where lp.user_id = ${input.userId}
        group by lp.id
        order by lp.last_activity_at desc
      `),
      ctx.db.execute(sql`
        select ti.id, ti.title, ti.level, ti.type, ti.unit,
               count(tqa.id) filter (where tqa.is_correct = false)::integer as wrong_count,
               count(tqa.id)::integer as attempts,
               coalesce(round(100.0 * count(tqa.id) filter (where tqa.is_correct = true) / nullif(count(tqa.id), 0)), 0)::integer as correct_rate,
               max(tqa.answered_at) as last_wrong_at
        from theory_quiz_answers tqa
        inner join theory_quiz_attempts qa on qa.id = tqa.attempt_id
        inner join theory_items ti on ti.id = tqa.question_id
        where qa.user_id = ${input.userId}
        group by ti.id
        having count(tqa.id) filter (where tqa.is_correct = false) > 0
        order by wrong_count desc, correct_rate asc
        limit 20
      `),
      ctx.db.select().from(theoryQuizAttempts).where(eq(theoryQuizAttempts.userId, input.userId)).orderBy(desc(theoryQuizAttempts.startedAt)).limit(30),
    ]);

    const summary = rowsOf<Record<string, unknown>>(summaryResult)[0] ?? {};
    return {
      student,
      summary,
      levelProgress: rowsOf<Record<string, unknown>>(levelResult).map((row) => ({ ...row, typeLabel: normalizeTheoryTypeLabel(String(row.material_type ?? "")) })),
      lessonProgress: rowsOf<Record<string, unknown>>(lessonResult).map((row) => ({ ...row, statusLabel: theoryStatusLabel(String(row.status ?? "")), typeLabel: normalizeTheoryTypeLabel(String(row.material_type ?? "")) })),
      weakItems: rowsOf(weakResult),
      attempts: attempts.map((attempt) => ({ ...attempt, typeLabel: normalizeTheoryTypeLabel(attempt.materialType) })),
    };
  }),

  lessonAnalytics: adminProcedure.query(async ({ ctx }) => {
    const rows = await ctx.db.execute(sql`
      select lp.lesson_id, lp.level, lp.material_type, lp.unit,
             count(distinct u.id)::integer as total_students,
             count(distinct lp.user_id)::integer as started_students,
             count(distinct lp.user_id) filter (where lp.status in ('selesai_materi','perlu_mengulang','dikuasai'))::integer as completed_students,
             count(distinct lp.user_id) filter (where lp.status = 'dikuasai')::integer as mastered_students,
             coalesce(round(avg(lp.progress_percent)), 0)::integer as avg_progress,
             coalesce(round(avg(qa.score) filter (where qa.status = 'completed')), 0)::integer as avg_score,
             coalesce(round(100.0 * count(qa.id) filter (where qa.status = 'completed' and qa.score >= ${THEORY_MASTERY_THRESHOLD}) / nullif(count(qa.id) filter (where qa.status = 'completed'), 0)), 0)::integer as passing_rate,
             coalesce(round(avg(qa.duration_seconds) filter (where qa.status = 'completed')), 0)::integer as avg_duration
      from users u
      left join theory_lesson_progress lp on lp.user_id = u.id
      left join theory_quiz_attempts qa on qa.user_id = u.id and qa.lesson_id = lp.lesson_id
      where u.role = 'user' and lp.lesson_id is not null
      group by lp.lesson_id, lp.level, lp.material_type, lp.unit
      order by avg_progress asc, started_students desc
    `);
    return rowsOf<Record<string, unknown>>(rows).map((row) => ({ ...row, typeLabel: normalizeTheoryTypeLabel(String(row.material_type ?? "")) }));
  }),

  difficultMaterialAnalytics: adminProcedure.query(async ({ ctx }) => {
    const rows = await ctx.db.execute(sql`
      select ti.id, ti.title, ti.level, ti.type, ti.unit,
             coalesce(max(tip.viewed_count), 0)::integer as max_viewed_count,
             count(distinct tip.user_id)::integer as students_viewed,
             count(tqa.id)::integer as quiz_answers,
             count(tqa.id) filter (where tqa.is_correct = false)::integer as wrong_count,
             coalesce(round(100.0 * count(tqa.id) filter (where tqa.is_correct = true) / nullif(count(tqa.id), 0)), 0)::integer as correct_rate
      from theory_items ti
      left join theory_item_progress tip on tip.item_id = ti.id
      left join theory_quiz_answers tqa on tqa.question_id = ti.id
      group by ti.id
      having count(distinct tip.user_id) > 0 or count(tqa.id) > 0
      order by wrong_count desc, correct_rate asc, students_viewed desc
      limit 100
    `);
    return rowsOf<Record<string, unknown>>(rows).map((row) => ({ ...row, typeLabel: normalizeTheoryTypeLabel(String(row.type ?? "")) }));
  }),

  exportMonitoringStudentsCsv: adminProcedure
    .input(z.object({
      search: z.string().optional(),
      level: levelSchema.optional(),
      type: typeSchema.optional(),
      lessonId: z.string().optional(),
      activity: z.enum(["all", "not_started", "active_7d", "inactive_7d", "below_target", "needs_attention"]).default("all"),
      limit: z.number().int().min(1).max(5000).default(5000),
    }))
    .mutation(async ({ ctx, input }) => {
      const sevenDaysAgoIso = new Date(Date.now() - 7 * 86_400_000).toISOString();
      const filters = [];
      if (input.level) filters.push(sql`and lp.level = ${input.level}`);
      if (input.type) filters.push(sql`and lp.material_type = ${input.type}`);
      if (input.lessonId) filters.push(sql`and lp.lesson_id = ${input.lessonId}`);
      const progressFilter = filters.length > 0 ? sql.join(filters, sql` `) : sql``;
      const searchFilter = input.search ? sql`and (u.name ilike ${`%${input.search}%`} or u.email ilike ${`%${input.search}%`})` : sql``;
      const whereFilter =
        input.activity === "not_started" ? sql`where started_lessons = 0` :
        input.activity === "active_7d" ? sql`where last_activity_at >= ${sevenDaysAgoIso}::timestamp` :
        input.activity === "inactive_7d" ? sql`where started_lessons > 0 and last_activity_at < ${sevenDaysAgoIso}::timestamp` :
        input.activity === "below_target" ? sql`where overall_progress < 60 or avg_quiz_score < 75` :
        input.activity === "needs_attention" ? sql`where failed_attempts >= 3 or overall_progress < 30 or (started_lessons > 0 and last_activity_at < ${sevenDaysAgoIso}::timestamp)` :
        sql``;

      const rows = rowsOf<Record<string, unknown>>(await ctx.db.execute(sql`
        with student_rows as (
          select
            u.id,
            u.name,
            u.email,
            coalesce((array_agg(lp.level order by lp.last_activity_at desc) filter (where lp.level is not null))[1], '') as active_level,
            count(distinct lp.lesson_id) filter (where lp.items_viewed > 0)::integer as lessons_started,
            count(distinct lp.lesson_id) filter (where lp.status in ('selesai_materi','perlu_mengulang','dikuasai'))::integer as lessons_completed,
            coalesce(round(avg(lp.progress_percent) filter (where lp.material_type = 'kanji')), 0)::integer as kanji_progress,
            coalesce(round(avg(lp.progress_percent) filter (where lp.material_type = 'javi')), 0)::integer as javi_progress,
            coalesce(round(avg(lp.progress_percent) filter (where lp.material_type = 'grammar')), 0)::integer as grammar_progress,
            coalesce(round(avg(qa.score) filter (where qa.status = 'completed')), 0)::integer as avg_quiz_score,
            max(lp.last_activity_at) as last_activity_at,
            count(qa.id) filter (where qa.status = 'completed' and qa.score < ${THEORY_MASTERY_THRESHOLD})::integer as failed_attempts,
            coalesce(round(avg(lp.progress_percent)), 0)::integer as overall_progress
          from users u
          left join theory_lesson_progress lp on lp.user_id = u.id ${progressFilter}
          left join theory_quiz_attempts qa on qa.user_id = u.id and qa.lesson_id = lp.lesson_id
          where u.role = 'user' ${searchFilter}
          group by u.id
        )
        select * from student_rows ${whereFilter}
        order by last_activity_at desc nulls last
        limit ${input.limit}
      `));
      const header = [
        "nama",
        "email",
        "level_aktif",
        "lesson_dimulai",
        "lesson_selesai",
        "progress_kanji",
        "progress_kosakata",
        "progress_tata_bahasa",
        "nilai_tes_bab_rata_rata",
        "last_activity",
        "status_aktivitas",
        "status_progres",
      ];
      const lines = rows.map((item) => {
        const activityStatus = resolveTheoryActivityStatus({
          startedLessons: Number(item.lessons_started ?? 0),
          completedLessons: Number(item.lessons_completed ?? 0),
          totalLessons: Number(item.lessons_started ?? 0),
          lastActivityAt: toDateLike(item.last_activity_at),
        });
        const progressStatus = resolveTheoryStudentProgressStatus({
          overallProgress: Number(item.overall_progress ?? 0),
          masteryRate: 0,
          averageQuizScore: Number(item.avg_quiz_score ?? 0),
          failedAttempts: Number(item.failed_attempts ?? 0),
          lastActivityAt: toDateLike(item.last_activity_at),
        });
        return [
          item.name,
          item.email,
          item.active_level,
          item.lessons_started,
          item.lessons_completed,
          `${item.kanji_progress ?? 0}%`,
          `${item.javi_progress ?? 0}%`,
          `${item.grammar_progress ?? 0}%`,
          `${item.avg_quiz_score ?? 0}%`,
          toDateLike(item.last_activity_at) ? new Date(toDateLike(item.last_activity_at) as Date | string).toISOString() : "",
          activityStatus,
          progressStatus,
        ].map(sanitizeCsvCell).join(",");
      });

      return {
        filename: `jlpt-teori-monitoring-siswa-${new Date().toISOString().slice(0, 10)}.csv`,
        content: `\uFEFF${[header.join(","), ...lines].join("\n")}`,
      };
    }),
});
