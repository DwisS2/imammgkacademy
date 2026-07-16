import { router, adminProcedure } from "../trpc";
import { kokushiSubjects } from "@/db/schema/kokushi_subjects";
import { kokushiPdfs } from "@/db/schema/kokushi_pdfs";
import { eq, asc, and, sql } from "drizzle-orm";
import { getTableColumns } from "drizzle-orm";
import { z } from "zod";
import { TRPCError } from "@trpc/server";
import { deleteR2Objects } from "@/lib/r2";
import type { ColorKey } from "@/lib/kokushi-navi/colors";

// H-4: validate colorKey against allowed values
const COLOR_KEYS: [ColorKey, ...ColorKey[]] = [
  "orange", "violet", "pink", "emerald", "blue",
  "amber", "red", "cyan", "lime", "yellow",
  "purple", "teal", "rose",
];

// H-4: SVG path d-attribute characters only
const ICON_PATH_REGEX = /^[MmZzLlHhVvCcSsQqTtAae0-9.,\s\-]+$/;

export const adminKokushiRouter = router({

  // ── Subjects ──────────────────────────────────────────────────────────────

  // M-6: single LEFT JOIN instead of 2 queries + in-memory join
  listSubjects: adminProcedure.query(async ({ ctx }) => {
    const rows = await ctx.db
      .select({
        ...getTableColumns(kokushiSubjects),
        pdfCount: sql<number>`COUNT(${kokushiPdfs.id})::int`,
      })
      .from(kokushiSubjects)
      .leftJoin(kokushiPdfs, eq(kokushiPdfs.subjectId, kokushiSubjects.id))
      .groupBy(kokushiSubjects.id)
      .orderBy(asc(kokushiSubjects.orderIndex), asc(kokushiSubjects.createdAt));

    return rows;
  }),

  createSubject: adminProcedure
    .input(z.object({
      name: z.string().min(1).max(200),
      nameId: z.string().min(1).max(200),
      description: z.string().max(1000).optional(),
      colorKey: z.enum(COLOR_KEYS).default("orange"),
      iconPath: z.string().min(1).regex(ICON_PATH_REGEX, "iconPath harus berupa SVG path d-attribute"),
      orderIndex: z.number().int().default(0),
      status: z.enum(["draft", "published"]).default("draft"),
    }))
    .mutation(async ({ ctx, input }) => {
      const [subject] = await ctx.db
        .insert(kokushiSubjects)
        .values({
          name: input.name,
          nameId: input.nameId,
          description: input.description ?? null,
          colorKey: input.colorKey,
          iconPath: input.iconPath,
          orderIndex: input.orderIndex,
          status: input.status,
        })
        .returning();
      return subject;
    }),

  updateSubject: adminProcedure
    .input(z.object({
      id: z.string().uuid(),
      name: z.string().min(1).max(200).optional(),
      nameId: z.string().min(1).max(200).optional(),
      description: z.string().max(1000).nullable().optional(),
      colorKey: z.enum(COLOR_KEYS).optional(),
      iconPath: z.string().regex(ICON_PATH_REGEX, "iconPath harus berupa SVG path d-attribute").optional(),
      orderIndex: z.number().int().optional(),
      status: z.enum(["draft", "published"]).optional(),
    }))
    .mutation(async ({ ctx, input }) => {
      const { id, ...data } = input;
      const patch: Record<string, unknown> = { updatedAt: new Date() };
      if (data.name !== undefined) patch.name = data.name;
      if (data.nameId !== undefined) patch.nameId = data.nameId;
      if (data.description !== undefined) patch.description = data.description;
      if (data.colorKey !== undefined) patch.colorKey = data.colorKey;
      if (data.iconPath !== undefined) patch.iconPath = data.iconPath;
      if (data.orderIndex !== undefined) patch.orderIndex = data.orderIndex;
      if (data.status !== undefined) patch.status = data.status;

      const [updated] = await ctx.db
        .update(kokushiSubjects)
        .set(patch)
        .where(eq(kokushiSubjects.id, id))
        .returning();

      if (!updated) throw new TRPCError({ code: "NOT_FOUND", message: "Bidang tidak ditemukan" });
      return updated;
    }),

  // H-3: delete R2 files before removing DB rows
  deleteSubject: adminProcedure
    .input(z.object({ id: z.string().uuid() }))
    .mutation(async ({ ctx, input }) => {
      const pdfs = await ctx.db
        .select({ fileUrl: kokushiPdfs.fileUrl })
        .from(kokushiPdfs)
        .where(and(
          eq(kokushiPdfs.subjectId, input.id),
          sql`${kokushiPdfs.fileUrl} != ''`
        ));

      if (pdfs.length > 0) {
        try {
          await deleteR2Objects(pdfs.map((p) => p.fileUrl));
        } catch (err) {
          console.error("deleteSubject: R2 cleanup failed (DB delete will still proceed):", err);
        }
      }

      await ctx.db.delete(kokushiSubjects).where(eq(kokushiSubjects.id, input.id));
      return { success: true };
    }),

  // M-2: wrap reorder in transaction
  reorderSubjects: adminProcedure
    .input(z.array(z.object({ id: z.string().uuid(), orderIndex: z.number().int() })))
    .mutation(async ({ ctx, input }) => {
      await ctx.db.transaction(async (tx) => {
        for (const { id, orderIndex } of input) {
          await tx
            .update(kokushiSubjects)
            .set({ orderIndex, updatedAt: new Date() })
            .where(eq(kokushiSubjects.id, id));
        }
      });
      return { success: true };
    }),

  // ── PDFs ──────────────────────────────────────────────────────────────────

  listPdfs: adminProcedure
    .input(z.object({ subjectId: z.string().uuid() }))
    .query(async ({ ctx, input }) => {
      const [subject] = await ctx.db
        .select()
        .from(kokushiSubjects)
        .where(eq(kokushiSubjects.id, input.subjectId))
        .limit(1);

      if (!subject) throw new TRPCError({ code: "NOT_FOUND", message: "Bidang tidak ditemukan" });

      const pdfs = await ctx.db
        .select()
        .from(kokushiPdfs)
        .where(eq(kokushiPdfs.subjectId, input.subjectId))
        .orderBy(asc(kokushiPdfs.orderIndex), asc(kokushiPdfs.createdAt));

      return { subject, pdfs };
    }),

  createPdf: adminProcedure
    .input(z.object({
      subjectId: z.string().uuid(),
      title: z.string().min(1).max(300),
      titleId: z.string().min(1).max(300),
      description: z.string().max(1000).optional(),
      fileUrl: z.string().url(),
      fileName: z.string().min(1).max(300),
      pageCount: z.number().int().positive().optional(),
      orderIndex: z.number().int().default(0),
      status: z.enum(["draft", "published"]).default("draft"),
    }))
    .mutation(async ({ ctx, input }) => {
      const [pdf] = await ctx.db
        .insert(kokushiPdfs)
        .values({
          subjectId: input.subjectId,
          title: input.title,
          titleId: input.titleId,
          description: input.description ?? null,
          fileUrl: input.fileUrl,
          fileName: input.fileName,
          pageCount: input.pageCount ?? null,
          pageCountSource: input.pageCount ? "admin" : "unknown",
          pageCountVerifiedAt: null,
          pageCountMismatch: false,
          orderIndex: input.orderIndex,
          status: input.status,
        })
        .returning();
      return pdf;
    }),

  updatePdf: adminProcedure
    .input(z.object({
      id: z.string().uuid(),
      title: z.string().min(1).max(300).optional(),
      titleId: z.string().min(1).max(300).optional(),
      description: z.string().max(1000).nullable().optional(),
      fileUrl: z.string().url().optional(),
      fileName: z.string().max(300).optional(),
      pageCount: z.number().int().positive().nullable().optional(),
      orderIndex: z.number().int().optional(),
      status: z.enum(["draft", "published"]).optional(),
    }))
    .mutation(async ({ ctx, input }) => {
      const { id, ...data } = input;
      const patch: Record<string, unknown> = { updatedAt: new Date() };
      if (data.title !== undefined) patch.title = data.title;
      if (data.titleId !== undefined) patch.titleId = data.titleId;
      if (data.description !== undefined) patch.description = data.description;
      if (data.fileUrl !== undefined) patch.fileUrl = data.fileUrl;
      if (data.fileName !== undefined) patch.fileName = data.fileName;
      if (data.pageCount !== undefined) {
        patch.pageCount = data.pageCount;
        patch.pageCountSource = data.pageCount == null ? "unknown" : "admin";
        patch.pageCountVerifiedAt = null;
        patch.pageCountMismatch = false;
      }
      if (data.orderIndex !== undefined) patch.orderIndex = data.orderIndex;
      if (data.status !== undefined) patch.status = data.status;

      const [updated] = await ctx.db
        .update(kokushiPdfs)
        .set(patch)
        .where(eq(kokushiPdfs.id, id))
        .returning();

      if (!updated) throw new TRPCError({ code: "NOT_FOUND", message: "Dokumen tidak ditemukan" });
      return updated;
    }),

  // H-3: delete R2 file before removing DB row
  deletePdf: adminProcedure
    .input(z.object({ id: z.string().uuid() }))
    .mutation(async ({ ctx, input }) => {
      const [pdf] = await ctx.db
        .select({ fileUrl: kokushiPdfs.fileUrl })
        .from(kokushiPdfs)
        .where(eq(kokushiPdfs.id, input.id))
        .limit(1);

      if (pdf?.fileUrl) {
        try {
          await deleteR2Objects([pdf.fileUrl]);
        } catch (err) {
          console.error("deletePdf: R2 cleanup failed (DB delete will still proceed):", err);
        }
      }

      await ctx.db.delete(kokushiPdfs).where(eq(kokushiPdfs.id, input.id));
      return { success: true };
    }),

  // M-2: wrap reorder in transaction
  reorderPdfs: adminProcedure
    .input(z.array(z.object({ id: z.string().uuid(), orderIndex: z.number().int() })))
    .mutation(async ({ ctx, input }) => {
      await ctx.db.transaction(async (tx) => {
        for (const { id, orderIndex } of input) {
          await tx
            .update(kokushiPdfs)
            .set({ orderIndex, updatedAt: new Date() })
            .where(eq(kokushiPdfs.id, id));
        }
      });
      return { success: true };
    }),
});
