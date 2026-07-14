import { TRPCError } from "@trpc/server";
import { and, asc, count, eq, ilike, or, sql } from "drizzle-orm";
import { z } from "zod";
import { kaigoUnits } from "@/db/schema/kaigo_units";
import { questions } from "@/db/schema/questions";
import { tryoutSessions } from "@/db/schema/tryout_sessions";
import { userAnswers } from "@/db/schema/user_answers";
import { KAIGO_UNIT_ERROR_CODES, slugifyKaigoUnit } from "@/lib/kaigofukushi/units";
import { adminProcedure, router } from "../trpc";

function unitError(errorCode: keyof typeof KAIGO_UNIT_ERROR_CODES, message: string) {
  throw new TRPCError({
    code: "BAD_REQUEST",
    message,
    cause: { errorCode: KAIGO_UNIT_ERROR_CODES[errorCode] },
  });
}

const unitInput = z.object({
  subjectId: z.number().int(),
  subjectNameSnapshot: z.string().min(1),
  code: z.string().min(1),
  nameJa: z.string().min(1),
  nameId: z.string().optional().nullable(),
  slug: z.string().optional().nullable(),
  description: z.string().optional().nullable(),
  position: z.number().int().default(0),
  isActive: z.boolean().default(true),
});

export const adminKaigoUnitsRouter = router({
  list: adminProcedure
    .input(z.object({
      subjectId: z.number().int().optional(),
      search: z.string().optional(),
      status: z.enum(["all", "active", "inactive", "archived"]).default("all"),
      includeArchived: z.boolean().default(true),
    }).optional())
    .query(async ({ ctx, input }) => {
      const conditions = [];
      if (input?.subjectId !== undefined) conditions.push(eq(kaigoUnits.subjectId, input.subjectId));
      if (!input?.includeArchived) conditions.push(eq(kaigoUnits.isArchived, false));
      if (input?.status === "active") conditions.push(and(eq(kaigoUnits.isActive, true), eq(kaigoUnits.isArchived, false)));
      if (input?.status === "inactive") conditions.push(and(eq(kaigoUnits.isActive, false), eq(kaigoUnits.isArchived, false)));
      if (input?.status === "archived") conditions.push(eq(kaigoUnits.isArchived, true));
      if (input?.search?.trim()) {
        const term = `%${input.search.trim()}%`;
        conditions.push(or(ilike(kaigoUnits.code, term), ilike(kaigoUnits.nameJa, term), ilike(kaigoUnits.nameId, term)));
      }

      const rows = await ctx.db
        .select({
          id: kaigoUnits.id,
          subjectId: kaigoUnits.subjectId,
          subjectNameSnapshot: kaigoUnits.subjectNameSnapshot,
          code: kaigoUnits.code,
          nameJa: kaigoUnits.nameJa,
          nameId: kaigoUnits.nameId,
          slug: kaigoUnits.slug,
          description: kaigoUnits.description,
          position: kaigoUnits.position,
          isActive: kaigoUnits.isActive,
          isArchived: kaigoUnits.isArchived,
          archivedAt: kaigoUnits.archivedAt,
          questionCount: sql<number>`count(${questions.id})::integer`,
        })
        .from(kaigoUnits)
        .leftJoin(questions, eq(questions.unitId, kaigoUnits.id))
        .where(conditions.length > 0 ? and(...conditions) : undefined)
        .groupBy(kaigoUnits.id)
        .orderBy(asc(kaigoUnits.subjectId), asc(kaigoUnits.position), asc(kaigoUnits.code));

      return rows;
    }),

  activeBySubject: adminProcedure
    .input(z.object({ subjectId: z.number().int() }))
    .query(async ({ ctx, input }) => {
      return ctx.db
        .select()
        .from(kaigoUnits)
        .where(and(eq(kaigoUnits.subjectId, input.subjectId), eq(kaigoUnits.isActive, true), eq(kaigoUnits.isArchived, false)))
        .orderBy(asc(kaigoUnits.position), asc(kaigoUnits.code));
    }),

  create: adminProcedure.input(unitInput).mutation(async ({ ctx, input }) => {
    const slug = input.slug?.trim() || slugifyKaigoUnit(input.code || input.nameJa);
    const [row] = await ctx.db.insert(kaigoUnits).values({
      ...input,
      code: input.code.trim(),
      slug,
      nameJa: input.nameJa.trim(),
      nameId: input.nameId?.trim() || null,
      description: input.description?.trim() || null,
    }).returning();
    return { success: true, warnings: [], unit: row };
  }),

  update: adminProcedure.input(z.object({ id: z.string().uuid(), data: unitInput.partial() })).mutation(async ({ ctx, input }) => {
    const [existing] = await ctx.db.select().from(kaigoUnits).where(eq(kaigoUnits.id, input.id)).limit(1);
    if (!existing) unitError("UNIT_NOT_FOUND", "Bab tidak ditemukan.");
    if (existing.isArchived && input.data.isActive) unitError("UNIT_ARCHIVED", "Bab yang sudah diarsipkan tidak bisa diaktifkan langsung.");

    const [row] = await ctx.db
      .update(kaigoUnits)
      .set({
        ...input.data,
        code: input.data.code?.trim(),
        slug: input.data.slug?.trim() || (input.data.code ? slugifyKaigoUnit(input.data.code) : undefined),
        nameJa: input.data.nameJa?.trim(),
        nameId: input.data.nameId?.trim() || input.data.nameId,
        description: input.data.description?.trim() || input.data.description,
        updatedAt: new Date(),
      })
      .where(eq(kaigoUnits.id, input.id))
      .returning();
    return { success: true, warnings: [], unit: row };
  }),

  archiveOrDelete: adminProcedure.input(z.object({ id: z.string().uuid() })).mutation(async ({ ctx, input }) => {
    return ctx.db.transaction(async (tx) => {
      const [unit] = await tx.select().from(kaigoUnits).where(eq(kaigoUnits.id, input.id)).limit(1);
      if (!unit) unitError("UNIT_NOT_FOUND", "Bab tidak ditemukan.");

      const [questionUsage, sessionUsage, answerUsage] = await Promise.all([
        tx.select({ count: count() }).from(questions).where(eq(questions.unitId, input.id)),
        tx.select({ count: count() }).from(tryoutSessions).where(eq(tryoutSessions.unitId, input.id)),
        tx.select({ count: count() }).from(userAnswers).where(eq(userAnswers.unitId, input.id)),
      ]);
      const usageCount = (questionUsage[0]?.count ?? 0) + (sessionUsage[0]?.count ?? 0) + (answerUsage[0]?.count ?? 0);

      if (usageCount > 0) {
        await tx.update(kaigoUnits).set({
          isActive: false,
          isArchived: true,
          archivedAt: new Date(),
          archivedBy: ctx.user.id,
          updatedAt: new Date(),
        }).where(eq(kaigoUnits.id, input.id));
        return { success: true, archived: true, usageCount, warnings: [] };
      }

      await tx.delete(kaigoUnits).where(eq(kaigoUnits.id, input.id));
      return { success: true, archived: false, usageCount, warnings: [] };
    });
  }),

  audit: adminProcedure.query(async ({ ctx }) => {
    const [unmappedQuestions, mismatches, archivedMapped, unitsWithoutQuestions] = await Promise.all([
      ctx.db.select({ count: count() }).from(questions).where(sql`${questions.unitId} is null`),
      ctx.db.execute(sql`
        select q.id, q.subject_id, u.subject_id as unit_subject_id
        from questions q
        join kaigo_units u on q.unit_id = u.id
        where q.subject_id <> u.subject_id
        limit 100
      `),
      ctx.db.execute(sql`
        select q.id, q.unit_id
        from questions q
        join kaigo_units u on q.unit_id = u.id
        where u.is_archived = true
        limit 100
      `),
      ctx.db.execute(sql`
        select u.id, u.code, u.name_ja
        from kaigo_units u
        left join questions q on q.unit_id = u.id
        where q.id is null
        limit 100
      `),
    ]);

    return {
      unmappedQuestions: unmappedQuestions[0]?.count ?? 0,
      mismatches: Array.isArray(mismatches) ? mismatches : (mismatches as { rows?: unknown[] }).rows ?? [],
      archivedMapped: Array.isArray(archivedMapped) ? archivedMapped : (archivedMapped as { rows?: unknown[] }).rows ?? [],
      unitsWithoutQuestions: Array.isArray(unitsWithoutQuestions) ? unitsWithoutQuestions : (unitsWithoutQuestions as { rows?: unknown[] }).rows ?? [],
    };
  }),
});
