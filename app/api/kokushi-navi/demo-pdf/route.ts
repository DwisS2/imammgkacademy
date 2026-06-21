import { NextResponse } from "next/server";
import { auth } from "@/auth";

export async function GET() {
  const session = await auth();
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const role = (session.user as any)?.role;
  const allowedMenus: string[] = (session.user as any)?.allowedMenus ?? [];
  if (role !== "admin" && !allowedMenus.includes("kokushi-navi")) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const res = await fetch(
    "https://mozilla.github.io/pdf.js/web/compressed.tracemonkey-pldi-09.pdf",
    { next: { revalidate: 86400 } }
  );

  if (!res.ok) {
    return NextResponse.json({ error: "Demo PDF tidak tersedia" }, { status: 502 });
  }

  const buffer = await res.arrayBuffer();

  return new NextResponse(buffer, {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": "inline; filename=\"demo-materi.pdf\"",
      "Cache-Control": "private, max-age=86400",
      "X-Frame-Options": "SAMEORIGIN",
    },
  });
}
