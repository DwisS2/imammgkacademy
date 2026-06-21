import { NextRequest, NextResponse } from "next/server";
import { Upload } from "@aws-sdk/lib-storage";
import { randomUUID } from "crypto";
import { auth } from "@/auth";
import { r2 } from "@/lib/r2";

const MAX_SIZE = 20 * 1024 * 1024; // 20MB

export async function POST(req: NextRequest) {
  const session = await auth();
  if (!session?.user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const role = (session.user as any)?.role;
  if (role !== "admin") return NextResponse.json({ error: "Forbidden" }, { status: 403 });

  const formData = await req.formData();
  const file = formData.get("file") as File | null;

  if (!file) return NextResponse.json({ error: "No file provided" }, { status: 400 });
  if (file.type !== "application/pdf") return NextResponse.json({ error: "Hanya file PDF yang diizinkan" }, { status: 400 });
  if (file.size > MAX_SIZE) return NextResponse.json({ error: "Ukuran file maksimal 20MB" }, { status: 400 });

  const baseUrl = process.env.NEXT_PUBLIC_R2_URL;
  if (!baseUrl) return NextResponse.json({ error: "NEXT_PUBLIC_R2_URL tidak dikonfigurasi" }, { status: 500 });

  const key = `admin/attachments/${randomUUID()}.pdf`;

  // L-5: stream upload to R2 instead of buffering entire file in memory
  const upload = new Upload({
    client: r2,
    params: {
      Bucket: process.env.R2_BUCKET_NAME!,
      Key: key,
      Body: file.stream(),
      ContentType: "application/pdf",
    },
  });

  await upload.done();

  return NextResponse.json({ url: `https://${baseUrl}/${key}` });
}
