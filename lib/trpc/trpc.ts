import { initTRPC, TRPCError } from "@trpc/server";
import { type Context } from "./context";
import { users } from "@/db/schema/users";
import { eq } from "drizzle-orm";

const t = initTRPC.context<Context>().create();

export const router = t.router;
export const publicProcedure = t.procedure;
export const middleware = t.middleware;

const isAuthed = middleware(({ next, ctx }) => {
  if (!ctx.session?.user) {
    throw new TRPCError({
      code: "UNAUTHORIZED",
      message: "Anda harus login terlebih dahulu",
    });
  }
  
  return next({
    ctx: {
      session: ctx.session,
      user: ctx.session.user,
    },
  });
});

const isAdmin = middleware(({ next, ctx }) => {
  if (!ctx.session?.user) {
    throw new TRPCError({
      code: "UNAUTHORIZED",
      message: "Anda harus login terlebih dahulu",
    });
  }

  const role = ctx.session.user.role;
  if (role !== "admin") {
    throw new TRPCError({
      code: "FORBIDDEN",
      message: "Anda tidak memiliki akses ke fitur ini",
    });
  }

  return next({
    ctx: {
      session: ctx.session,
      user: ctx.session.user,
    },
  });
});

const isActive = middleware(async ({ next, ctx }) => {
  if (!ctx.session?.user) {
    throw new TRPCError({
      code: "UNAUTHORIZED",
      message: "Anda harus login terlebih dahulu",
    });
  }

  const role = ctx.session.user.role;
  if (role === "admin") {
    return next({
      ctx: {
        session: ctx.session,
        user: ctx.session.user,
      },
    });
  }

  const userId = ctx.session.user.id;
  const result = await ctx.db
    .select({ accessExpirationDate: users.accessExpirationDate })
    .from(users)
    .where(eq(users.id, userId))
    .limit(1);

  const user = result[0];
  if (!user) {
    throw new TRPCError({
      code: "NOT_FOUND",
      message: "User tidak ditemukan",
    });
  }

  if (user.accessExpirationDate && new Date() > new Date(user.accessExpirationDate)) {
    throw new TRPCError({
      code: "FORBIDDEN",
      message: "Masa aktif akses belajar Anda telah berakhir. Silakan hubungi Administrator untuk memperpanjang.",
    });
  }

  return next({
    ctx: {
      session: ctx.session,
      user: ctx.session.user,
    },
  });
});

function makeMenuMiddleware(menuKey: string) {
  return middleware(async ({ next, ctx }) => {
    if (!ctx.session?.user) {
      throw new TRPCError({ code: "UNAUTHORIZED", message: "Anda harus login terlebih dahulu" });
    }

    const role = ctx.session.user.role;
    if (role === "admin") {
      return next({ ctx: { session: ctx.session, user: ctx.session.user } });
    }

    const userId = ctx.session.user.id;
    const result = await ctx.db
      .select({ accessExpirationDate: users.accessExpirationDate, allowedMenus: users.allowedMenus })
      .from(users)
      .where(eq(users.id, userId))
      .limit(1);

    const user = result[0];
    if (!user) {
      throw new TRPCError({ code: "NOT_FOUND", message: "User tidak ditemukan" });
    }

    // Menu access is read from the database so an admin revocation takes
    // effect immediately instead of waiting for a stale JWT to expire.
    if (!user.allowedMenus.includes(menuKey)) {
      throw new TRPCError({ code: "FORBIDDEN", message: "Anda tidak memiliki akses ke fitur ini" });
    }

    if (user.accessExpirationDate && new Date() > new Date(user.accessExpirationDate)) {
      throw new TRPCError({
        code: "FORBIDDEN",
        message: "Masa aktif akses belajar Anda telah berakhir. Silakan hubungi Administrator untuk memperpanjang.",
      });
    }

    return next({ ctx: { session: ctx.session, user: ctx.session.user } });
  });
}

export const protectedProcedure = t.procedure.use(isAuthed);
export const activeProcedure = t.procedure.use(isActive);
export const adminProcedure = t.procedure.use(isAdmin);
export const kaigoActiveProcedure = t.procedure.use(makeMenuMiddleware("kaigofukushi-tryout"));
export const videoActiveProcedure = t.procedure.use(makeMenuMiddleware("video-learning"));
export const mogiActiveProcedure = t.procedure.use(makeMenuMiddleware("kaigofukushi-mogi"));
export const jlptActiveProcedure = t.procedure.use(makeMenuMiddleware("practice-test"));
export const kokushiActiveProcedure = t.procedure.use(makeMenuMiddleware("kokushi-navi"));
export const theoryActiveProcedure = t.procedure.use(makeMenuMiddleware("theory"));
