import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { authConfig } from "./auth.config";
import { db } from "@/db";
import { users } from "@/db/schema/users";
import { eq } from "drizzle-orm";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { randomUUID } from "node:crypto";

export const { auth, signIn, signOut, handlers } = NextAuth({
  ...authConfig,
  providers: [
    Credentials({
      name: "credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        const parsedCredentials = z
          .object({ email: z.string().email(), password: z.string().min(6) })
          .safeParse(credentials);

        if (!parsedCredentials.success) {
          return null;
        }

        const { email, password } = parsedCredentials.data;
        
        // Find user by email in PostgreSQL
        const result = await db.select().from(users).where(eq(users.email, email)).limit(1);
        const user = result[0];
        if (!user) return null;

        // Verify password
        const passwordMatch = await bcrypt.compare(password, user.passwordHash);
        if (!passwordMatch) return null;

        const sessionId = user.role === "admin" ? undefined : randomUUID();
        if (sessionId) {
          await db
            .update(users)
            .set({ activeSessionId: sessionId })
            .where(eq(users.id, user.id));
        }

        return {
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role,
          allowedMenus: user.allowedMenus,
          studentPermissions: user.studentPermissions,
          accessExpirationDate: user.accessExpirationDate,
          sessionId,
        };
      },
    }),
  ],
});
