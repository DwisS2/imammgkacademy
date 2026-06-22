import { NextRequest, NextResponse } from "next/server";
import { PutObjectCommand } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import { randomUUID } from "crypto";
import { auth } from "@/auth";
import { r2 } from "@/lib/r2";

const MAX_SIZE = 20 * 1024 * 1024; // 20MB

export async function POST(req: NextRequest) {
  const session = await auth();
  if (!session?.user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const role = (session.user as any)?.role;
  if (role !== "admin") return NextResponse.json({ error: "Forbidden" }, { status: 403 });

  const { size, folder = "admin/attachments" } = await req.json() as { size: number; folder?: string };

  if (!size || size > MAX_SIZE) {
    return NextResponse.json({ error: "Ukuran file maksimal 20MB" }, { status: 400 });
  }

  const baseUrl = process.env.NEXT_PUBLIC_R2_URL;
  if (!baseUrl) return NextResponse.json({ error: "NEXT_PUBLIC_R2_URL tidak dikonfigurasi" }, { status: 500 });

  const key = `${folder}/${randomUUID()}.pdf`;

  const signedUrl = await getSignedUrl(
    r2,
    new PutObjectCommand({
      Bucket: process.env.R2_BUCKET_NAME!,
      Key: key,
      ContentType: "application/pdf",
    }),
    { expiresIn: 300 } // 5 minutes
  );

  return NextResponse.json({
    uploadUrl: signedUrl,
    publicUrl: `https://${baseUrl}/${key}`,
  });
}
