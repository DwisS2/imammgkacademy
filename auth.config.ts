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
        token.role = user.role;
        token.allowedMenus = user.allowedMenus;
        token.studentPermissions = user.studentPermissions;
        token.accessExpirationDate = user.accessExpirationDate;
      }
      return token;
    },
    async session({ session, token }) {
      if (token && session.user) {
        session.user.id = token.id as string;
        session.user.email = token.email as string;
        session.user.name = token.name as string;
        session.user.role = typeof token.role === "string" ? token.role : undefined;
        session.user.allowedMenus = Array.isArray(token.allowedMenus) && token.allowedMenus.every((menu) => typeof menu === "string") ? token.allowedMenus : undefined;
        session.user.studentPermissions = token.studentPermissions && typeof token.studentPermissions === "object" ? token.studentPermissions as { aiTutor: boolean } : { aiTutor: false };
        session.user.accessExpirationDate = typeof token.accessExpirationDate === "string" || token.accessExpirationDate instanceof Date ? token.accessExpirationDate : null;
      }
      return session;
    },
  },
  session: {
    strategy: "jwt",
  },
  providers: [], // Providers are populated in auth.ts
} satisfies NextAuthConfig;
