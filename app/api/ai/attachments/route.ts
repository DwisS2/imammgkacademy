import { randomUUID } from "node:crypto";
import { PutObjectCommand } from "@aws-sdk/client-s3";
import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { db } from "@/db";
import { r2 } from "@/lib/r2";
import { AI_ACCESS_REQUIRED, resolveAiTutorAccess } from "@/lib/ai/entitlements";

export const runtime = "nodejs";

const allowedTypes = new Set(["image/jpeg", "image/png", "image/webp"]);
const maxBytes = 5 * 1024 * 1024;

export async function POST(request: Request) {
  const session = await auth();
  const userId = session?.user?.id;
  if (!userId) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  if (!(await resolveAiTutorAccess(db, userId))) return NextResponse.json({ error: AI_ACCESS_REQUIRED }, { status: 403 });

  const form = await request.formData();
  const file = form.get("file");
  if (!(file instanceof File)) return NextResponse.json({ error: "file_required" }, { status: 400 });
  if (!allowedTypes.has(file.type)) return NextResponse.json({ error: "unsupported_image_type" }, { status: 415 });
  if (file.size > maxBytes) return NextResponse.json({ error: "image_too_large" }, { status: 413 });

  const extension = file.type === "image/jpeg" ? "jpg" : file.type.slice("image/".length);
  const attachmentId = `${userId}/${randomUUID()}.${extension}`;
  await r2.send(new PutObjectCommand({
    Bucket: process.env.R2_BUCKET_NAME!,
    Key: `ai/attachments/${attachmentId}`,
    Body: Buffer.from(await file.arrayBuffer()),
    ContentType: file.type,
    Metadata: { userId, purpose: "tutor-ai" },
  }));

  return NextResponse.json({ attachmentId: `ai/attachments/${attachmentId}` }, { headers: { "Cache-Control": "private, no-store" } });
}
