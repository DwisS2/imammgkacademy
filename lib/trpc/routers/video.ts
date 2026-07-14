import { router, publicProcedure, videoActiveProcedure } from "../trpc";
import { videoGroups } from "@/db/schema/video_groups";
import { videoPlaylists } from "@/db/schema/video_playlists";
import { videos } from "@/db/schema/videos";
import { videoProgress } from "@/db/schema/video_progress";
import { videoNotes } from "@/db/schema/video_notes";
import { videoComments } from "@/db/schema/video_comments";
import { users } from "@/db/schema/users";
import { eq, and, asc, sql, inArray } from "drizzle-orm";
import { z } from "zod";
import { TRPCError } from "@trpc/server";
import {
  calculateCreditedWatchSeconds,
  clampVideoSeconds,
  progressPercent,
  shouldCompleteVideo,
  VIDEO_PROGRESS_CONFIG,
} from "@/lib/video/monitoring";

const trackingEventSchema = z.enum(["start", "play", "pause", "heartbeat", "seek", "ended"]);

export const videoRouter = router({

  // ── Groups ────────────────────────────────────────────────────────────────

  listGroups: videoActiveProcedure.query(async ({ ctx }) => {
    const userId = ctx.user.id;

    const groups = await ctx.db
      .select()
      .from(videoGroups)
      .where(eq(videoGroups.status, "published"))
      .orderBy(asc(videoGroups.orderIndex), asc(videoGroups.createdAt));

    if (groups.length === 0) return [];

    const playlists = await ctx.db
      .select({ id: videoPlaylists.id, groupId: videoPlaylists.groupId })
      .from(videoPlaylists)
      .where(eq(videoPlaylists.status, "published"));

    const videoList = await ctx.db
      .select({ id: videos.id, playlistId: videos.playlistId })
      .from(videos);

    const progressList = await ctx.db
      .select({ videoId: videoProgress.videoId, isCompleted: videoProgress.isCompleted })
      .from(videoProgress)
      .where(eq(videoProgress.userId, userId));

    return groups.map((g) => {
      const groupPlaylists = playlists.filter((p) => p.groupId === g.id);
      const groupVideos = videoList.filter((v) =>
        groupPlaylists.some((p) => p.id === v.playlistId)
      );
      const totalVideos = groupVideos.length;
      const completedVideos = groupVideos.filter((v) =>
        progressList.find((pr) => pr.videoId === v.id && pr.isCompleted)
      ).length;
      return { ...g, playlistCount: groupPlaylists.length, totalVideos, completedVideos };
    });
  }),

  // ── Playlists ─────────────────────────────────────────────────────────────

  listPlaylists: videoActiveProcedure
    .input(z.object({ groupId: z.string().uuid() }))
    .query(async ({ ctx, input }) => {
      const userId = ctx.user.id;

      const playlists = await ctx.db
        .select()
        .from(videoPlaylists)
        .where(and(
          eq(videoPlaylists.status, "published"),
          eq(videoPlaylists.groupId, input.groupId)
        ))
        .orderBy(asc(videoPlaylists.orderIndex), asc(videoPlaylists.createdAt));

      const videoList = await ctx.db
        .select({ id: videos.id, playlistId: videos.playlistId })
        .from(videos);

      const progressList = await ctx.db
        .select({ videoId: videoProgress.videoId, isCompleted: videoProgress.isCompleted })
        .from(videoProgress)
        .where(eq(videoProgress.userId, userId));

      return playlists.map((p) => {
        const playlistVideos = videoList.filter((v) => v.playlistId === p.id);
        const totalVideos = playlistVideos.length;
        const completedVideos = playlistVideos.filter((v) =>
          progressList.find((pr) => pr.videoId === v.id && pr.isCompleted)
        ).length;
        return { ...p, totalVideos, completedVideos };
      });
    }),

  // ── Playlist detail ───────────────────────────────────────────────────────

  getPlaylist: videoActiveProcedure
    .input(z.object({ playlistId: z.string().uuid() }))
    .query(async ({ ctx, input }) => {
      const userId = ctx.user.id;

      const [playlist] = await ctx.db
        .select()
        .from(videoPlaylists)
        .where(and(eq(videoPlaylists.id, input.playlistId), eq(videoPlaylists.status, "published")))
        .limit(1);

      if (!playlist) throw new TRPCError({ code: "NOT_FOUND", message: "Playlist tidak ditemukan" });

      const [group] = playlist.groupId
        ? await ctx.db
            .select({ id: videoGroups.id, name: videoGroups.name })
            .from(videoGroups)
            .where(eq(videoGroups.id, playlist.groupId))
            .limit(1)
        : [null];

      const videoList = await ctx.db
        .select()
        .from(videos)
        .where(eq(videos.playlistId, input.playlistId))
        .orderBy(asc(videos.orderIndex), asc(videos.createdAt));

      const progressList = videoList.length > 0
        ? await ctx.db
            .select()
            .from(videoProgress)
            .where(and(
              eq(videoProgress.userId, userId),
              inArray(videoProgress.videoId, videoList.map((v) => v.id))
            ))
        : [];

      return {
        ...playlist,
        group: group ?? null,
        videos: videoList.map((v) => ({
          ...v,
          isCompleted: progressList.find((p) => p.videoId === v.id)?.isCompleted ?? false,
          hasAttachment: !!v.attachmentUrl,
        })),
      };
    }),

  // ── Single video ──────────────────────────────────────────────────────────

  getVideo: videoActiveProcedure
    .input(z.object({ videoId: z.string().uuid() }))
    .query(async ({ ctx, input }) => {
      const userId = ctx.user.id;

      const [video] = await ctx.db
        .select()
        .from(videos)
        .where(eq(videos.id, input.videoId))
        .limit(1);

      if (!video) throw new TRPCError({ code: "NOT_FOUND", message: "Video tidak ditemukan" });

      const [playlist] = await ctx.db
        .select()
        .from(videoPlaylists)
        .where(and(eq(videoPlaylists.id, video.playlistId), eq(videoPlaylists.status, "published")))
        .limit(1);

      if (!playlist) throw new TRPCError({ code: "NOT_FOUND", message: "Playlist tidak ditemukan" });

      const [group] = playlist.groupId
        ? await ctx.db
            .select({ id: videoGroups.id, name: videoGroups.name })
            .from(videoGroups)
            .where(eq(videoGroups.id, playlist.groupId))
            .limit(1)
        : [null];

      const [progress] = await ctx.db
        .select()
        .from(videoProgress)
        .where(and(eq(videoProgress.userId, userId), eq(videoProgress.videoId, input.videoId)))
        .limit(1);

      const [note] = await ctx.db
        .select()
        .from(videoNotes)
        .where(and(eq(videoNotes.userId, userId), eq(videoNotes.videoId, input.videoId)))
        .limit(1);

      const comments = await ctx.db
        .select({
          id: videoComments.id,
          content: videoComments.content,
          adminReply: videoComments.adminReply,
          adminRepliedAt: videoComments.adminRepliedAt,
          replyUpdatedAt: videoComments.replyUpdatedAt,
          createdAt: videoComments.createdAt,
          isOwn: sql<boolean>`${videoComments.userId} = ${userId}`,
          userName: users.name,
        })
        .from(videoComments)
        .leftJoin(users, eq(videoComments.userId, users.id))
        .where(eq(videoComments.videoId, input.videoId))
        .orderBy(asc(videoComments.createdAt));

      return {
        ...video,
        hasAttachment: !!video.attachmentUrl,
        attachmentUrl: undefined,
        playlist,
        group: group ?? null,
        isCompleted: progress?.isCompleted ?? false,
        progress: progress
          ? {
              status: progress.status,
              startedAt: progress.startedAt,
              lastActivityAt: progress.lastActivityAt,
              completedAt: progress.completedAt,
              lastPositionSeconds: progress.lastPositionSeconds,
              watchedSeconds: progress.watchedSeconds,
              highestPositionSeconds: progress.highestPositionSeconds,
              durationSeconds: progress.durationSeconds,
              progressPercent: progress.progressPercent,
              playCount: progress.playCount,
            }
          : null,
        note: note?.content ?? null,
        comments,
      };
    }),

  // ── Mark complete ─────────────────────────────────────────────────────────

  trackProgress: videoActiveProcedure
    .input(z.object({
      videoId: z.string().uuid(),
      eventType: trackingEventSchema,
      positionSeconds: z.number().min(0).max(VIDEO_PROGRESS_CONFIG.maxReasonableDurationSeconds),
      durationSeconds: z.number().min(0).max(VIDEO_PROGRESS_CONFIG.maxReasonableDurationSeconds),
      isVisible: z.boolean().default(true),
    }))
    .mutation(async ({ ctx, input }) => {
      const userId = ctx.user.id;
      const now = new Date();
      const rawPosition = clampVideoSeconds(input.positionSeconds);
      const duration = clampVideoSeconds(input.durationSeconds);

      const [video] = await ctx.db
        .select({ id: videos.id, playlistId: videos.playlistId })
        .from(videos)
        .innerJoin(videoPlaylists, and(eq(videos.playlistId, videoPlaylists.id), eq(videoPlaylists.status, "published")))
        .where(eq(videos.id, input.videoId))
        .limit(1);

      if (!video) throw new TRPCError({ code: "NOT_FOUND", message: "Video tidak ditemukan" });

      const [existing] = await ctx.db
        .select()
        .from(videoProgress)
        .where(and(eq(videoProgress.userId, userId), eq(videoProgress.videoId, input.videoId)))
        .limit(1);

      const previousWatched = existing?.watchedSeconds ?? 0;
      const effectiveDuration = Math.max(duration, existing?.durationSeconds ?? 0);
      const position = effectiveDuration > 0 ? Math.min(rawPosition, effectiveDuration) : rawPosition;
      const credit = calculateCreditedWatchSeconds({
        eventType: input.eventType,
        isVisible: input.isVisible,
        positionSeconds: position,
        durationSeconds: effectiveDuration,
        previousHighestPositionSeconds: existing?.highestPositionSeconds ?? existing?.lastPositionSeconds ?? 0,
        previousWatchedSeconds: previousWatched,
      });
      const watchedSeconds = credit.watchedSeconds;
      const percent = progressPercent(position, watchedSeconds, effectiveDuration);
      const completed = Boolean(
        existing?.isCompleted ||
        shouldCompleteVideo({
          eventType: input.eventType,
          positionSeconds: position,
          watchedSeconds,
          durationSeconds: effectiveDuration,
        }),
      );
      const completedAt = existing?.completedAt ?? (completed ? now : null);
      const playCountIncrement = input.eventType === "play" || input.eventType === "start" ? 1 : 0;

      const [progress] = await ctx.db
        .insert(videoProgress)
        .values({
          userId,
          videoId: input.videoId,
          playlistId: video.playlistId,
          status: completed ? "completed" : "in_progress",
          startedAt: existing?.startedAt ?? now,
          lastActivityAt: now,
          isCompleted: completed,
          completedAt,
          lastPositionSeconds: position,
          watchedSeconds,
          highestPositionSeconds: credit.highestPositionSeconds,
          durationSeconds: effectiveDuration,
          progressPercent: completed ? 100 : percent,
          playCount: playCountIncrement,
          updatedAt: now,
        })
        .onConflictDoUpdate({
          target: [videoProgress.userId, videoProgress.videoId],
          set: {
            playlistId: video.playlistId,
            status: completed ? "completed" : "in_progress",
            startedAt: existing?.startedAt ?? now,
            lastActivityAt: now,
            isCompleted: completed,
            completedAt,
            lastPositionSeconds: position,
            watchedSeconds,
            highestPositionSeconds: credit.highestPositionSeconds,
            durationSeconds: effectiveDuration,
            progressPercent: completed ? 100 : percent,
            playCount: sql`${videoProgress.playCount} + ${playCountIncrement}`,
            updatedAt: now,
          },
        })
        .returning();

      return { success: true, progress };
    }),

  markComplete: videoActiveProcedure
    .input(z.object({ videoId: z.string().uuid(), isCompleted: z.boolean() }))
    .mutation(async ({ ctx, input }) => {
      const userId = ctx.user.id;
      const now = new Date();

      const [video] = await ctx.db
        .select({ id: videos.id, playlistId: videos.playlistId })
        .from(videos)
        .innerJoin(videoPlaylists, and(eq(videos.playlistId, videoPlaylists.id), eq(videoPlaylists.status, "published")))
        .where(eq(videos.id, input.videoId))
        .limit(1);

      if (!video) throw new TRPCError({ code: "NOT_FOUND", message: "Video tidak ditemukan" });

      const [existing] = await ctx.db
        .select()
        .from(videoProgress)
        .where(and(eq(videoProgress.userId, userId), eq(videoProgress.videoId, input.videoId)))
        .limit(1);

      if (input.isCompleted) {
        const canComplete = existing && shouldCompleteVideo({
          eventType: "ended",
          positionSeconds: existing.lastPositionSeconds,
          watchedSeconds: existing.watchedSeconds,
          durationSeconds: existing.durationSeconds,
        });

        if (!canComplete) {
          throw new TRPCError({
            code: "BAD_REQUEST",
            message: "Video belum memenuhi syarat selesai. Tonton materi sampai threshold terpenuhi.",
          });
        }
      }

      await ctx.db
        .insert(videoProgress)
        .values({
          userId,
          videoId: input.videoId,
          playlistId: video.playlistId,
          status: input.isCompleted ? "completed" : "in_progress",
          startedAt: existing?.startedAt ?? now,
          lastActivityAt: now,
          isCompleted: input.isCompleted,
          completedAt: input.isCompleted ? (existing?.completedAt ?? now) : existing?.completedAt ?? null,
          lastPositionSeconds: existing?.lastPositionSeconds ?? 0,
          watchedSeconds: existing?.watchedSeconds ?? 0,
          highestPositionSeconds: existing?.highestPositionSeconds ?? existing?.lastPositionSeconds ?? 0,
          durationSeconds: existing?.durationSeconds ?? 0,
          progressPercent: input.isCompleted ? 100 : existing?.progressPercent ?? 0,
          playCount: existing?.playCount ?? 0,
          updatedAt: now,
        })
        .onConflictDoUpdate({
          target: [videoProgress.userId, videoProgress.videoId],
          set: {
            playlistId: video.playlistId,
            status: input.isCompleted ? "completed" : "in_progress",
            lastActivityAt: now,
            isCompleted: input.isCompleted,
            completedAt: input.isCompleted ? (existing?.completedAt ?? now) : existing?.completedAt ?? null,
            progressPercent: input.isCompleted ? 100 : existing?.progressPercent ?? 0,
            updatedAt: now,
          },
        });

      return { success: true };
    }),

  // ── Notes ─────────────────────────────────────────────────────────────────

  saveNote: videoActiveProcedure
    .input(z.object({ videoId: z.string().uuid(), content: z.string() }))
    .mutation(async ({ ctx, input }) => {
      const userId = ctx.user.id;

      if (!input.content.trim()) {
        await ctx.db
          .delete(videoNotes)
          .where(and(eq(videoNotes.userId, userId), eq(videoNotes.videoId, input.videoId)));
        return { success: true };
      }

      await ctx.db
        .insert(videoNotes)
        .values({ userId, videoId: input.videoId, content: input.content })
        .onConflictDoUpdate({
          target: [videoNotes.userId, videoNotes.videoId],
          set: { content: input.content, updatedAt: new Date() },
        });

      return { success: true };
    }),

  // ── Comments ──────────────────────────────────────────────────────────────

  addComment: videoActiveProcedure
    .input(z.object({ videoId: z.string().uuid(), content: z.string().min(1).max(1000) }))
    .mutation(async ({ ctx, input }) => {
      const userId = ctx.user.id;

      const [comment] = await ctx.db
        .insert(videoComments)
        .values({
          userId,
          videoId: input.videoId,
          content: input.content,
          isRead: false,
          updatedAt: new Date(),
        })
        .returning();

      return comment;
    }),

  deleteComment: videoActiveProcedure
    .input(z.object({ commentId: z.string().uuid() }))
    .mutation(async ({ ctx, input }) => {
      const userId = ctx.user.id;

      const [comment] = await ctx.db
        .select()
        .from(videoComments)
        .where(and(eq(videoComments.id, input.commentId), eq(videoComments.userId, userId)))
        .limit(1);

      if (!comment) throw new TRPCError({ code: "NOT_FOUND", message: "Komentar tidak ditemukan" });

      await ctx.db.delete(videoComments).where(eq(videoComments.id, input.commentId));
      return { success: true };
    }),

  guestListGroups: publicProcedure.query(async ({ ctx }) => {
    const groups = await ctx.db
      .select()
      .from(videoGroups)
      .where(eq(videoGroups.status, "published"))
      .orderBy(asc(videoGroups.orderIndex), asc(videoGroups.createdAt));

    if (groups.length === 0) return [];

    const playlists = await ctx.db
      .select({ id: videoPlaylists.id, groupId: videoPlaylists.groupId })
      .from(videoPlaylists)
      .where(eq(videoPlaylists.status, "published"));

    const videoList = await ctx.db
      .select({ id: videos.id, playlistId: videos.playlistId })
      .from(videos);

    return groups.map((g) => {
      const groupPlaylists = playlists.filter((p) => p.groupId === g.id);
      const groupVideos = videoList.filter((v) =>
        groupPlaylists.some((p) => p.id === v.playlistId)
      );
      return { ...g, playlistCount: groupPlaylists.length, totalVideos: groupVideos.length, completedVideos: 0 };
    });
  }),

  guestListPlaylists: publicProcedure
    .input(z.object({ groupId: z.string().uuid() }))
    .query(async ({ ctx, input }) => {
      const playlists = await ctx.db
        .select()
        .from(videoPlaylists)
        .where(and(
          eq(videoPlaylists.status, "published"),
          eq(videoPlaylists.groupId, input.groupId)
        ))
        .orderBy(asc(videoPlaylists.orderIndex), asc(videoPlaylists.createdAt));

      const videoList = await ctx.db
        .select({ id: videos.id, playlistId: videos.playlistId })
        .from(videos);

      return playlists.map((p) => ({
        ...p,
        totalVideos: videoList.filter((v) => v.playlistId === p.id).length,
        completedVideos: 0,
      }));
    }),

  guestGetPlaylist: publicProcedure
    .input(z.object({ playlistId: z.string().uuid() }))
    .query(async ({ ctx, input }) => {
      const [playlist] = await ctx.db
        .select()
        .from(videoPlaylists)
        .where(and(eq(videoPlaylists.id, input.playlistId), eq(videoPlaylists.status, "published")))
        .limit(1);

      if (!playlist) throw new TRPCError({ code: "NOT_FOUND", message: "Playlist tidak ditemukan" });

      const [group] = playlist.groupId
        ? await ctx.db
            .select({ id: videoGroups.id, name: videoGroups.name })
            .from(videoGroups)
            .where(eq(videoGroups.id, playlist.groupId))
            .limit(1)
        : [null];

      const videoList = await ctx.db
        .select()
        .from(videos)
        .where(eq(videos.playlistId, input.playlistId))
        .orderBy(asc(videos.orderIndex), asc(videos.createdAt));

      return {
        ...playlist,
        group: group ?? null,
        videos: videoList.map((v, idx) => ({
          ...v,
          isCompleted: false,
          hasAttachment: !!v.attachmentUrl,
          attachmentUrl: undefined,
          isLocked: idx >= 1,
        })),
      };
    }),
});
