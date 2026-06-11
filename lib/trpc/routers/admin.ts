import { router, adminProcedure } from "../trpc";
import { questions } from "@/db/schema/questions";
import { jlptQuestions } from "@/db/schema/jlpt_questions";
import { users } from "@/db/schema/users";
import { eq, and, like, ilike, sql, count, desc } from "drizzle-orm";
import { z } from "zod";
import { TRPCError } from "@trpc/server";
import bcrypt from "bcryptjs";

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
  isVerified: z.boolean().default(true),
});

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

    return {
      totalQuestions: totalResult[0]?.count ?? 0,
      verifiedQuestions: verifiedResult[0]?.count ?? 0,
      totalYears: distinctYears.length,
      totalSubjects: distinctSubjects.length,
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
      })
    )
    .query(async ({ ctx, input }) => {
      const { page, limit, search, year, subjectId, difficulty, isVerified } = input;
      const offset = (page - 1) * limit;
      const conditions = [];

      if (search) {
        conditions.push(like(questions.promptHtml, `%${search}%`));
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

      const whereClause = conditions.length > 0 ? and(...conditions) : undefined;

      // Fetch questions
      const items = await ctx.db
        .select()
        .from(questions)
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
        items,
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
      return result[0];
    }),

  createQuestion: adminProcedure
    .input(questionInputSchema)
    .mutation(async ({ ctx, input }) => {
      // Check if id already exists
      const existing = await ctx.db
        .select({ id: questions.id })
        .from(questions)
        .where(eq(questions.id, input.id))
        .limit(1);

      if (existing.length > 0) {
        throw new TRPCError({
          code: "CONFLICT",
          message: `ID Soal '${input.id}' sudah digunakan. Gunakan ID unik lainnya.`,
        });
      }

      await ctx.db.insert(questions).values({
        id: input.id,
        source: input.source,
        year: input.year,
        examRound: input.examRound,
        subjectId: input.subjectId,
        subjectName: input.subjectName,
        number: input.number,
        promptHtml: input.promptHtml,
        choices: input.choices,
        correctChoiceId: input.correctChoiceId,
        explanationHtml: input.explanationHtml,
        explanationId: input.explanationId,
        difficulty: input.difficulty,
        isVerified: input.isVerified,
      });

      return { success: true };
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

      // Check if trying to change ID to an already existing ID
      if (targetId !== data.id) {
        const existing = await ctx.db
          .select({ id: questions.id })
          .from(questions)
          .where(eq(questions.id, data.id))
          .limit(1);

        if (existing.length > 0) {
          throw new TRPCError({
            code: "CONFLICT",
            message: `ID Soal '${data.id}' sudah digunakan.`,
          });
        }
      }

      await ctx.db
        .update(questions)
        .set({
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
          isVerified: data.isVerified,
          updatedAt: new Date(),
        })
        .where(eq(questions.id, targetId));

      return { success: true };
    }),

  deleteQuestion: adminProcedure
    .input(z.object({ id: z.string() }))
    .mutation(async ({ ctx, input }) => {
      await ctx.db.delete(questions).where(eq(questions.id, input.id));
      return { success: true };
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

      const batchSize = 100;
      let countVal = 0;

      for (let i = 0; i < input.length; i += batchSize) {
        const batch = input.slice(i, i + batchSize);
        const insertData = batch.map((q) => ({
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
          isVerified: q.isVerified,
        }));

        await ctx.db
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
              isVerified: sql`EXCLUDED.is_verified`,
              updatedAt: new Date(),
            },
          });

        countVal += batch.length;
      }

      return { success: true, count: countVal };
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
      })
    )
    .mutation(async ({ ctx, input }) => {
      const { name, email, phone, gender, password, role, allowedMenus, accessExpirationDate } = input;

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
      })
    )
    .mutation(async ({ ctx, input }) => {
      const { id, name, email, phone, gender, password, role, allowedMenus, accessExpirationDate } = input;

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

      const updateData: any = {
        name,
        email,
        phone: phone || null,
        gender: gender || null,
        role,
        allowedMenus,
        accessExpirationDate,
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
