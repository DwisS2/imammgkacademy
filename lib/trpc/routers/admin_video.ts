import { router, adminProcedure } from "../trpc";
import { videoPlaylists } from "@/db/schema/video_playlists";
import { videos } from "@/db/schema/videos";
import { videoComments } from "@/db/schema/video_comments";
import { users } from "@/db/schema/users";
import { eq, asc, count } from "drizzle-orm";
import { z } from "zod";
import { TRPCError } from "@trpc/server";

function extractYoutubeId(url: string): string {
  const patterns = [
    /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([a-zA-Z0-9_-]{11})/,
  ];
  for (const pattern of patterns) {
    const match = url.match(pattern);
    if (match) return match[1];
  }
  throw new TRPCError({ code: "BAD_REQUEST", message: "URL YouTube tidak valid" });
}

export const adminVideoRouter = router({

  // ── Playlists ─────────────────────────────────────────────────────────────

  listPlaylists: adminProcedure.query(async ({ ctx }) => {
    const playlists = await ctx.db
      .select()
      .from(videoPlaylists)
      .orderBy(asc(videoPlaylists.orderIndex), asc(videoPlaylists.createdAt));

    const videoCounts = await ctx.db
      .select({ playlistId: videos.playlistId, count: count() })
      .from(videos)
      .groupBy(videos.playlistId);

    return playlists.map((p) => ({
      ...p,
      videoCount: videoCounts.find((c) => c.playlistId === p.id)?.count ?? 0,
    }));
  }),

  createPlaylist: adminProcedure
    .input(z.object({
      title: z.string().min(1),
      description: z.string().optional(),
      status: z.enum(["draft", "published"]).default("draft"),
      orderIndex: z.number().int().default(0),
    }))
    .mutation(async ({ ctx, input }) => {
      const [playlist] = await ctx.db
        .insert(videoPlaylists)
        .values({
          title: input.title,
          description: input.description ?? null,
          status: input.status,
          orderIndex: input.orderIndex,
        })
        .returning();
      return playlist;
    }),

  updatePlaylist: adminProcedure
    .input(z.object({
      id: z.string().uuid(),
      title: z.string().min(1).optional(),
      description: z.string().nullable().optional(),
      status: z.enum(["draft", "published"]).optional(),
      orderIndex: z.number().int().optional(),
    }))
    .mutation(async ({ ctx, input }) => {
      const { id, ...data } = input;
      const updateData: Record<string, unknown> = { updatedAt: new Date() };
      if (data.title !== undefined) updateData.title = data.title;
      if (data.description !== undefined) updateData.description = data.description;
      if (data.status !== undefined) updateData.status = data.status;
      if (data.orderIndex !== undefined) updateData.orderIndex = data.orderIndex;

      const [updated] = await ctx.db
        .update(videoPlaylists)
        .set(updateData)
        .where(eq(videoPlaylists.id, id))
        .returning();

      if (!updated) throw new TRPCError({ code: "NOT_FOUND", message: "Playlist tidak ditemukan" });
      return updated;
    }),

  deletePlaylist: adminProcedure
    .input(z.object({ id: z.string().uuid() }))
    .mutation(async ({ ctx, input }) => {
      await ctx.db.delete(videoPlaylists).where(eq(videoPlaylists.id, input.id));
      return { success: true };
    }),

  // ── Videos ────────────────────────────────────────────────────────────────

  listVideos: adminProcedure
    .input(z.object({ playlistId: z.string().uuid() }))
    .query(async ({ ctx, input }) => {
      const playlist = await ctx.db
        .select()
        .from(videoPlaylists)
        .where(eq(videoPlaylists.id, input.playlistId))
        .limit(1);

      if (!playlist[0]) throw new TRPCError({ code: "NOT_FOUND", message: "Playlist tidak ditemukan" });

      const videoList = await ctx.db
        .select()
        .from(videos)
        .where(eq(videos.playlistId, input.playlistId))
        .orderBy(asc(videos.orderIndex), asc(videos.createdAt));

      return { playlist: playlist[0], videos: videoList };
    }),

  createVideo: adminProcedure
    .input(z.object({
      playlistId: z.string().uuid(),
      title: z.string().min(1),
      description: z.string().optional(),
      youtubeUrl: z.string().url(),
      orderIndex: z.number().int().default(0),
      attachmentUrl: z.string().optional(),
      attachmentName: z.string().optional(),
    }))
    .mutation(async ({ ctx, input }) => {
      const youtubeId = extractYoutubeId(input.youtubeUrl);

      const [video] = await ctx.db
        .insert(videos)
        .values({
          playlistId: input.playlistId,
          title: input.title,
          description: input.description ?? null,
          youtubeUrl: input.youtubeUrl,
          youtubeId,
          orderIndex: input.orderIndex,
          attachmentUrl: input.attachmentUrl ?? null,
          attachmentName: input.attachmentName ?? null,
        })
        .returning();

      return video;
    }),

  updateVideo: adminProcedure
    .input(z.object({
      id: z.string().uuid(),
      title: z.string().min(1).optional(),
      description: z.string().nullable().optional(),
      youtubeUrl: z.string().url().optional(),
      orderIndex: z.number().int().optional(),
      attachmentUrl: z.string().nullable().optional(),
      attachmentName: z.string().nullable().optional(),
    }))
    .mutation(async ({ ctx, input }) => {
      const { id, ...data } = input;
      const updateData: Record<string, unknown> = { updatedAt: new Date() };

      if (data.title !== undefined) updateData.title = data.title;
      if (data.description !== undefined) updateData.description = data.description;
      if (data.orderIndex !== undefined) updateData.orderIndex = data.orderIndex;
      if (data.attachmentUrl !== undefined) updateData.attachmentUrl = data.attachmentUrl;
      if (data.attachmentName !== undefined) updateData.attachmentName = data.attachmentName;
      if (data.youtubeUrl !== undefined) {
        updateData.youtubeUrl = data.youtubeUrl;
        updateData.youtubeId = extractYoutubeId(data.youtubeUrl);
      }

      const [updated] = await ctx.db
        .update(videos)
        .set(updateData)
        .where(eq(videos.id, id))
        .returning();

      if (!updated) throw new TRPCError({ code: "NOT_FOUND", message: "Video tidak ditemukan" });
      return updated;
    }),

  deleteVideo: adminProcedure
    .input(z.object({ id: z.string().uuid() }))
    .mutation(async ({ ctx, input }) => {
      await ctx.db.delete(videos).where(eq(videos.id, input.id));
      return { success: true };
    }),

  // ── Comments ──────────────────────────────────────────────────────────────

  listComments: adminProcedure
    .input(z.object({ videoId: z.string().uuid() }))
    .query(async ({ ctx, input }) => {
      const comments = await ctx.db
        .select({
          id: videoComments.id,
          content: videoComments.content,
          adminReply: videoComments.adminReply,
          adminRepliedAt: videoComments.adminRepliedAt,
          createdAt: videoComments.createdAt,
          userName: users.name,
          userEmail: users.email,
        })
        .from(videoComments)
        .leftJoin(users, eq(videoComments.userId, users.id))
        .where(eq(videoComments.videoId, input.videoId))
        .orderBy(asc(videoComments.createdAt));

      return comments;
    }),

  replyComment: adminProcedure
    .input(z.object({
      commentId: z.string().uuid(),
      reply: z.string().min(1),
    }))
    .mutation(async ({ ctx, input }) => {
      const [updated] = await ctx.db
        .update(videoComments)
        .set({
          adminReply: input.reply,
          adminRepliedAt: new Date(),
        })
        .where(eq(videoComments.id, input.commentId))
        .returning();

      if (!updated) throw new TRPCError({ code: "NOT_FOUND", message: "Komentar tidak ditemukan" });
      return updated;
    }),

  deleteComment: adminProcedure
    .input(z.object({ id: z.string().uuid() }))
    .mutation(async ({ ctx, input }) => {
      await ctx.db.delete(videoComments).where(eq(videoComments.id, input.id));
      return { success: true };
    }),
});
