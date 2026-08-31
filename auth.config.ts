import type { NextAuthConfig } from "next-auth";
import { db } from "@/db";
import { users } from "@/db/schema/users";
import { eq } from "drizzle-orm";
import { isSessionStillActive } from "@/lib/auth/session-policy";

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
        token.sessionId = user.sessionId;
      }

      const tokenId = typeof token.id === "string" ? token.id : null;
      const tokenSessionId = typeof token.sessionId === "string" ? token.sessionId : null;

      if (tokenId && token.role !== "admin") {
        if (!tokenSessionId) return null;

        const [currentUser] = await db
          .select({ role: users.role, activeSessionId: users.activeSessionId })
          .from(users)
          .where(eq(users.id, tokenId))
          .limit(1);

        if (!currentUser || !isSessionStillActive({
          role: currentUser.role,
          sessionId: tokenSessionId,
          activeSessionId: currentUser.activeSessionId,
        })) {
          return null;
        }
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
