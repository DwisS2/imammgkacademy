import { NextRequest } from "next/server";
import { db } from "@/db";
import { kokushiPdfs } from "@/db/schema/kokushi_pdfs";
import { eq } from "drizzle-orm";
import { serveProtectedPdf } from "@/lib/protected-pdf";

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ pdfId: string }> }
) {
  const { pdfId } = await params;
  return serveProtectedPdf({
    id: pdfId,
    menuKey: "kokushi-navi",
    rateLimitScope: "kokushi-pdf",
    notFoundMessage: "Dokumen tidak ditemukan",
    unavailableMessage: "File belum tersedia",
    fallbackFileName: "materi.pdf",
    requestUrl: req.url,
    loadPdf: async (id) => {
      const [pdf] = await db
        .select({
          fileUrl: kokushiPdfs.fileUrl,
          fileName: kokushiPdfs.fileName,
          status: kokushiPdfs.status,
        })
        .from(kokushiPdfs)
        .where(eq(kokushiPdfs.id, id))
        .limit(1);

      return pdf ?? null;
    },
  });
}
