import { NextRequest, NextResponse } from "next/server";
import { S3Client, GetObjectCommand } from "@aws-sdk/client-s3";
import { auth } from "@/auth";
import { db } from "@/db";
import { videos } from "@/db/schema/videos";
import { users } from "@/db/schema/users";
import { eq } from "drizzle-orm";

const r2 = new S3Client({
  region: "auto",
  endpoint: `https://${process.env.R2_ACCOUNT_ID}.r2.cloudflarestorage.com`,
  credentials: {
    accessKeyId: process.env.R2_ACCESS_KEY_ID!,
    secretAccessKey: process.env.R2_SECRET_ACCESS_KEY!,
  },
});

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ videoId: string }> }
) {
  const session = await auth();
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const role = (session.user as any)?.role;
  if (role !== "admin") {
    const allowedMenus: string[] = (session.user as any)?.allowedMenus ?? [];
    if (!allowedMenus.includes("video-learning")) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const [user] = await db
      .select({ accessExpirationDate: users.accessExpirationDate })
      .from(users)
      .where(eq(users.id, session.user.id))
      .limit(1);

    if (user?.accessExpirationDate && new Date() > new Date(user.accessExpirationDate)) {
      return NextResponse.json({ error: "Akses telah kadaluarsa" }, { status: 403 });
    }
  }

  const { videoId } = await params;

  const [video] = await db
    .select({ attachmentUrl: videos.attachmentUrl, attachmentName: videos.attachmentName })
    .from(videos)
    .where(eq(videos.id, videoId))
    .limit(1);

  if (!video?.attachmentUrl) {
    return NextResponse.json({ error: "Attachment tidak ditemukan" }, { status: 404 });
  }

  const r2BaseUrl = process.env.NEXT_PUBLIC_R2_URL ?? "";
  const key = video.attachmentUrl.replace(`https://${r2BaseUrl}/`, "");

  const command = new GetObjectCommand({
    Bucket: process.env.R2_BUCKET_NAME!,
    Key: key,
  });

  const r2Response = await r2.send(command);
  const byteArray = await r2Response.Body?.transformToByteArray();

  if (!byteArray) {
    return NextResponse.json({ error: "File tidak dapat dibaca" }, { status: 500 });
  }

  return new NextResponse(Buffer.from(byteArray), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `inline; filename="${video.attachmentName ?? "materi.pdf"}"`,
      "Cache-Control": "private, no-store",
      "X-Frame-Options": "SAMEORIGIN",
    },
  });
}
