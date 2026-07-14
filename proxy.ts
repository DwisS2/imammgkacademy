import NextAuth from "next-auth";
import { authConfig } from "./auth.config";

const { auth } = NextAuth(authConfig);

export default auth((req) => {
  const isLoggedIn = !!req.auth;
  const { nextUrl } = req;
  
  const isProtectedRoute = nextUrl.pathname.startsWith("/profile") ||
                           nextUrl.pathname.startsWith("/dashboard");
  const isAdminRoute = nextUrl.pathname.startsWith("/admin");
  const isJlptExamRoute = nextUrl.pathname.startsWith("/jlpt-exam");
  const sessionUser = req.auth?.user as { role?: string; allowedMenus?: string[] } | undefined;

  if (isAdminRoute) {
    if (!isLoggedIn) {
      return Response.redirect(new URL("/login", nextUrl));
    }
    const role = sessionUser?.role;
    if (role !== "admin") {
      return Response.redirect(new URL("/", nextUrl));
    }
  }

  if (isProtectedRoute && !isLoggedIn) {
    return Response.redirect(new URL("/login", nextUrl));
  }

  if (isJlptExamRoute) {
    if (!isLoggedIn) return Response.redirect(new URL("/login", nextUrl));
    const user = sessionUser;
    if (user?.role !== "admin" && !(user?.allowedMenus ?? []).includes("practice-test")) {
      return Response.redirect(new URL("/access-denied", nextUrl));
    }
  }
  
  if ((nextUrl.pathname === "/login" || nextUrl.pathname === "/register") && isLoggedIn) {
    return Response.redirect(new URL("/", nextUrl));
  }
});

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico|images|logo.jpeg|mascot_cheerleader.webp|kuromoji-dict).*)"],
};
