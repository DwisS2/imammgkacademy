import { router, adminProcedure } from "../trpc";
import { mogiExams } from "@/db/schema/mogi_exams";
import { mogiSections } from "@/db/schema/mogi_sections";
import { mogiQuestions, type MogiOption, type MogiExplanation } from "@/db/schema/mogi_questions";
import { mogiSessions } from "@/db/schema/mogi_sessions";
import { eq, and, ne, asc, count, sql } from "drizzle-orm";
import { z } from "zod";
import { TRPCError } from "@trpc/server";

const MogiOptionSchema = z.object({
  no: z.number(),
  text_ja: z.string(),
  verdict: z.string(),
  explanation_ja: z.string(),
  explanation_id: z.string(),
});

const MogiExplanationSchema = z.object({
  inti_soal: z.string().default(""),
  keyword_kokushi: z.array(z.string()).default([]),
  jebakan_soal: z.string().default(""),
  cara_cepat: z.string().default(""),
  penjelasan_ja: z.string().default(""),
  penjelasan_id: z.string().default(""),
  materi_inti: z.string().default(""),
  hafalan_10detik: z.string().default(""),
});

export const adminMogiRouter = router({

  // ── List all exams ────────────────────────────────────────────────────────
  listExams: adminProcedure.query(async ({ ctx }) => {
    const exams = await ctx.db.select().from(mogiExams).orderBy(asc(mogiExams.createdAt));

    // Get question counts per exam
    const counts = await ctx.db
      .select({ examId: mogiQuestions.examId, count: count() })
      .from(mogiQuestions)
      .groupBy(mogiQuestions.examId);

    const sessionCounts = await ctx.db
      .select({ examId: mogiSessions.examId, count: count() })
      .from(mogiSessions)
      .groupBy(mogiSessions.examId);

    return exams.map((exam) => ({
      ...exam,
      questionCount: counts.find((c) => c.examId === exam.id)?.count ?? 0,
      sessionCount: sessionCounts.find((c) => c.examId === exam.id)?.count ?? 0,
    }));
  }),

  // ── Create exam ───────────────────────────────────────────────────────────
  createExam: adminProcedure
    .input(z.object({
      id: z.string().min(1),
      round: z.string().min(1),
      title: z.string().min(1),
      source: z.string().min(1),
      totalQuestions: z.number().min(1),
      passingScore: z.number().min(1),
      isActive: z.boolean().default(false),
    }))
    .mutation(async ({ ctx, input }) => {
      const existing = await ctx.db.select({ id: mogiExams.id }).from(mogiExams).where(eq(mogiExams.id, input.id)).limit(1);
      if (existing[0]) throw new TRPCError({ code: "CONFLICT", message: `Exam ID "${input.id}" sudah ada` });

      const [exam] = await ctx.db.insert(mogiExams).values(input).returning();
      return exam;
    }),

  // ── Update exam ───────────────────────────────────────────────────────────
  updateExam: adminProcedure
    .input(z.object({
      id: z.string(),
      round: z.string().optional(),
      title: z.string().optional(),
      source: z.string().optional(),
      totalQuestions: z.number().optional(),
      passingScore: z.number().optional(),
      isActive: z.boolean().optional(),
    }))
    .mutation(async ({ ctx, input }) => {
      const { id, ...fields } = input;
      if (fields.isActive === true) {
        // Exclusive active: only one exam can be active at a time
        await ctx.db.transaction(async (tx) => {
          await tx.update(mogiExams).set({ isActive: false, updatedAt: new Date() }).where(ne(mogiExams.id, id));
          await tx.update(mogiExams).set({ ...fields, updatedAt: new Date() }).where(eq(mogiExams.id, id));
        });
      } else {
        await ctx.db.update(mogiExams).set({ ...fields, updatedAt: new Date() }).where(eq(mogiExams.id, id));
      }
      return { ok: true };
    }),

  // ── List questions (paginated, server-side search) ────────────────────────
  listQuestions: adminProcedure
    .input(z.object({
      examId: z.string(),
      page: z.number().min(1).default(1),
      pageSize: z.number().min(1).max(50).default(20),
      sectionId: z.string().optional(),
      search: z.string().optional(),
    }))
    .query(async ({ ctx, input }) => {
      const { examId, page, pageSize, sectionId, search } = input;
      const offset = (page - 1) * pageSize;

      const examFilter = sectionId
        ? and(eq(mogiQuestions.examId, examId), eq(mogiQuestions.sectionId, sectionId))
        : eq(mogiQuestions.examId, examId);

      const term = search?.trim();
      const whereClause = term
        ? and(
            examFilter,
            sql`(${mogiQuestions.questionJa} ILIKE ${`%${term}%`} OR ${mogiQuestions.theme} ILIKE ${`%${term}%`} OR ${mogiQuestions.number}::text ILIKE ${`%${term}%`})`
          )
        : examFilter;

      const [questions, totalResult] = await Promise.all([
        ctx.db
          .select()
          .from(mogiQuestions)
          .where(whereClause)
          .orderBy(asc(mogiQuestions.number))
          .limit(pageSize)
          .offset(offset),
        ctx.db
          .select({ count: count() })
          .from(mogiQuestions)
          .where(whereClause),
      ]);

      return {
        questions,
        total: totalResult[0]?.count ?? 0,
        page,
        pageSize,
        totalPages: Math.ceil((totalResult[0]?.count ?? 0) / pageSize),
      };
    }),

  // ── Get single question ───────────────────────────────────────────────────
  getQuestion: adminProcedure
    .input(z.object({ id: z.string().uuid() }))
    .query(async ({ ctx, input }) => {
      const q = await ctx.db.select().from(mogiQuestions).where(eq(mogiQuestions.id, input.id)).limit(1);
      if (!q[0]) throw new TRPCError({ code: "NOT_FOUND" });
      return q[0];
    }),

  // ── Update question ───────────────────────────────────────────────────────
  updateQuestion: adminProcedure
    .input(z.object({
      id: z.string().uuid(),
      theme: z.string().optional(),
      caseStudy: z.string().nullable().optional(),
      questionJa: z.string().optional(),
      questionTranslationId: z.string().optional(),
      options: z.array(MogiOptionSchema).optional(),
      answer: z.number().min(1).max(5).optional(),
      explanation: MogiExplanationSchema.optional(),
    }))
    .mutation(async ({ ctx, input }) => {
      const { id, ...fields } = input;
      await ctx.db
        .update(mogiQuestions)
        .set({ ...fields, updatedAt: new Date() } as Partial<typeof mogiQuestions.$inferInsert>)
        .where(eq(mogiQuestions.id, id));
      return { ok: true };
    }),

  // ── Delete question ───────────────────────────────────────────────────────
  deleteQuestion: adminProcedure
    .input(z.object({ id: z.string().uuid() }))
    .mutation(async ({ ctx, input }) => {
      await ctx.db.delete(mogiQuestions).where(eq(mogiQuestions.id, input.id));
      return { ok: true };
    }),

  // ── Import full exam from JSON ─────────────────────────────────────────────
  importFromJson: adminProcedure
    .input(z.object({
      examId: z.string().min(1),
      round: z.string().min(1),
      title: z.string().min(1),
      source: z.string().default("中央法規"),
      passingScore: z.number().default(75),
      sections: z.array(z.object({
        id: z.string(),
        label: z.string(),
        range: z.string(),
      })),
      questions: z.array(z.object({
        number: z.number(),
        part: z.number().default(1),
        section_id: z.string(),
        theme: z.string().default(""),
        case_study: z.string().nullable().default(null),
        question_ja: z.string(),
        question_translation_id: z.string().default(""),
        options: z.array(MogiOptionSchema),
        answer: z.number().min(1).max(5),
        answer_circle: z.string().default(""),
        explanation: MogiExplanationSchema,
      })),
    }))
    .mutation(async ({ ctx, input }) => {
      const { examId, round, title, source, passingScore, sections, questions } = input;

      // Upsert exam
      await ctx.db
        .insert(mogiExams)
        .values({
          id: examId,
          round,
          title,
          source,
          totalQuestions: questions.length,
          passingScore,
          isActive: false,
        })
        .onConflictDoUpdate({
          target: mogiExams.id,
          set: { round, title, source, totalQuestions: questions.length, passingScore, updatedAt: new Date() },
        });

      // Upsert sections
      for (let i = 0; i < sections.length; i++) {
        const sec = sections[i];
        const sectionId = `${examId}-${sec.id}`;
        await ctx.db
          .insert(mogiSections)
          .values({ id: sectionId, examId, sectionKey: sec.id, label: sec.label, range: sec.range, orderIndex: i })
          .onConflictDoUpdate({
            target: mogiSections.id,
            set: { label: sec.label, range: sec.range, orderIndex: i },
          });
      }

      // Insert questions in batches
      const BATCH = 25;
      let inserted = 0;
      for (let i = 0; i < questions.length; i += BATCH) {
        const batch = questions.slice(i, i + BATCH);
        await ctx.db.insert(mogiQuestions).values(
          batch.map((q) => ({
            examId,
            sectionId: `${examId}-${q.section_id}`,
            number: q.number,
            part: q.part,
            theme: q.theme,
            caseStudy: q.case_study,
            questionJa: q.question_ja,
            questionTranslationId: q.question_translation_id,
            options: q.options as MogiOption[],
            answer: q.answer,
            answerCircle: q.answer_circle,
            explanation: q.explanation as MogiExplanation,
          }))
        ).onConflictDoUpdate({
          target: [mogiQuestions.examId, mogiQuestions.number],
          set: {
            theme: sql`excluded.theme`,
            caseStudy: sql`excluded.case_study`,
            questionJa: sql`excluded.question_ja`,
            questionTranslationId: sql`excluded.question_translation_id`,
            options: sql`excluded.options`,
            answer: sql`excluded.answer`,
            answerCircle: sql`excluded.answer_circle`,
            explanation: sql`excluded.explanation`,
            updatedAt: new Date(),
          },
        });
        inserted += batch.length;
      }

      return { ok: true, examId, sectionsInserted: sections.length, questionsInserted: inserted };
    }),

  // ── Get sections for exam (with question counts) ──────────────────────────
  getSections: adminProcedure
    .input(z.object({ examId: z.string() }))
    .query(async ({ ctx, input }) => {
      const [sections, counts] = await Promise.all([
        ctx.db.select().from(mogiSections).where(eq(mogiSections.examId, input.examId)).orderBy(asc(mogiSections.orderIndex)),
        ctx.db.select({ sectionId: mogiQuestions.sectionId, total: count() }).from(mogiQuestions).where(eq(mogiQuestions.examId, input.examId)).groupBy(mogiQuestions.sectionId),
      ]);
      return sections.map((s) => ({
        ...s,
        questionCount: counts.find((c) => c.sectionId === s.id)?.total ?? 0,
      }));
    }),
});
