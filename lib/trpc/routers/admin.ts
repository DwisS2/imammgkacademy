import { router, adminProcedure } from "../trpc";
import { questions } from "@/db/schema/questions";
import { kaigoUnits } from "@/db/schema/kaigo_units";
import { jlptQuestions } from "@/db/schema/jlpt_questions";
import { users } from "@/db/schema/users";
import { sessionQuestions } from "@/db/schema/session_questions";
import { userAnswers } from "@/db/schema/user_answers";
import { eq, and, ilike, sql, count, desc, inArray } from "drizzle-orm";
import { z } from "zod";
import { TRPCError } from "@trpc/server";
import bcrypt from "bcryptjs";
import { normalizeQuestionChoices } from "@/lib/kaigofukushi/choices";
import sanitizeHtml from "sanitize-html";
import { KAIGO_UNIT_ERROR_CODES, KAIGO_UNIT_WARNING_CODES, type KaigoUnitWarningCode } from "@/lib/kaigofukushi/units";
import type { db as appDb } from "@/db";

type KaigoUnitDb = Pick<typeof appDb, "select">;

function normalizeQuestionRow<T extends { id: string; choices: unknown }>(question: T) {
  return {
    ...question,
    choices: normalizeQuestionChoices(question.choices, {
      questionId: question.id,
      warn: (message) => console.warn(`[kaigo choices] ${message}`),
    }),
  };
}

const questionInputSchema = z.object({
  id: z.string().min(1),
  source: z.string().default("kaigofukushi"),
  year: z.number().int(),
  examRound: z.string().min(1),
  subjectId: z.number().int(),
  subjectName: z.string().min(1),
  number: z.number().int(),
  promptHtml: z.string().min(1),
  choices: z.array(
    z.object({
      id: z.string().min(1),
      label: z.string().min(1),
      html: z.string().min(1),
    })
  ).min(2),
  correctChoiceId: z.string().min(1),
  explanationHtml: z.string().default(""),
  explanationId: z.string().optional().nullable(),
  difficulty: z.enum(["easy", "medium", "hard"]).optional().nullable(),
  unitId: z.string().uuid().optional().nullable(),
  unitCode: z.string().optional().nullable(),
  isVerified: z.boolean().default(true),
});

const allowedQuestionHtmlTags = [
  "p",
  "br",
  "strong",
  "b",
  "em",
  "i",
  "u",
  "s",
  "ul",
  "ol",
  "li",
  "blockquote",
  "h2",
  "h3",
  "table",
  "thead",
  "tbody",
  "tr",
  "th",
  "td",
  "a",
  "img",
  "ruby",
  "rt",
  "rp",
  "div",
  "section",
  "span",
];

function sanitizeQuestionHtml(value: string) {
  return sanitizeHtml(value, {
    allowedTags: allowedQuestionHtmlTags,
    allowedAttributes: {
      a: ["href", "target", "rel", "class"],
      img: ["src", "alt", "width", "height", "class"],
      div: ["class"],
      section: ["class"],
      span: ["class"],
      table: ["class"],
      th: ["class", "colspan", "rowspan"],
      td: ["class", "colspan", "rowspan"],
      p: ["class"],
      h2: ["class"],
      h3: ["class"],
      blockquote: ["class"],
      ul: ["class"],
      ol: ["class"],
      li: ["class"],
    },
    allowedSchemes: ["http", "https", "mailto"],
  });
}

function stripHtmlForValidation(html: string) {
  return sanitizeHtml(html, { allowedTags: [], allowedAttributes: {} }).replace(/\s+/g, " ").trim();
}

function validateQuestionData(data: z.infer<typeof questionInputSchema>) {
  const choices = data.choices.map((choice) => ({
    ...choice,
    id: choice.id.trim(),
    label: choice.label.trim(),
    html: sanitizeQuestionHtml(choice.html),
  }));

  const ids = choices.map((choice) => choice.id);
  if (new Set(ids).size !== ids.length) {
    throw new TRPCError({ code: "BAD_REQUEST", message: "ID pilihan jawaban tidak boleh duplikat." });
  }

  if (!ids.includes(data.correctChoiceId)) {
    throw new TRPCError({ code: "BAD_REQUEST", message: "Jawaban benar harus cocok dengan salah satu pilihan jawaban." });
  }

  const emptyChoice = choices.find((choice) => stripHtmlForValidation(choice.html).length === 0);
  if (emptyChoice) {
    throw new TRPCError({ code: "BAD_REQUEST", message: `Pilihan ${emptyChoice.label || emptyChoice.id} belum berisi jawaban.` });
  }

  const normalizedTexts = choices.map((choice) => stripHtmlForValidation(choice.html).toLowerCase());
  if (new Set(normalizedTexts).size !== normalizedTexts.length) {
    throw new TRPCError({ code: "BAD_REQUEST", message: "Ada pilihan jawaban yang isinya sama. Bedakan pilihan atau hapus duplikat." });
  }

  if (data.year < 2000 || data.year > 2100) {
    throw new TRPCError({ code: "BAD_REQUEST", message: "Tahun ujian harus berada di rentang 2000 sampai 2100." });
  }

  if (data.number < 1 || data.number > 300) {
    throw new TRPCError({ code: "BAD_REQUEST", message: "Nomor soal harus berada di rentang 1 sampai 300." });
  }

  const promptHtml = sanitizeQuestionHtml(data.promptHtml);
  if (stripHtmlForValidation(promptHtml).length === 0) {
    throw new TRPCError({ code: "BAD_REQUEST", message: "Pertanyaan wajib diisi." });
  }

  return {
    ...data,
    id: data.id.trim(),
    source: data.source.trim() || "kaigofukushi",
    examRound: data.examRound.trim(),
    subjectName: data.subjectName.trim(),
    promptHtml,
    choices,
    correctChoiceId: data.correctChoiceId.trim(),
    explanationHtml: sanitizeQuestionHtml(data.explanationHtml ?? ""),
    explanationId: data.explanationId?.trim() || null,
    unitId: data.unitId ?? null,
    unitCode: data.unitCode?.trim() || null,
  };
}

function unitTrpcError(errorCode: keyof typeof KAIGO_UNIT_ERROR_CODES, message: string) {
  return new TRPCError({ code: "BAD_REQUEST", message, cause: { errorCode: KAIGO_UNIT_ERROR_CODES[errorCode] } });
}

async function validateQuestionUnit(db: KaigoUnitDb, input: { subjectId: number; unitId?: string | null }) {
  const warnings: KaigoUnitWarningCode[] = [];
  if (!input.unitId) {
    warnings.push(KAIGO_UNIT_WARNING_CODES.UNIT_REQUIRED_WARNING);
    return { unitId: null, warnings };
  }

  const [unit] = await db.select().from(kaigoUnits).where(eq(kaigoUnits.id, input.unitId)).limit(1);
  if (!unit) throw unitTrpcError("UNIT_NOT_FOUND", "Bab tidak ditemukan.");
  if (unit.isArchived || !unit.isActive) throw unitTrpcError("UNIT_ARCHIVED", "Bab sudah tidak aktif atau diarsipkan.");
  if (unit.subjectId !== input.subjectId) throw unitTrpcError("UNIT_SUBJECT_MISMATCH", "Bab tidak sesuai dengan Bidang soal.");
  return { unitId: unit.id, warnings };
}

async function resolveImportUnit(db: KaigoUnitDb, input: { subjectId: number; unitId?: string | null; unitCode?: string | null }) {
  if (input.unitId) return validateQuestionUnit(db, { subjectId: input.subjectId, unitId: input.unitId });
  if (!input.unitCode) return validateQuestionUnit(db, { subjectId: input.subjectId, unitId: null });

  const [unit] = await db
    .select()
    .from(kaigoUnits)
    .where(and(eq(kaigoUnits.subjectId, input.subjectId), eq(kaigoUnits.code, input.unitCode)))
    .limit(1);

  if (!unit) throw unitTrpcError("UNIT_NOT_FOUND", `Bab dengan kode '${input.unitCode}' tidak ditemukan pada Bidang ini.`);
  return validateQuestionUnit(db, { subjectId: input.subjectId, unitId: unit.id });
}

export const adminRouter = router({
  stats: adminProcedure.query(async ({ ctx }) => {
    const totalResult = await ctx.db.select({ count: count() }).from(questions);
    const verifiedResult = await ctx.db
      .select({ count: count() })
      .from(questions)
      .where(eq(questions.isVerified, true));

    const distinctYears = await ctx.db
      .selectDistinct({ year: questions.year })
      .from(questions);
    const distinctSubjects = await ctx.db
      .selectDistinct({ subjectId: questions.subjectId })
      .from(questions);
    const unmappedResult = await ctx.db
      .select({ count: count() })
      .from(questions)
      .where(sql`${questions.unitId} is null`);

    return {
      totalQuestions: totalResult[0]?.count ?? 0,
      verifiedQuestions: verifiedResult[0]?.count ?? 0,
      totalYears: distinctYears.length,
      totalSubjects: distinctSubjects.length,
      unmappedQuestions: unmappedResult[0]?.count ?? 0,
    };
  }),

  listQuestions: adminProcedure
    .input(
      z.object({
        page: z.number().int().min(1).default(1),
        limit: z.number().int().min(1).max(100).default(10),
        search: z.string().optional(),
        year: z.number().int().optional(),
        subjectId: z.number().int().optional(),
        difficulty: z.enum(["easy", "medium", "hard"]).optional(),
        isVerified: z.boolean().optional(),
        hasExplanation: z.boolean().optional(),
        unitId: z.string().uuid().optional(),
        unitState: z.enum(["all", "mapped", "unmapped"]).default("all"),
      })
    )
    .query(async ({ ctx, input }) => {
      const { page, limit, search, year, subjectId, difficulty, isVerified, hasExplanation, unitId, unitState } = input;
      const offset = (page - 1) * limit;
      const conditions = [];

      const term = search?.trim();
      if (term) {
        conditions.push(
          sql`(${questions.promptHtml} ILIKE ${`%${term}%`} OR ${questions.choices}::text ILIKE ${`%${term}%`} OR ${questions.explanationHtml} ILIKE ${`%${term}%`})`,
        );
      }
      if (year !== undefined) {
        conditions.push(eq(questions.year, year));
      }
      if (subjectId !== undefined) {
        conditions.push(eq(questions.subjectId, subjectId));
      }
      if (difficulty !== undefined) {
        conditions.push(eq(questions.difficulty, difficulty));
      }
      if (isVerified !== undefined) {
        conditions.push(eq(questions.isVerified, isVerified));
      }
      if (hasExplanation !== undefined) {
        conditions.push(
          hasExplanation
            ? sql`length(trim(coalesce(${questions.explanationHtml}, ''))) > 0`
            : sql`length(trim(coalesce(${questions.explanationHtml}, ''))) = 0`
        );
      }
      if (unitId) {
        conditions.push(eq(questions.unitId, unitId));
      }
      if (unitState === "mapped") {
        conditions.push(sql`${questions.unitId} is not null`);
      }
      if (unitState === "unmapped") {
        conditions.push(sql`${questions.unitId} is null`);
      }

      const whereClause = conditions.length > 0 ? and(...conditions) : undefined;

      // Fetch questions
      const rows = await ctx.db
        .select({
          question: questions,
          unitCode: kaigoUnits.code,
          unitNameJa: kaigoUnits.nameJa,
          unitNameId: kaigoUnits.nameId,
          unitIsArchived: kaigoUnits.isArchived,
        })
        .from(questions)
        .leftJoin(kaigoUnits, eq(questions.unitId, kaigoUnits.id))
        .where(whereClause)
        .orderBy(sql`${questions.year} DESC, ${questions.number} ASC`)
        .limit(limit)
        .offset(offset);

      // Fetch total count
      const totalCountResult = await ctx.db
        .select({ count: count() })
        .from(questions)
        .where(whereClause);
      const total = totalCountResult[0]?.count ?? 0;

      return {
        items: rows.map((row) => normalizeQuestionRow({
          ...row.question,
          unitCode: row.unitCode,
          unitNameJa: row.unitNameJa,
          unitNameId: row.unitNameId,
          unitIsArchived: row.unitIsArchived,
        })),
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      };
    }),

  getQuestion: adminProcedure
    .input(z.object({ id: z.string() }))
    .query(async ({ ctx, input }) => {
      const result = await ctx.db
        .select()
        .from(questions)
        .where(eq(questions.id, input.id))
        .limit(1);

      if (result.length === 0) {
        throw new TRPCError({
          code: "NOT_FOUND",
          message: "Soal tidak ditemukan",
        });
      }
      return normalizeQuestionRow(result[0]);
    }),

  createQuestion: adminProcedure
    .input(questionInputSchema)
    .mutation(async ({ ctx, input }) => {
      const data = validateQuestionData(input);
      const unitValidation = await validateQuestionUnit(ctx.db, data);

      // Check if id already exists
      const existing = await ctx.db
        .select({ id: questions.id })
        .from(questions)
        .where(eq(questions.id, data.id))
        .limit(1);

      if (existing.length > 0) {
        throw new TRPCError({
          code: "CONFLICT",
          message: `ID Soal '${data.id}' sudah digunakan. Gunakan ID unik lainnya.`,
        });
      }

      await ctx.db.insert(questions).values({
        id: data.id,
        source: data.source,
        year: data.year,
        examRound: data.examRound,
        subjectId: data.subjectId,
        subjectName: data.subjectName,
        number: data.number,
        promptHtml: data.promptHtml,
        choices: data.choices,
        correctChoiceId: data.correctChoiceId,
        explanationHtml: data.explanationHtml,
        explanationId: data.explanationId,
        difficulty: data.difficulty,
        unitId: unitValidation.unitId,
        isVerified: data.isVerified,
      });

      return { success: true, warnings: unitValidation.warnings };
    }),

  updateQuestion: adminProcedure
    .input(
      z.object({
        targetId: z.string(),
        data: questionInputSchema,
      })
    )
    .mutation(async ({ ctx, input }) => {
      const { targetId, data } = input;
      const validated = validateQuestionData(data);
      const warnings: KaigoUnitWarningCode[] = [];
      const [currentQuestion] = await ctx.db
        .select({ subjectId: questions.subjectId, unitId: questions.unitId })
        .from(questions)
        .where(eq(questions.id, targetId))
        .limit(1);

      if (!currentQuestion) {
        throw new TRPCError({ code: "NOT_FOUND", message: "Soal tidak ditemukan." });
      }

      let nextUnitId = validated.unitId;
      if (currentQuestion.subjectId !== validated.subjectId && currentQuestion.unitId && validated.unitId === currentQuestion.unitId) {
        nextUnitId = null;
        warnings.push(KAIGO_UNIT_WARNING_CODES.UNIT_RESET_DUE_TO_SUBJECT_CHANGE);
      }
      const unitValidation = await validateQuestionUnit(ctx.db, { subjectId: validated.subjectId, unitId: nextUnitId });
      warnings.push(...unitValidation.warnings);

      // Check if trying to change ID to an already existing ID
      if (targetId !== validated.id) {
        const existing = await ctx.db
          .select({ id: questions.id })
          .from(questions)
          .where(eq(questions.id, validated.id))
          .limit(1);

        if (existing.length > 0) {
          throw new TRPCError({
            code: "CONFLICT",
            message: `ID Soal '${validated.id}' sudah digunakan.`,
          });
        }
      }

      await ctx.db
        .update(questions)
        .set({
          id: validated.id,
          source: validated.source,
          year: validated.year,
          examRound: validated.examRound,
          subjectId: validated.subjectId,
          subjectName: validated.subjectName,
          number: validated.number,
          promptHtml: validated.promptHtml,
          choices: validated.choices,
          correctChoiceId: validated.correctChoiceId,
          explanationHtml: validated.explanationHtml,
          explanationId: validated.explanationId,
          difficulty: validated.difficulty,
          unitId: unitValidation.unitId,
          isVerified: validated.isVerified,
          updatedAt: new Date(),
        })
        .where(eq(questions.id, targetId));

      return { success: true, warnings };
    }),

  deleteQuestion: adminProcedure
    .input(z.object({ id: z.string() }))
    .mutation(async ({ ctx, input }) => {
      const [answersResult, sessionQuestionsResult] = await Promise.all([
        ctx.db.select({ count: count() }).from(userAnswers).where(eq(userAnswers.questionId, input.id)),
        ctx.db.select({ count: count() }).from(sessionQuestions).where(eq(sessionQuestions.questionId, input.id)),
      ]);
      const usageCount = (answersResult[0]?.count ?? 0) + (sessionQuestionsResult[0]?.count ?? 0);

      if (usageCount > 0) {
        await ctx.db
          .update(questions)
          .set({ isVerified: false, updatedAt: new Date() })
          .where(eq(questions.id, input.id));
        return { success: true, archived: true, usageCount };
      }

      await ctx.db.delete(questions).where(eq(questions.id, input.id));
      return { success: true, archived: false, usageCount };
    }),

  bulkUpdateQuestions: adminProcedure
    .input(
      z.object({
        ids: z.array(z.string().min(1)).min(1).max(500),
        action: z.enum(["activate", "deactivate", "archive", "changeYear", "changeSubject", "changeUnit"]),
        year: z.number().int().min(2000).max(2100).optional(),
        subjectId: z.number().int().optional(),
        subjectName: z.string().min(1).optional(),
        unitId: z.string().uuid().optional(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const ids = Array.from(new Set(input.ids));
      const now = new Date();

      if (input.action === "changeYear" && input.year === undefined) {
        throw new TRPCError({ code: "BAD_REQUEST", message: "Tahun tujuan wajib dipilih." });
      }
      if (input.action === "changeSubject" && (input.subjectId === undefined || !input.subjectName)) {
        throw new TRPCError({ code: "BAD_REQUEST", message: "Bidang tujuan wajib dipilih." });
      }
      if (input.action === "changeUnit" && !input.unitId) {
        throw new TRPCError({ code: "BAD_REQUEST", message: "Bab tujuan wajib dipilih." });
      }

      if (input.action === "changeUnit") {
        return ctx.db.transaction(async (tx) => {
          const [unit] = await tx
            .select()
            .from(kaigoUnits)
            .where(eq(kaigoUnits.id, input.unitId!))
            .for("update")
            .limit(1);

          if (!unit) throw unitTrpcError("UNIT_NOT_FOUND", "Bab tidak ditemukan.");
          if (unit.isArchived || !unit.isActive) throw unitTrpcError("UNIT_ARCHIVED", "Bab sudah tidak aktif atau diarsipkan.");

          const selectedQuestions = await tx
            .select({ id: questions.id, subjectId: questions.subjectId })
            .from(questions)
            .where(inArray(questions.id, ids))
            .for("update");

          if (selectedQuestions.length !== ids.length) {
            throw new TRPCError({ code: "BAD_REQUEST", message: "Sebagian soal tidak ditemukan. Bulk mapping dibatalkan." });
          }
          if (selectedQuestions.some((question) => question.subjectId !== unit.subjectId)) {
            throw unitTrpcError("UNIT_SUBJECT_MISMATCH", "Semua soal harus berada pada Bidang yang sama dengan Bab tujuan.");
          }

          const result = await tx
            .update(questions)
            .set({ unitId: unit.id, updatedAt: now })
            .where(inArray(questions.id, ids))
            .returning({ id: questions.id });

          return { success: true, count: result.length, warnings: [] };
        });
      }

      const updateData: Partial<typeof questions.$inferInsert> = { updatedAt: now };
      if (input.action === "activate") updateData.isVerified = true;
      if (input.action === "deactivate" || input.action === "archive") updateData.isVerified = false;
      if (input.action === "changeYear") updateData.year = input.year;
      if (input.action === "changeSubject") {
        updateData.subjectId = input.subjectId;
        updateData.subjectName = input.subjectName;
        updateData.unitId = null;
      }

      const result = await ctx.db
        .update(questions)
        .set(updateData)
        .where(inArray(questions.id, ids))
        .returning({ id: questions.id });

      return {
        success: true,
        count: result.length,
        warnings: input.action === "changeSubject" ? [KAIGO_UNIT_WARNING_CODES.UNIT_RESET_DUE_TO_SUBJECT_CHANGE] : [],
      };
    }),

  importQuestions: adminProcedure
    .input(z.array(questionInputSchema))
    .mutation(async ({ ctx, input }) => {
      if (input.length === 0) {
        throw new TRPCError({
          code: "BAD_REQUEST",
          message: "Data impor kosong",
        });
      }

      return ctx.db.transaction(async (tx) => {
        const batchSize = 100;
        let countVal = 0;

        for (let i = 0; i < input.length; i += batchSize) {
          const batch = input.slice(i, i + batchSize).map(validateQuestionData);
          const insertData = [];
          for (const q of batch) {
            const unitValidation = await resolveImportUnit(tx, q);
            insertData.push({
              id: q.id,
              source: q.source,
              year: q.year,
              examRound: q.examRound,
              subjectId: q.subjectId,
              subjectName: q.subjectName,
              number: q.number,
              promptHtml: q.promptHtml,
              choices: q.choices,
              correctChoiceId: q.correctChoiceId,
              explanationHtml: q.explanationHtml,
              explanationId: q.explanationId,
              difficulty: q.difficulty,
              unitId: unitValidation.unitId,
              isVerified: q.isVerified,
            });
          }

          await tx
            .insert(questions)
            .values(insertData)
            .onConflictDoUpdate({
              target: questions.id,
              set: {
                source: sql`EXCLUDED.source`,
                year: sql`EXCLUDED.year`,
                examRound: sql`EXCLUDED.exam_round`,
                subjectId: sql`EXCLUDED.subject_id`,
                subjectName: sql`EXCLUDED.subject_name`,
                number: sql`EXCLUDED.number`,
                promptHtml: sql`EXCLUDED.prompt_html`,
                choices: sql`EXCLUDED.choices`,
                correctChoiceId: sql`EXCLUDED.correct_choice_id`,
                explanationHtml: sql`EXCLUDED.explanation_html`,
                explanationId: sql`EXCLUDED.explanation_id`,
                difficulty: sql`EXCLUDED.difficulty`,
                unitId: sql`EXCLUDED.unit_id`,
                isVerified: sql`EXCLUDED.is_verified`,
                updatedAt: new Date(),
              },
            });

          countVal += batch.length;
        }

        return { success: true, count: countVal };
      });
    }),

  // ─── JLPT Admin Methods ───────────────────────────────────────────────────

  jlptStats: adminProcedure.query(async ({ ctx }) => {
    const totalResult = await ctx.db.select({ count: count() }).from(jlptQuestions);

    const byLevel = await ctx.db
      .select({ level: jlptQuestions.level, count: count() })
      .from(jlptQuestions)
      .groupBy(jlptQuestions.level);

    const publishedResult = await ctx.db
      .select({ count: count() })
      .from(jlptQuestions)
      .where(eq(jlptQuestions.status, "published"));

    return {
      total: totalResult[0]?.count ?? 0,
      published: publishedResult[0]?.count ?? 0,
      byLevel,
    };
  }),

  jlptListQuestions: adminProcedure
    .input(
      z.object({
        page: z.number().int().min(1).default(1),
        limit: z.number().int().min(1).max(100).default(15),
        search: z.string().optional(),
        level: z.string().optional(),
        section: z.string().optional(),
        status: z.string().optional(),
      })
    )
    .query(async ({ ctx, input }) => {
      const { page, limit, search, level, section, status } = input;
      const offset = (page - 1) * limit;
      const conditions = [];

      if (search) {
        conditions.push(ilike(jlptQuestions.questionText, `%${search}%`));
      }
      if (level) {
        conditions.push(eq(jlptQuestions.level, level));
      }
      if (section) {
        conditions.push(eq(jlptQuestions.section, section));
      }
      if (status) {
        conditions.push(eq(jlptQuestions.status, status));
      }

      const whereClause = conditions.length > 0 ? and(...conditions) : undefined;

      const items = await ctx.db
        .select()
        .from(jlptQuestions)
        .where(whereClause)
        .orderBy(desc(jlptQuestions.createdAt))
        .limit(limit)
        .offset(offset);

      const totalCountResult = await ctx.db
        .select({ count: count() })
        .from(jlptQuestions)
        .where(whereClause);
      const total = totalCountResult[0]?.count ?? 0;

      return {
        items,
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      };
    }),

  jlptGetQuestion: adminProcedure
    .input(z.object({ id: z.string() }))
    .query(async ({ ctx, input }) => {
      const result = await ctx.db
        .select()
        .from(jlptQuestions)
        .where(eq(jlptQuestions.id, input.id))
        .limit(1);

      if (result.length === 0) {
        throw new TRPCError({ code: "NOT_FOUND", message: "Soal tidak ditemukan" });
      }
      return result[0];
    }),

  jlptCreateQuestion: adminProcedure
    .input(
      z.object({
        id: z.string().min(1),
        level: z.string().min(1),
        section: z.string().min(1),
        status: z.enum(["published", "draft", "archived"]).default("published"),
        questionText: z.string().min(1),
        options: z.array(z.string()).min(2),
        correctAnswer: z.string().min(1),
        explanation: z.string().default(""),
        course: z.string().optional().nullable(),
        sourceUrl: z.string().optional().nullable(),
        audioUrl: z.string().optional().nullable(),
        imageUrls: z.array(z.string()).optional().nullable(),
        dataSource: z.string().default("manual"),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const existing = await ctx.db
        .select({ id: jlptQuestions.id })
        .from(jlptQuestions)
        .where(eq(jlptQuestions.id, input.id))
        .limit(1);

      if (existing.length > 0) {
        throw new TRPCError({
          code: "CONFLICT",
          message: `ID '${input.id}' sudah digunakan.`,
        });
      }

      await ctx.db.insert(jlptQuestions).values({
        id: input.id,
        level: input.level,
        section: input.section,
        status: input.status,
        questionText: input.questionText,
        options: input.options,
        correctAnswer: input.correctAnswer,
        explanation: input.explanation,
        course: input.course ?? null,
        sourceUrl: input.sourceUrl ?? null,
        audioUrl: input.audioUrl ?? null,
        imageUrls: input.imageUrls ?? null,
        dataSource: input.dataSource,
      });

      return { success: true };
    }),

  jlptUpdateQuestion: adminProcedure
    .input(
      z.object({
        targetId: z.string(),
        data: z.object({
          id: z.string().min(1),
          level: z.string().min(1),
          section: z.string().min(1),
          status: z.enum(["published", "draft", "archived"]).default("published"),
          questionText: z.string().min(1),
          options: z.array(z.string()).min(2),
          correctAnswer: z.string().min(1),
          explanation: z.string().default(""),
          course: z.string().optional().nullable(),
          sourceUrl: z.string().optional().nullable(),
          audioUrl: z.string().optional().nullable(),
          imageUrls: z.array(z.string()).optional().nullable(),
          dataSource: z.string().default("manual"),
        }),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const { targetId, data } = input;

      if (targetId !== data.id) {
        const existing = await ctx.db
          .select({ id: jlptQuestions.id })
          .from(jlptQuestions)
          .where(eq(jlptQuestions.id, data.id))
          .limit(1);

        if (existing.length > 0) {
          throw new TRPCError({ code: "CONFLICT", message: `ID '${data.id}' sudah digunakan.` });
        }
      }

      await ctx.db
        .update(jlptQuestions)
        .set({
          id: data.id,
          level: data.level,
          section: data.section,
          status: data.status,
          questionText: data.questionText,
          options: data.options,
          correctAnswer: data.correctAnswer,
          explanation: data.explanation,
          course: data.course ?? null,
          sourceUrl: data.sourceUrl ?? null,
          audioUrl: data.audioUrl ?? null,
          imageUrls: data.imageUrls ?? null,
          dataSource: data.dataSource,
          updatedAt: new Date(),
        })
        .where(eq(jlptQuestions.id, targetId));

      return { success: true };
    }),

  jlptDeleteQuestion: adminProcedure
    .input(z.object({ id: z.string() }))
    .mutation(async ({ ctx, input }) => {
      await ctx.db.delete(jlptQuestions).where(eq(jlptQuestions.id, input.id));
      return { success: true };
    }),

  jlptImportQuestions: adminProcedure
    .input(
      z.array(
        z.object({
          id: z.string().min(1),
          level: z.string().min(1),
          section: z.string().min(1),
          status: z.enum(["published", "draft", "archived"]).default("published"),
          questionText: z.string().min(1),
          options: z.array(z.string()).min(2),
          correctAnswer: z.string().min(1),
          explanation: z.string().default(""),
          course: z.string().optional().nullable(),
          sourceUrl: z.string().optional().nullable(),
          audioUrl: z.string().optional().nullable(),
          imageUrls: z.array(z.string()).optional().nullable(),
          dataSource: z.string().default("learntowork"),
        })
      )
    )
    .mutation(async ({ ctx, input }) => {
      if (input.length === 0) {
        throw new TRPCError({ code: "BAD_REQUEST", message: "Data impor kosong" });
      }

      const batchSize = 100;
      let countVal = 0;

      for (let i = 0; i < input.length; i += batchSize) {
        const batch = input.slice(i, i + batchSize);
        const insertData = batch.map((q) => ({
          id: q.id,
          level: q.level,
          section: q.section,
          status: q.status,
          questionText: q.questionText,
          options: q.options,
          correctAnswer: q.correctAnswer,
          explanation: q.explanation,
          course: q.course ?? null,
          sourceUrl: q.sourceUrl ?? null,
          audioUrl: q.audioUrl ?? null,
          imageUrls: q.imageUrls ?? null,
          dataSource: q.dataSource,
        }));

        await ctx.db
          .insert(jlptQuestions)
          .values(insertData)
          .onConflictDoUpdate({
            target: jlptQuestions.id,
            set: {
              level: sql`EXCLUDED.level`,
              section: sql`EXCLUDED.section`,
              status: sql`EXCLUDED.status`,
              questionText: sql`EXCLUDED.question_text`,
              options: sql`EXCLUDED.options`,
              correctAnswer: sql`EXCLUDED.correct_answer`,
              explanation: sql`EXCLUDED.explanation`,
              course: sql`EXCLUDED.course`,
              sourceUrl: sql`EXCLUDED.source_url`,
              audioUrl: sql`EXCLUDED.audio_url`,
              imageUrls: sql`EXCLUDED.image_urls`,
              dataSource: sql`EXCLUDED.data_source`,
              updatedAt: new Date(),
            },
          });

        countVal += batch.length;
      }

      return { success: true, count: countVal };
    }),

  // ─── User Admin Methods ────────────────────────────────────────────────────

  listUsers: adminProcedure.query(async ({ ctx }) => {
    const allUsers = await ctx.db
      .select({
        id: users.id,
        name: users.name,
        email: users.email,
        phone: users.phone,
        gender: users.gender,
        role: users.role,
        allowedMenus: users.allowedMenus,
        accessExpirationDate: users.accessExpirationDate,
        studentPermissions: users.studentPermissions,
        createdAt: users.createdAt,
      })
      .from(users)
      .orderBy(desc(users.createdAt));
    return allUsers;
  }),

  createUser: adminProcedure
    .input(
      z.object({
        name: z.string().min(2, "Nama minimal 2 karakter"),
        email: z.string().email("Format email tidak valid"),
        phone: z.string().optional().nullable(),
        gender: z.string().optional().nullable(),
        password: z.string().min(6, "Password minimal 6 karakter"),
        role: z.string().default("user"),
        allowedMenus: z.array(z.string()).default([]),
        accessExpirationDate: z.coerce.date().optional().nullable(),
        studentPermissions: z.object({ aiTutor: z.boolean() }).default({ aiTutor: false }),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const { name, email, phone, gender, password, role, allowedMenus, accessExpirationDate, studentPermissions } = input;

      // Check if user already exists
      const existing = await ctx.db
        .select({ id: users.id })
        .from(users)
        .where(eq(users.email, email))
        .limit(1);

      if (existing.length > 0) {
        throw new TRPCError({
          code: "CONFLICT",
          message: "Email sudah terdaftar",
        });
      }

      const passwordHash = await bcrypt.hash(password, 10);

      await ctx.db.insert(users).values({
        name,
        email,
        phone: phone || null,
        gender: gender || null,
        passwordHash,
        role,
        allowedMenus,
        accessExpirationDate,
        studentPermissions,
      });

      return { success: true };
    }),

  updateUser: adminProcedure
    .input(
      z.object({
        id: z.string(),
        name: z.string().min(2, "Nama minimal 2 karakter"),
        email: z.string().email("Format email tidak valid"),
        phone: z.string().optional().nullable(),
        gender: z.string().optional().nullable(),
        password: z.string().optional().nullable(),
        role: z.string(),
        allowedMenus: z.array(z.string()),
        accessExpirationDate: z.coerce.date().optional().nullable(),
        studentPermissions: z.object({ aiTutor: z.boolean() }).default({ aiTutor: false }),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const { id, name, email, phone, gender, password, role, allowedMenus, accessExpirationDate, studentPermissions } = input;

      // Check if email taken by someone else
      const existing = await ctx.db
        .select({ id: users.id })
        .from(users)
        .where(eq(users.email, email))
        .limit(1);

      if (existing.length > 0 && existing[0].id !== id) {
        throw new TRPCError({
          code: "CONFLICT",
          message: "Email sudah digunakan oleh user lain",
        });
      }

      const updateData: Partial<typeof users.$inferInsert> = {
        name,
        email,
        phone: phone || null,
        gender: gender || null,
        role,
        allowedMenus,
        accessExpirationDate,
        studentPermissions,
      };

      if (password && password.trim().length >= 6) {
        updateData.passwordHash = await bcrypt.hash(password, 10);
      }

      await ctx.db
        .update(users)
        .set(updateData)
        .where(eq(users.id, id));

      return { success: true };
    }),

  bulkUpdateUsers: adminProcedure
    .input(z.object({
      ids: z.array(z.string().uuid()).min(1),
      allowedMenus: z.array(z.string()),
      accessExpirationDate: z.coerce.date().optional().nullable(),
    }))
    .mutation(async ({ ctx, input }) => {
      await ctx.db
        .update(users)
        .set({ allowedMenus: input.allowedMenus, accessExpirationDate: input.accessExpirationDate })
        .where(and(inArray(users.id, input.ids), eq(users.role, "user")));

      return { success: true };
    }),

  bulkDeleteUsers: adminProcedure
    .input(z.object({ ids: z.array(z.string().uuid()).min(1) }))
    .mutation(async ({ ctx, input }) => {
      if (input.ids.includes(ctx.session.user.id)) {
        throw new TRPCError({ code: "BAD_REQUEST", message: "Akun Anda sendiri tidak dapat dihapus." });
      }

      await ctx.db
        .delete(users)
        .where(and(inArray(users.id, input.ids), eq(users.role, "user")));

      return { success: true };
    }),

  deleteUser: adminProcedure
    .input(z.object({ id: z.string() }))
    .mutation(async ({ ctx, input }) => {
      // Prevent deleting self
      if (input.id === ctx.session.user.id) {
        throw new TRPCError({
          code: "BAD_REQUEST",
          message: "Anda tidak dapat menghapus akun Anda sendiri",
        });
      }

      await ctx.db.delete(users).where(eq(users.id, input.id));
      return { success: true };
    }),
});
