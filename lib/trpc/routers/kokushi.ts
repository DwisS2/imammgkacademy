import { router, publicProcedure, kokushiActiveProcedure } from "../trpc";
import { kokushiSubjects } from "@/db/schema/kokushi_subjects";
import { kokushiPdfs } from "@/db/schema/kokushi_pdfs";
import { eq, asc, and, count, sql } from "drizzle-orm";
import { getTableColumns } from "drizzle-orm";
import { z } from "zod";
import { TRPCError } from "@trpc/server";

// Columns returned to client — fileUrl excluded (M-4), hasFile derived instead
const PDF_COLS = {
  id: kokushiPdfs.id,
  subjectId: kokushiPdfs.subjectId,
  title: kokushiPdfs.title,
  titleId: kokushiPdfs.titleId,
  description: kokushiPdfs.description,
  pageCount: kokushiPdfs.pageCount,
  orderIndex: kokushiPdfs.orderIndex,
  status: kokushiPdfs.status,
  hasFile: sql<boolean>`(${kokushiPdfs.fileUrl} != '')`,
  createdAt: kokushiPdfs.createdAt,
  updatedAt: kokushiPdfs.updatedAt,
};

export const kokushiRouter = router({
  // M-6: single LEFT JOIN query instead of 2 queries + in-memory join
  listSubjects: kokushiActiveProcedure.query(async ({ ctx }) => {
    const rows = await ctx.db
      .select({
        ...getTableColumns(kokushiSubjects),
        pdfCount: sql<number>`COUNT(${kokushiPdfs.id})::int`,
      })
      .from(kokushiSubjects)
      .leftJoin(
        kokushiPdfs,
        and(
          eq(kokushiPdfs.subjectId, kokushiSubjects.id),
          eq(kokushiPdfs.status, "published")
        )
      )
      .where(eq(kokushiSubjects.status, "published"))
      .groupBy(kokushiSubjects.id)
      .orderBy(asc(kokushiSubjects.orderIndex), asc(kokushiSubjects.createdAt));

    return rows;
  }),

  getSubject: kokushiActiveProcedure
    .input(z.object({ subjectId: z.string().uuid() }))
    .query(async ({ ctx, input }) => {
      const [subject] = await ctx.db
        .select()
        .from(kokushiSubjects)
        .where(eq(kokushiSubjects.id, input.subjectId))
        .limit(1);

      if (!subject || subject.status !== "published") {
        throw new TRPCError({ code: "NOT_FOUND", message: "Bidang tidak ditemukan" });
      }

      // M-3: filter published in SQL; M-4: exclude fileUrl
      const pdfs = await ctx.db
        .select(PDF_COLS)
        .from(kokushiPdfs)
        .where(and(
          eq(kokushiPdfs.subjectId, input.subjectId),
          eq(kokushiPdfs.status, "published")
        ))
        .orderBy(asc(kokushiPdfs.orderIndex), asc(kokushiPdfs.createdAt));

      return { ...subject, pdfs };
    }),

  // M-4: fileUrl excluded from response — access PDFs via proxy only
  getPdf: kokushiActiveProcedure
    .input(z.object({ pdfId: z.string().uuid() }))
    .query(async ({ ctx, input }) => {
      const [pdf] = await ctx.db
        .select(PDF_COLS)
        .from(kokushiPdfs)
        .where(eq(kokushiPdfs.id, input.pdfId))
        .limit(1);

      if (!pdf || pdf.status !== "published") {
        throw new TRPCError({ code: "NOT_FOUND", message: "Dokumen tidak ditemukan" });
      }

      return pdf;
    }),

  guestListSubjects: publicProcedure.query(async ({ ctx }) => {
    const rows = await ctx.db
      .select({
        ...getTableColumns(kokushiSubjects),
        pdfCount: sql<number>`COUNT(${kokushiPdfs.id})::int`,
      })
      .from(kokushiSubjects)
      .leftJoin(
        kokushiPdfs,
        and(
          eq(kokushiPdfs.subjectId, kokushiSubjects.id),
          eq(kokushiPdfs.status, "published")
        )
      )
      .where(eq(kokushiSubjects.status, "published"))
      .groupBy(kokushiSubjects.id)
      .orderBy(asc(kokushiSubjects.orderIndex), asc(kokushiSubjects.createdAt));

    return rows;
  }),

  guestGetSubject: publicProcedure
    .input(z.object({ subjectId: z.string().uuid() }))
    .query(async ({ ctx, input }) => {
      const [subject] = await ctx.db
        .select()
        .from(kokushiSubjects)
        .where(eq(kokushiSubjects.id, input.subjectId))
        .limit(1);

      if (!subject || subject.status !== "published") {
        throw new TRPCError({ code: "NOT_FOUND", message: "Bidang tidak ditemukan" });
      }

      const pdfs = await ctx.db
        .select(PDF_COLS)
        .from(kokushiPdfs)
        .where(and(
          eq(kokushiPdfs.subjectId, input.subjectId),
          eq(kokushiPdfs.status, "published")
        ))
        .orderBy(asc(kokushiPdfs.orderIndex), asc(kokushiPdfs.createdAt));

      return { ...subject, pdfs };
    }),
});
