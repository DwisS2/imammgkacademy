import { router, publicProcedure, protectedProcedure } from "../trpc";
import { db } from "@/db";
import { users } from "@/db/schema/users";
import { eq } from "drizzle-orm";
import { TRPCError } from "@trpc/server";
import { z } from "zod";
import bcrypt from "bcryptjs";

export const authRouter = router({
  register: publicProcedure
    .input(
      z.object({
        name: z.string().min(2, "Nama minimal 2 karakter"),
        email: z.string().email("Format email tidak valid"),
        password: z.string().min(6, "Password minimal 6 karakter"),
        phone: z.string().optional(),
        gender: z.string().optional(),
      })
    )
    .mutation(async () => {
      throw new TRPCError({
        code: "FORBIDDEN",
        message: "Registrasi mandiri dinonaktifkan. Silakan hubungi Administrator.",
      });
    }),

  changePassword: protectedProcedure
    .input(
      z.object({
        currentPassword: z.string().min(1, "Kata sandi saat ini wajib diisi"),
        newPassword: z.string().min(6, "Kata sandi baru minimal 6 karakter"),
      })
    )
    .mutation(async ({ input, ctx }) => {
      const userId = ctx.user.id;

      // Find user in PostgreSQL
      const result = await db.select().from(users).where(eq(users.id, userId)).limit(1);
      const user = result[0];
      if (!user) {
        throw new TRPCError({
          code: "NOT_FOUND",
          message: "Pengguna tidak ditemukan",
        });
      }

      // Verify current password matches the hashed password in db
      const passwordMatch = await bcrypt.compare(input.currentPassword, user.passwordHash);
      if (!passwordMatch) {
        throw new TRPCError({
          code: "BAD_REQUEST",
          message: "Kata sandi saat ini salah",
        });
      }

      // Hash the new password
      const hashedNewPassword = await bcrypt.hash(input.newPassword, 10);

      // Update password hash in db
      await db
        .update(users)
        .set({ passwordHash: hashedNewPassword })
        .where(eq(users.id, userId));

      return {
        success: true,
        message: "Kata sandi berhasil diperbarui",
      };
    }),
});

