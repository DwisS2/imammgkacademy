import type { NextAuthConfig } from "next-auth";

export const authConfig = {
  pages: {
    signIn: "/login",
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.email = user.email;
        token.name = user.name;
        token.role = (user as any).role;
        token.allowedMenus = (user as any).allowedMenus;
      }
      return token;
    },
    async session({ session, token }) {
      if (token && session.user) {
        session.user.id = token.id as string;
        session.user.email = token.email as string;
        session.user.name = token.name as string;
        (session.user as any).role = token.role as string;
        (session.user as any).allowedMenus = token.allowedMenus as string[];
      }
      return session;
    },
  },
  session: {
    strategy: "jwt",
  },
  providers: [], // Providers are populated in auth.ts
} satisfies NextAuthConfig;
