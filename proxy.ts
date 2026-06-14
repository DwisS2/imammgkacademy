import NextAuth from "next-auth";
import { authConfig } from "./auth.config";

const { auth } = NextAuth(authConfig);

export default auth((req) => {
  const isLoggedIn = !!req.auth;
  const { nextUrl } = req;
  
  const isProtectedRoute = nextUrl.pathname.startsWith("/kaigofukushi-tryout") ||
                           nextUrl.pathname.startsWith("/practice-test") ||
                           nextUrl.pathname.startsWith("/flashcard") ||
                           nextUrl.pathname.startsWith("/jlpt") ||
                           nextUrl.pathname.startsWith("/mogi") ||
                           nextUrl.pathname.startsWith("/profile") ||
                           nextUrl.pathname.startsWith("/dashboard");
  const isAdminRoute = nextUrl.pathname.startsWith("/admin");

  if (isAdminRoute) {
    if (!isLoggedIn) {
      return Response.redirect(new URL("/login", nextUrl));
    }
    const role = (req.auth?.user as any)?.role;
    if (role !== "admin") {
      return Response.redirect(new URL("/", nextUrl));
    }
  }

  if (isProtectedRoute && !isLoggedIn) {
    return Response.redirect(new URL("/login", nextUrl));
  }
  
  if ((nextUrl.pathname === "/login" || nextUrl.pathname === "/register") && isLoggedIn) {
    return Response.redirect(new URL("/", nextUrl));
  }
});

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico|images|logo.jpeg|mascot_cheerleader.png|kuromoji-dict).*)"],
};
