import { router, publicProcedure, videoActiveProcedure } from "../trpc";
import { videoGroups } from "@/db/schema/video_groups";
import { videoPlaylists } from "@/db/schema/video_playlists";
import { videos } from "@/db/schema/videos";
import { videoProgress } from "@/db/schema/video_progress";
import { videoNotes } from "@/db/schema/video_notes";
import { videoComments } from "@/db/schema/video_comments";
import { users } from "@/db/schema/users";
import { eq, and, asc, desc, sql, inArray, or, isNull } from "drizzle-orm";
import { z } from "zod";
import { TRPCError } from "@trpc/server";
import {
  calculateCreditedWatchSeconds,
  clampVideoSeconds,
  progressPercent,
  shouldCompleteVideo,
  VIDEO_PROGRESS_CONFIG,
  mergeWatchedRanges,
  watchedSecondsFromRanges,
} from "@/lib/video/monitoring";

const trackingEventSchema = z.enum(["start", "play", "pause", "heartbeat", "seek", "ended"]);
const commentsPageSize = 10;

function rowsOf<T>(result: unknown): T[] {
  if (Array.isArray(result)) return result as T[];
  return (result as { rows?: T[] } | null)?.rows ?? [];
}

function toNumber(value: unknown) {
  if (typeof value === "number") return value;
  if (typeof value === "string") return Number(value) || 0;
  return 0;
}

type VideoGroupListRow = {
  id: string;
  name: string;
  colorKey: string;
  iconPath: string;
  orderIndex: number;
  status: string;
  createdAt: Date | string;
  updatedAt: Date | string;
  playlistCount: number;
  totalVideos: number;
  completedVideos: number;
};

type VideoPlaylistListRow = {
  id: string;
  groupId: string;
  title: string;
  description: string | null;
  status: string;
  orderIndex: number;
  createdAt: Date | string;
  updatedAt: Date | string;
  totalVideos: number;
  completedVideos: number;
};

async function assertPublishedVideo(
  db: { execute: (query: ReturnType<typeof sql>) => PromiseLike<unknown> },
  videoId: string,
) {
  const row = rowsOf<{ id: string }>(await db.execute(sql`
    select v.id
    from videos v
    inner join video_playlists p on p.id = v.playlist_id and p.status = 'published'
    left join video_groups g on g.id = p.group_id
    where v.id = ${videoId}
      and (p.group_id is null or g.status = 'published')
    limit 1
  `))[0];

  if (!row) throw new TRPCError({ code: "NOT_FOUND", message: "Video tidak ditemukan" });
}

export const videoRouter = router({

  // ── Groups ────────────────────────────────────────────────────────────────

  listGroups: videoActiveProcedure.query(async ({ ctx }) => {
    const userId = ctx.user.id;

    return rowsOf<VideoGroupListRow>(await ctx.db.execute(sql`
      select
        g.id,
        g.name,
        g.color_key as "colorKey",
        g.icon_path as "iconPath",
        g.order_index as "orderIndex",
        g.status,
        g.created_at as "createdAt",
        g.updated_at as "updatedAt",
        count(distinct p.id)::integer as "playlistCount",
        count(v.id)::integer as "totalVideos",
        count(vp.id) filter (where vp.is_completed = true)::integer as "completedVideos"
      from video_groups g
      left join video_playlists p on p.group_id = g.id and p.status = 'published'
      left join videos v on v.playlist_id = p.id
      left join video_progress vp on vp.video_id = v.id and vp.user_id = ${userId}
      where g.status = 'published'
      group by g.id
      order by g.order_index asc, g.created_at asc
    `));
  }),

  getContinueWatching: videoActiveProcedure.query(async ({ ctx }) => {
    const result = await ctx.db.execute(sql`
      select
        v.id as video_id,
        v.title as video_title,
        v.youtube_id,
        v.playlist_id,
        p.title as playlist_title,
        g.id as group_id,
        g.name as group_name,
        vp.last_position_seconds,
        vp.progress_percent,
        vp.last_activity_at
      from video_progress vp
      inner join videos v on v.id = vp.video_id
      inner join video_playlists p on p.id = v.playlist_id and p.status = 'published'
      inner join video_groups g on g.id = p.group_id and g.status = 'published'
      where vp.user_id = ${ctx.user.id}
        and vp.is_completed = false
        and vp.progress_percent > 0
        and vp.last_position_seconds > 0
      order by vp.last_activity_at desc nulls last, v.order_index asc, v.created_at asc
      limit 1
    `);

    const row = rowsOf<Record<string, unknown>>(result)[0];
    if (!row) return null;

    return {
      videoId: String(row.video_id),
      title: String(row.video_title),
      youtubeId: String(row.youtube_id),
      playlistId: String(row.playlist_id),
      playlistTitle: String(row.playlist_title),
      groupId: row.group_id ? String(row.group_id) : null,
      groupName: row.group_name ? String(row.group_name) : null,
      lastPositionSeconds: toNumber(row.last_position_seconds),
      progressPercent: toNumber(row.progress_percent),
      lastActivityAt: row.last_activity_at,
    };
  }),

  // ── Playlists ─────────────────────────────────────────────────────────────

  listPlaylists: videoActiveProcedure
    .input(z.object({ groupId: z.string().uuid() }))
    .query(async ({ ctx, input }) => {
      const userId = ctx.user.id;

      return rowsOf<VideoPlaylistListRow>(await ctx.db.execute(sql`
        select
          p.id,
          p.group_id as "groupId",
          p.title,
          p.description,
          p.status,
          p.order_index as "orderIndex",
          p.created_at as "createdAt",
          p.updated_at as "updatedAt",
          count(v.id)::integer as "totalVideos",
          count(vp.id) filter (where vp.is_completed = true)::integer as "completedVideos"
        from video_playlists p
        inner join video_groups g on g.id = p.group_id and g.status = 'published'
        left join videos v on v.playlist_id = p.id
        left join video_progress vp on vp.video_id = v.id and vp.user_id = ${userId}
        where p.status = 'published'
          and p.group_id = ${input.groupId}
        group by p.id
        order by p.order_index asc, p.created_at asc
      `));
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
            .where(and(eq(videoGroups.id, playlist.groupId), eq(videoGroups.status, "published")))
            .limit(1)
        : [null];

      if (playlist.groupId && !group) {
        throw new TRPCError({ code: "NOT_FOUND", message: "Playlist tidak ditemukan" });
      }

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

      const unreadRows = videoList.length > 0
        ? await ctx.db
            .select({
              videoId: videoComments.videoId,
              unreadCount: sql<number>`count(*)::integer`,
            })
            .from(videoComments)
            .where(and(
              eq(videoComments.userId, userId),
              inArray(videoComments.videoId, videoList.map((v) => v.id)),
              sql`${videoComments.adminReply} is not null`,
              sql`coalesce(${videoComments.replyUpdatedAt}, ${videoComments.adminRepliedAt}) is not null`,
              sql`(${videoComments.studentReplyReadAt} is null or coalesce(${videoComments.replyUpdatedAt}, ${videoComments.adminRepliedAt}) > ${videoComments.studentReplyReadAt})`,
            ))
            .groupBy(videoComments.videoId)
        : [];

      return {
        ...playlist,
        group: group ?? null,
        videos: videoList.map((v) => {
          const progress = progressList.find((p) => p.videoId === v.id) ?? null;
          return {
            ...v,
            isCompleted: progress?.isCompleted ?? false,
            progress: progress
              ? {
                  isCompleted: progress.isCompleted,
                  progressPercent: progress.progressPercent,
                  lastPositionSeconds: progress.lastPositionSeconds,
                  watchedSeconds: progress.watchedSeconds,
                  lastActivityAt: progress.lastActivityAt,
                }
              : null,
            unreadReplyCount: unreadRows.find((row) => row.videoId === v.id)?.unreadCount ?? 0,
            hasUnreadReply: (unreadRows.find((row) => row.videoId === v.id)?.unreadCount ?? 0) > 0,
            hasAttachment: !!v.attachmentUrl,
          };
        }),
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
            .where(and(eq(videoGroups.id, playlist.groupId), eq(videoGroups.status, "published")))
            .limit(1)
        : [null];

      if (playlist.groupId && !group) {
        throw new TRPCError({ code: "NOT_FOUND", message: "Video tidak ditemukan" });
      }

      const [progress] = await ctx.db
        .select()
        .from(videoProgress)
        .where(and(eq(videoProgress.userId, userId), eq(videoProgress.videoId, input.videoId)))
        .limit(1);

      const playlistVideos = await ctx.db
        .select({
          id: videos.id,
          title: videos.title,
          orderIndex: videos.orderIndex,
          createdAt: videos.createdAt,
        })
        .from(videos)
        .where(eq(videos.playlistId, video.playlistId))
        .orderBy(asc(videos.orderIndex), asc(videos.createdAt));

      const currentVideoIndex = playlistVideos.findIndex((item) => item.id === video.id);
      const previousVideo = currentVideoIndex > 0 ? playlistVideos[currentVideoIndex - 1] : null;
      const nextVideo = currentVideoIndex >= 0 && currentVideoIndex < playlistVideos.length - 1
        ? playlistVideos[currentVideoIndex + 1]
        : null;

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
          studentReplyReadAt: videoComments.studentReplyReadAt,
          createdAt: videoComments.createdAt,
          isOwn: sql<boolean>`${videoComments.userId} = ${userId}`,
          userName: users.name,
        })
        .from(videoComments)
        .leftJoin(users, eq(videoComments.userId, users.id))
        .where(eq(videoComments.videoId, input.videoId))
        .orderBy(desc(videoComments.createdAt), desc(videoComments.id))
        .limit(commentsPageSize + 1);

      const [commentStats] = await ctx.db
        .select({
          totalCount: sql<number>`count(*)::integer`,
          unreadReplyCount: sql<number>`count(*) filter (
            where ${videoComments.userId} = ${userId}
              and ${videoComments.adminReply} is not null
              and coalesce(${videoComments.replyUpdatedAt}, ${videoComments.adminRepliedAt}) is not null
              and (${videoComments.studentReplyReadAt} is null or coalesce(${videoComments.replyUpdatedAt}, ${videoComments.adminRepliedAt}) > ${videoComments.studentReplyReadAt})
          )::integer`,
        })
        .from(videoComments)
        .where(eq(videoComments.videoId, input.videoId));

      const visibleComments = comments.slice(0, commentsPageSize).reverse();
      const oldestLoadedComment = visibleComments[0];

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
        navigation: {
          position: currentVideoIndex >= 0 ? currentVideoIndex + 1 : 1,
          total: playlistVideos.length,
          previousVideo: previousVideo ? { id: previousVideo.id, title: previousVideo.title } : null,
          nextVideo: nextVideo ? { id: nextVideo.id, title: nextVideo.title } : null,
        },
        note: note?.content ?? null,
        comments: visibleComments,
        commentsPage: {
          totalCount: commentStats?.totalCount ?? 0,
          hasMoreBefore: comments.length > commentsPageSize,
          before: oldestLoadedComment
            ? {
                createdAt: oldestLoadedComment.createdAt,
                id: oldestLoadedComment.id,
              }
            : null,
        },
        unreadReplyCount: commentStats?.unreadReplyCount ?? 0,
      };
    }),

  listComments: videoActiveProcedure
    .input(z.object({
      videoId: z.string().uuid(),
      beforeCreatedAt: z.coerce.date().optional(),
      beforeId: z.string().uuid().optional(),
      limit: z.number().int().min(1).max(30).default(commentsPageSize),
    }))
    .query(async ({ ctx, input }) => {
      const userId = ctx.user.id;
      await assertPublishedVideo(ctx.db, input.videoId);
      const pageLimit = input.limit;
      const filters = [eq(videoComments.videoId, input.videoId)];
      const cursorWhere = input.beforeCreatedAt && input.beforeId
        ? or(
            sql`${videoComments.createdAt} < ${input.beforeCreatedAt}`,
            and(eq(videoComments.createdAt, input.beforeCreatedAt), sql`${videoComments.id} < ${input.beforeId}`),
          )
        : undefined;
      if (cursorWhere) filters.push(cursorWhere);

      const rows = await ctx.db
        .select({
          id: videoComments.id,
          content: videoComments.content,
          adminReply: videoComments.adminReply,
          adminRepliedAt: videoComments.adminRepliedAt,
          replyUpdatedAt: videoComments.replyUpdatedAt,
          studentReplyReadAt: videoComments.studentReplyReadAt,
          createdAt: videoComments.createdAt,
          isOwn: sql<boolean>`${videoComments.userId} = ${userId}`,
          userName: users.name,
        })
        .from(videoComments)
        .leftJoin(users, eq(videoComments.userId, users.id))
        .where(and(...filters))
        .orderBy(desc(videoComments.createdAt), desc(videoComments.id))
        .limit(pageLimit + 1);

      const comments = rows.slice(0, pageLimit).reverse();
      const oldestLoadedComment = comments[0];
      return {
        comments,
        hasMoreBefore: rows.length > pageLimit,
        before: oldestLoadedComment
          ? {
              createdAt: oldestLoadedComment.createdAt,
              id: oldestLoadedComment.id,
            }
          : null,
      };
    }),

  markRepliesRead: videoActiveProcedure
    .input(z.object({ videoId: z.string().uuid() }))
    .mutation(async ({ ctx, input }) => {
      await assertPublishedVideo(ctx.db, input.videoId);
      const now = new Date();
      const updated = await ctx.db
        .update(videoComments)
        .set({
          studentReplyReadAt: now,
        })
        .where(and(
          eq(videoComments.userId, ctx.user.id),
          eq(videoComments.videoId, input.videoId),
          sql`${videoComments.adminReply} is not null`,
          sql`coalesce(${videoComments.replyUpdatedAt}, ${videoComments.adminRepliedAt}) is not null`,
          sql`(${videoComments.studentReplyReadAt} is null or coalesce(${videoComments.replyUpdatedAt}, ${videoComments.adminRepliedAt}) > ${videoComments.studentReplyReadAt})`,
        ))
        .returning({ id: videoComments.id });

      return { success: true, updatedCount: updated.length };
    }),

  // ── Mark complete ─────────────────────────────────────────────────────────

  trackProgress: videoActiveProcedure
    .input(z.object({
      videoId: z.string().uuid(),
      eventType: trackingEventSchema,
      positionSeconds: z.number().min(0).max(VIDEO_PROGRESS_CONFIG.maxReasonableDurationSeconds),
      durationSeconds: z.number().min(0).max(VIDEO_PROGRESS_CONFIG.maxReasonableDurationSeconds),
      isVisible: z.boolean().default(true),
      watchedRanges: z.array(z.tuple([z.number(), z.number()])).optional(),
    }))
    .mutation(async ({ ctx, input }) => {
      const userId = ctx.user.id;
      const now = new Date();
      const rawPosition = clampVideoSeconds(input.positionSeconds);
      const duration = clampVideoSeconds(input.durationSeconds);

      const [video] = await ctx.db
        .select({
          id: videos.id,
          playlistId: videos.playlistId,
          durationSeconds: videos.durationSeconds,
          durationSource: videos.durationSource,
        })
        .from(videos)
        .innerJoin(videoPlaylists, and(eq(videos.playlistId, videoPlaylists.id), eq(videoPlaylists.status, "published")))
        .where(eq(videos.id, input.videoId))
        .limit(1);

      if (!video) throw new TRPCError({ code: "NOT_FOUND", message: "Video tidak ditemukan" });

      if (
        duration > 0 &&
        duration <= VIDEO_PROGRESS_CONFIG.maxReasonableDurationSeconds &&
        (video.durationSeconds === null || video.durationSeconds === 0 || video.durationSource !== "manual")
      ) {
        await ctx.db
          .update(videos)
          .set({
            durationSeconds: duration,
            durationSource: video.durationSource === "manual" ? "manual" : "player",
            durationUpdatedAt: now,
          })
          .where(and(
            eq(videos.id, input.videoId),
            or(isNull(videos.durationSource), sql`${videos.durationSource} <> 'manual'`),
            or(isNull(videos.durationSeconds), sql`${videos.durationSeconds} <> ${duration}`),
          ));
      }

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
      const incomingRanges = (input.watchedRanges ?? []) as Array<[number, number]>;
      const mergedRanges = mergeWatchedRanges([
        ...((existing?.watchedRanges as Array<[number, number]> | null | undefined) ?? []),
        ...incomingRanges,
      ], effectiveDuration);
      const rangedWatchedSeconds = watchedSecondsFromRanges(mergedRanges);
      const watchedSeconds = Math.max(credit.watchedSeconds, rangedWatchedSeconds);
      const resumePosition = Math.max(existing?.lastPositionSeconds ?? 0, position);
      const percent = progressPercent(0, watchedSeconds, effectiveDuration);
      const completed = Boolean(
        existing?.isCompleted ||
        shouldCompleteVideo({
          eventType: input.eventType,
          positionSeconds: position,
          watchedSeconds,
          watchedRanges: mergedRanges,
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
          lastPositionSeconds: resumePosition,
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
            status: completed
              ? "completed"
              : sql`case when ${videoProgress.isCompleted} then 'completed' else 'in_progress' end`,
            startedAt: sql`coalesce(${videoProgress.startedAt}, excluded.started_at)`,
            lastActivityAt: now,
            isCompleted: sql`${videoProgress.isCompleted} or ${completed}`,
            completedAt: completed ? sql`coalesce(${videoProgress.completedAt}, excluded.completed_at)` : sql`${videoProgress.completedAt}`,
            lastPositionSeconds: sql`greatest(${videoProgress.lastPositionSeconds}, ${resumePosition})`,
            watchedSeconds: sql`greatest(${videoProgress.watchedSeconds}, ${watchedSeconds})`,
            watchedRanges: sql`case when jsonb_array_length(excluded.watched_ranges) > 0 then excluded.watched_ranges else ${videoProgress.watchedRanges} end`,
            highestPositionSeconds: sql`greatest(${videoProgress.highestPositionSeconds}, ${credit.highestPositionSeconds})`,
            durationSeconds: sql`greatest(${videoProgress.durationSeconds}, ${effectiveDuration})`,
            progressPercent: completed ? 100 : sql`greatest(${videoProgress.progressPercent}, ${percent})`,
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
      await assertPublishedVideo(ctx.db, input.videoId);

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
      await assertPublishedVideo(ctx.db, comment.videoId);

      await ctx.db.delete(videoComments).where(eq(videoComments.id, input.commentId));
      return { success: true };
    }),

  guestListGroups: publicProcedure.query(async ({ ctx }) => {
    return rowsOf<VideoGroupListRow>(await ctx.db.execute(sql`
      select
        g.id,
        g.name,
        g.color_key as "colorKey",
        g.icon_path as "iconPath",
        g.order_index as "orderIndex",
        g.status,
        g.created_at as "createdAt",
        g.updated_at as "updatedAt",
        count(distinct p.id)::integer as "playlistCount",
        count(v.id)::integer as "totalVideos",
        0::integer as "completedVideos"
      from video_groups g
      left join video_playlists p on p.group_id = g.id and p.status = 'published'
      left join videos v on v.playlist_id = p.id
      where g.status = 'published'
      group by g.id
      order by g.order_index asc, g.created_at asc
    `));
  }),

  guestListPlaylists: publicProcedure
    .input(z.object({ groupId: z.string().uuid() }))
    .query(async ({ ctx, input }) => {
      return rowsOf<VideoPlaylistListRow>(await ctx.db.execute(sql`
        select
          p.id,
          p.group_id as "groupId",
          p.title,
          p.description,
          p.status,
          p.order_index as "orderIndex",
          p.created_at as "createdAt",
          p.updated_at as "updatedAt",
          count(v.id)::integer as "totalVideos",
          0::integer as "completedVideos"
        from video_playlists p
        inner join video_groups g on g.id = p.group_id and g.status = 'published'
        left join videos v on v.playlist_id = p.id
        where p.status = 'published'
          and p.group_id = ${input.groupId}
        group by p.id
        order by p.order_index asc, p.created_at asc
      `));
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
            .where(and(eq(videoGroups.id, playlist.groupId), eq(videoGroups.status, "published")))
            .limit(1)
        : [null];

      if (playlist.groupId && !group) {
        throw new TRPCError({ code: "NOT_FOUND", message: "Playlist tidak ditemukan" });
      }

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
