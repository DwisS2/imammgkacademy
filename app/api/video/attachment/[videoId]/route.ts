import { NextRequest } from "next/server";
import { db } from "@/db";
import { videos } from "@/db/schema/videos";
import { eq } from "drizzle-orm";
import { serveProtectedPdf } from "@/lib/protected-pdf";

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ videoId: string }> }
) {
  const { videoId } = await params;
  return serveProtectedPdf({
    id: videoId,
    menuKey: "video-learning",
    rateLimitScope: "video-attachment",
    notFoundMessage: "Attachment tidak ditemukan",
    unavailableMessage: "Attachment tidak ditemukan",
    fallbackFileName: "materi.pdf",
    requestUrl: req.url,
    loadPdf: async (id) => {
      const [video] = await db
        .select({
          fileUrl: videos.attachmentUrl,
          fileName: videos.attachmentName,
        })
        .from(videos)
        .where(eq(videos.id, id))
        .limit(1);

      return video ?? null;
    },
  });
}
