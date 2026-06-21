import { NextRequest, NextResponse } from "next/server";
import { GetObjectCommand } from "@aws-sdk/client-s3";
import { auth } from "@/auth";
import { db } from "@/db";
import { kokushiPdfs } from "@/db/schema/kokushi_pdfs";
import { users } from "@/db/schema/users";
import { eq } from "drizzle-orm";
import { r2, r2KeyFromUrl } from "@/lib/r2";

// Per-instance rate limiter: max 60 PDF requests per userId per minute
const rlMap = new Map<string, { count: number; resetAt: number }>();

function checkRateLimit(userId: string): boolean {
  const now = Date.now();
  const entry = rlMap.get(userId);
  if (!entry || now > entry.resetAt) {
    rlMap.set(userId, { count: 1, resetAt: now + 60_000 });
    return true;
  }
  if (entry.count >= 60) return false;
  entry.count++;
  return true;
}

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ pdfId: string }> }
) {
  const session = await auth();
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const userId = session.user.id!;
  const role = (session.user as any)?.role;

  if (role !== "admin") {
    const allowedMenus: string[] = (session.user as any)?.allowedMenus ?? [];
    if (!allowedMenus.includes("kokushi-navi")) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const [user] = await db
      .select({ accessExpirationDate: users.accessExpirationDate })
      .from(users)
      .where(eq(users.id, userId))
      .limit(1);

    if (user?.accessExpirationDate && new Date() > new Date(user.accessExpirationDate)) {
      return NextResponse.json({ error: "Akses telah kadaluarsa" }, { status: 403 });
    }
  }

  // H-2: rate limit
  if (!checkRateLimit(userId)) {
    return NextResponse.json({ error: "Terlalu banyak permintaan" }, { status: 429 });
  }

  const { pdfId } = await params;

  const [pdf] = await db
    .select({
      fileUrl: kokushiPdfs.fileUrl,
      fileName: kokushiPdfs.fileName,
      status: kokushiPdfs.status,
    })
    .from(kokushiPdfs)
    .where(eq(kokushiPdfs.id, pdfId))
    .limit(1);

  if (!pdf || pdf.status !== "published") {
    return NextResponse.json({ error: "Dokumen tidak ditemukan" }, { status: 404 });
  }

  if (!pdf.fileUrl) {
    return NextResponse.json({ error: "File belum tersedia" }, { status: 404 });
  }

  // L-2: validate key extraction before sending to R2
  const r2BaseUrl = process.env.NEXT_PUBLIC_R2_URL;
  if (!r2BaseUrl) {
    console.error("NEXT_PUBLIC_R2_URL is not set");
    return NextResponse.json({ error: "Server configuration error" }, { status: 500 });
  }

  const key = r2KeyFromUrl(pdf.fileUrl);
  if (!key) {
    console.error("R2 key extraction failed for fileUrl:", pdf.fileUrl);
    return NextResponse.json({ error: "Server configuration error" }, { status: 500 });
  }

  const r2Response = await r2.send(new GetObjectCommand({
    Bucket: process.env.R2_BUCKET_NAME!,
    Key: key,
  }));

  const byteArray = await r2Response.Body?.transformToByteArray();

  if (!byteArray) {
    return NextResponse.json({ error: "File tidak dapat dibaca" }, { status: 500 });
  }

  // L-1: RFC 5987 encoded filename
  const encodedName = encodeURIComponent(pdf.fileName);

  return new NextResponse(Buffer.from(byteArray), {
    headers: {
      "Content-Type": "application/pdf",
      // L-1: RFC 5987 encoding for non-ASCII filenames
      "Content-Disposition": `inline; filename*=UTF-8''${encodedName}`,
      "Cache-Control": "private, no-store",
      "X-Frame-Options": "SAMEORIGIN",
      // H-1: prevent script execution & exfiltration from the PDF response
      "Content-Security-Policy": "default-src 'none'",
      "X-Content-Type-Options": "nosniff",
      "Referrer-Policy": "no-referrer",
    },
  });
}
