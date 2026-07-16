import { GetObjectCommand } from "@aws-sdk/client-s3";
import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { db } from "@/db";
import { users } from "@/db/schema/users";
import { eq } from "drizzle-orm";
import { r2, r2KeyFromUrl } from "@/lib/r2";

type ProtectedPdfRecord = {
  fileUrl: string | null;
  fileName: string | null;
  status?: string | null;
};

type ServeProtectedPdfOptions = {
  id: string;
  menuKey: string;
  rateLimitScope: string;
  loadPdf: (id: string) => Promise<ProtectedPdfRecord | null>;
  notFoundMessage: string;
  unavailableMessage: string;
  fallbackFileName: string;
  requestUrl?: string;
};

type EntitledSessionUser = {
  id: string;
  role?: string | null;
  allowedMenus?: string[] | null;
};

const pdfRequestLimits = new Map<string, { count: number; resetAt: number }>();

function checkPdfRateLimit(scope: string, userId: string): boolean {
  const now = Date.now();
  const key = `${scope}:${userId}`;
  const entry = pdfRequestLimits.get(key);

  if (!entry || now > entry.resetAt) {
    pdfRequestLimits.set(key, { count: 1, resetAt: now + 60_000 });
    return true;
  }

  if (entry.count >= 60) return false;
  entry.count++;
  return true;
}

function jsonError(message: string, status: number) {
  return NextResponse.json({ error: message }, { status });
}

async function assertMenuAccess(menuKey: string) {
  const session = await auth();
  if (!session?.user?.id) return { error: jsonError("Unauthorized", 401) };

  const sessionUser = session.user as EntitledSessionUser;
  const role = sessionUser.role;
  if (role === "admin") return { session };

  const allowedMenus = sessionUser.allowedMenus ?? [];
  if (!allowedMenus.includes(menuKey)) {
    return { error: jsonError("Forbidden", 403) };
  }

  const [user] = await db
    .select({ accessExpirationDate: users.accessExpirationDate })
    .from(users)
    .where(eq(users.id, session.user.id))
    .limit(1);

  if (user?.accessExpirationDate && new Date() > new Date(user.accessExpirationDate)) {
    return { error: jsonError("Akses telah kadaluarsa", 403) };
  }

  return { session };
}

function contentDisposition(fileName: string) {
  const encodedName = encodeURIComponent(fileName);
  return `inline; filename*=UTF-8''${encodedName}`;
}

export async function serveProtectedPdf({
  id,
  menuKey,
  rateLimitScope,
  loadPdf,
  notFoundMessage,
  unavailableMessage,
  fallbackFileName,
  requestUrl,
}: ServeProtectedPdfOptions) {
  const access = await assertMenuAccess(menuKey);
  if (access.error) return access.error;

  const userId = access.session.user.id;
  if (!checkPdfRateLimit(rateLimitScope, userId)) {
    return jsonError("Terlalu banyak permintaan", 429);
  }

  const pdf = await loadPdf(id);
  if (!pdf || (pdf.status !== undefined && pdf.status !== "published")) {
    return jsonError(notFoundMessage, 404);
  }

  if (!pdf.fileUrl) {
    return jsonError(unavailableMessage, 404);
  }

  const fileName = pdf.fileName?.trim() || fallbackFileName;
  if (pdf.fileUrl.startsWith("/") && requestUrl) {
    const response = NextResponse.redirect(new URL(pdf.fileUrl, requestUrl), 307);
    response.headers.set("Content-Disposition", contentDisposition(fileName));
    return response;
  }

  const key = r2KeyFromUrl(pdf.fileUrl);
  if (!key) {
    console.error("R2 key extraction failed for fileUrl:", pdf.fileUrl);
    return jsonError("Server configuration error", 500);
  }

  const r2Response = await r2.send(new GetObjectCommand({
    Bucket: process.env.R2_BUCKET_NAME!,
    Key: key,
  }));

  const byteArray = await r2Response.Body?.transformToByteArray();
  if (!byteArray) {
    return jsonError("File tidak dapat dibaca", 500);
  }

  return new NextResponse(Buffer.from(byteArray), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": contentDisposition(fileName),
      "Cache-Control": "private, no-store",
      "X-Frame-Options": "SAMEORIGIN",
      "Content-Security-Policy": "default-src 'none'",
      "X-Content-Type-Options": "nosniff",
      "Referrer-Policy": "no-referrer",
    },
  });
}
