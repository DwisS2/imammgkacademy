import { router, adminProcedure } from "../trpc";
import { videoGroups } from "@/db/schema/video_groups";
import { videoPlaylists } from "@/db/schema/video_playlists";
import { videos } from "@/db/schema/videos";
import { videoProgress } from "@/db/schema/video_progress";
import { videoComments } from "@/db/schema/video_comments";
import { users } from "@/db/schema/users";
import { eq, asc, count, sql, desc, and, inArray } from "drizzle-orm";
import type { SQL, SQLWrapper } from "drizzle-orm";
import type { db } from "@/db";
import { z } from "zod";
import { TRPCError } from "@trpc/server";
import { sanitizeCsvCell } from "@/lib/kaigofukushi/csv";
import {
  VIDEO_PROGRESS_CONFIG,
  resolveVideoActivityStatus,
  resolveVideoProgressStatus,
  type VideoStudentProgressStatus,
} from "@/lib/video/monitoring";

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

function rowsOf<T>(result: unknown): T[] {
  if (Array.isArray(result)) return result as T[];
  const rows = (result as { rows?: T[] } | null)?.rows;
  return Array.isArray(rows) ? rows : [];
}

function toNumber(value: unknown) {
  if (typeof value === "number") return value;
  if (typeof value === "bigint") return Number(value);
  if (typeof value === "string") return Number(value);
  return 0;
}

function toNullableDateValue(value: unknown): Date | string | null {
  return value instanceof Date || typeof value === "string" ? value : null;
}

function formatSeconds(seconds: number) {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  return `${hours}j ${minutes}m`;
}

const monitoringListInput = z.object({
  page: z.number().int().min(1).default(1),
  limit: z.number().int().min(1).max(100).default(20),
  search: z.string().optional(),
  activity: z.enum(["all", "not_started", "in_progress", "completed", "active_7d", "inactive_7d", "below_target"]).default("all"),
  playlistId: z.string().uuid().optional(),
  videoId: z.string().uuid().optional(),
  sortBy: z.enum(["name", "lastActivityAt", "progressPercent", "completedVideos", "watchedSeconds"]).default("lastActivityAt"),
  sortDir: z.enum(["asc", "desc"]).default("desc"),
});

const commentInboxInput = z.object({
  page: z.number().int().min(1).default(1),
  limit: z.number().int().min(1).max(100).default(20),
  search: z.string().trim().optional(),
  readStatus: z.enum(["all", "unread", "read"]).default("all"),
  replyStatus: z.enum(["all", "unanswered", "answered"]).default("all"),
  playlistId: z.string().uuid().optional(),
  videoId: z.string().uuid().optional(),
  dateFrom: z.string().optional(),
  dateTo: z.string().optional(),
  sortBy: z.enum(["priority", "newest", "oldest"]).default("priority"),
});

const videoDurationInput = z.number()
  .int()
  .min(0)
  .max(VIDEO_PROGRESS_CONFIG.maxReasonableDurationSeconds)
  .nullable()
  .optional();

const orderedIdsInput = z.array(z.string().uuid()).min(1).refine(
  (ids) => new Set(ids).size === ids.length,
  { message: "Daftar urutan tidak boleh berisi item yang sama." },
);

async function persistVideoOrder(
  database: typeof db,
  table: typeof videoGroups | typeof videoPlaylists | typeof videos,
  orderedIds: string[],
  scope?: SQL,
) {
  return database.transaction(async (tx) => {
    const currentItems = await tx.select({ id: table.id }).from(table).where(scope).orderBy(asc(table.id)).for("update");
    const currentIds = new Set(currentItems.map((item) => item.id));
    if (currentItems.length !== orderedIds.length || orderedIds.some((id) => !currentIds.has(id))) {
      throw new TRPCError({ code: "CONFLICT", message: "Daftar sudah berubah. Muat ulang halaman sebelum mengatur urutan lagi." });
    }

    await tx.update(table).set({
      orderIndex: sql`case ${table.id} ${sql.join(orderedIds.map((id, index) => sql`when ${id}::uuid then ${index}::integer`), sql` `)} end`,
      updatedAt: new Date(),
    }).where(and(scope, inArray(table.id, orderedIds)));
    return { success: true };
  });
}

type CommentInboxInput = z.infer<typeof commentInboxInput>;

function commentInboxWhere(input: CommentInboxInput) {
  const where = [sql`1 = 1`];
  if (input.search) {
    const term = `%${input.search}%`;
    where.push(sql`(
      vc.content ilike ${term}
      or coalesce(vc.admin_reply, '') ilike ${term}
      or coalesce(u.name, '') ilike ${term}
      or coalesce(u.email, '') ilike ${term}
      or v.title ilike ${term}
      or p.title ilike ${term}
    )`);
  }
  if (input.readStatus === "unread") where.push(sql`vc.is_read = false`);
  if (input.readStatus === "read") where.push(sql`vc.is_read = true`);
  if (input.replyStatus === "unanswered") where.push(sql`vc.admin_replied_at is null`);
  if (input.replyStatus === "answered") where.push(sql`vc.admin_replied_at is not null`);
  if (input.playlistId) where.push(sql`p.id = ${input.playlistId}`);
  if (input.videoId) where.push(sql`v.id = ${input.videoId}`);
  if (input.dateFrom) where.push(sql`vc.created_at >= ${input.dateFrom}::date`);
  if (input.dateTo) where.push(sql`vc.created_at < (${input.dateTo}::date + interval '1 day')`);
  return sql.join(where, sql` and `);
}

function commentInboxOrder(input: CommentInboxInput) {
  if (input.sortBy === "newest") return sql`vc.created_at desc`;
  if (input.sortBy === "oldest") return sql`vc.created_at asc`;
  return sql`
    case when vc.admin_replied_at is null then 0 else 1 end asc,
    case when vc.admin_replied_at is null then vc.created_at end asc,
    case when vc.is_read = false then 0 else 1 end asc,
    vc.created_at desc
  `;
}

type CommentAttentionCounts = {
  total: number;
  unread: number;
  unanswered: number;
  answered: number;
  answeredToday: number;
  attention: number;
  perVideoUnanswered: Record<string, number>;
};

async function getCommentAttentionCounts(
  db: { execute: (query: string | SQLWrapper) => PromiseLike<unknown> },
  input: { playlistId?: string; videoId?: string } = {},
): Promise<CommentAttentionCounts> {
  const filters = [sql`1 = 1`];
  if (input.playlistId) filters.push(sql`v.playlist_id = ${input.playlistId}`);
  if (input.videoId) filters.push(sql`vc.video_id = ${input.videoId}`);
  const where = sql.join(filters, sql` and `);

  const [summaryResult, perVideoResult] = await Promise.all([
    db.execute(sql`
      select
        count(*)::integer as total,
        count(*) filter (where vc.is_read = false)::integer as unread,
        count(*) filter (where vc.admin_replied_at is null)::integer as unanswered,
        count(*) filter (where vc.admin_replied_at is not null)::integer as answered,
        count(*) filter (where vc.admin_replied_at >= date_trunc('day', now()))::integer as answered_today
      from video_comments vc
      inner join videos v on v.id = vc.video_id
      where ${where}
    `),
    db.execute(sql`
      select
        vc.video_id,
        count(*) filter (where vc.admin_replied_at is null)::integer as unanswered
      from video_comments vc
      inner join videos v on v.id = vc.video_id
      where ${where}
      group by vc.video_id
    `),
  ]);

  const summary = rowsOf<Record<string, unknown>>(summaryResult)[0] ?? {};
  return {
    total: toNumber(summary.total),
    unread: toNumber(summary.unread),
    unanswered: toNumber(summary.unanswered),
    answered: toNumber(summary.answered),
    answeredToday: toNumber(summary.answered_today),
    attention: toNumber(summary.unanswered),
    perVideoUnanswered: Object.fromEntries(
      rowsOf<Record<string, unknown>>(perVideoResult).map((row) => [String(row.video_id), toNumber(row.unanswered)]),
    ),
  };
}

const videoStudentStatuses: VideoStudentProgressStatus[] = [
  "Belum mulai",
  "Baru mulai",
  "Sedang berkembang",
  "Tertinggal",
  "Progres baik",
  "Selesai seluruh materi",
];

export const adminVideoRouter = router({

  // ── Groups ────────────────────────────────────────────────────────────────

  listGroups: adminProcedure.query(async ({ ctx }) => {
    const groups = await ctx.db
      .select()
      .from(videoGroups)
      .orderBy(asc(videoGroups.orderIndex), asc(videoGroups.createdAt));

    const playlistCounts = await ctx.db
      .select({ groupId: videoPlaylists.groupId, count: count() })
      .from(videoPlaylists)
      .groupBy(videoPlaylists.groupId);

    return groups.map((g) => ({
      ...g,
      playlistCount: playlistCounts.find((c) => c.groupId === g.id)?.count ?? 0,
    }));
  }),

  reorderGroups: adminProcedure
    .input(z.object({ orderedIds: orderedIdsInput }))
    .mutation(({ ctx, input }) => persistVideoOrder(ctx.db, videoGroups, input.orderedIds)),

  createGroup: adminProcedure
    .input(z.object({
      name: z.string().min(1),
      colorKey: z.string().default("orange"),
      iconPath: z.string().min(1),
      status: z.enum(["draft", "published"]).default("draft"),
      orderIndex: z.number().int().min(0).optional(),
    }))
    .mutation(async ({ ctx, input }) => {
      const [group] = await ctx.db
        .insert(videoGroups)
        .values({
          name: input.name,
          colorKey: input.colorKey,
          iconPath: input.iconPath,
          status: input.status,
          orderIndex: input.orderIndex ?? sql`(select coalesce(max(${videoGroups.orderIndex}), -1) + 1 from ${videoGroups})`,
        })
        .returning();
      return group;
    }),

  updateGroup: adminProcedure
    .input(z.object({
      id: z.string().uuid(),
      name: z.string().min(1).optional(),
      colorKey: z.string().optional(),
      iconPath: z.string().optional(),
      status: z.enum(["draft", "published"]).optional(),
      orderIndex: z.number().int().optional(),
    }))
    .mutation(async ({ ctx, input }) => {
      const { id, ...data } = input;
      const updateData: Record<string, unknown> = { updatedAt: new Date() };
      if (data.name !== undefined) updateData.name = data.name;
      if (data.colorKey !== undefined) updateData.colorKey = data.colorKey;
      if (data.iconPath !== undefined) updateData.iconPath = data.iconPath;
      if (data.status !== undefined) updateData.status = data.status;
      if (data.orderIndex !== undefined) updateData.orderIndex = data.orderIndex;

      const [updated] = await ctx.db
        .update(videoGroups)
        .set(updateData)
        .where(eq(videoGroups.id, id))
        .returning();

      if (!updated) throw new TRPCError({ code: "NOT_FOUND", message: "Group tidak ditemukan" });
      return updated;
    }),

  deleteGroup: adminProcedure
    .input(z.object({ id: z.string().uuid() }))
    .mutation(async ({ ctx, input }) => {
      await ctx.db.delete(videoGroups).where(eq(videoGroups.id, input.id));
      return { success: true };
    }),

  // ── Playlists ─────────────────────────────────────────────────────────────

  listPlaylists: adminProcedure
    .input(z.object({ groupId: z.string().uuid() }))
    .query(async ({ ctx, input }) => {
      const playlists = await ctx.db
        .select()
        .from(videoPlaylists)
        .where(eq(videoPlaylists.groupId, input.groupId))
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

  reorderPlaylists: adminProcedure
    .input(z.object({ groupId: z.string().uuid(), orderedIds: orderedIdsInput }))
    .mutation(({ ctx, input }) => persistVideoOrder(ctx.db, videoPlaylists, input.orderedIds, eq(videoPlaylists.groupId, input.groupId))),

  createPlaylist: adminProcedure
    .input(z.object({
      groupId: z.string().uuid().optional(),
      title: z.string().min(1),
      description: z.string().optional(),
      status: z.enum(["draft", "published"]).default("draft"),
      orderIndex: z.number().int().min(0).optional(),
    }))
    .mutation(async ({ ctx, input }) => {
      const [playlist] = await ctx.db
        .insert(videoPlaylists)
        .values({
          groupId: input.groupId ?? null,
          title: input.title,
          description: input.description ?? null,
          status: input.status,
          orderIndex: input.orderIndex ?? sql`(select coalesce(max(${videoPlaylists.orderIndex}), -1) + 1 from ${videoPlaylists} where ${videoPlaylists.groupId} is not distinct from ${input.groupId ?? null}::uuid)`,
        })
        .returning();
      return playlist;
    }),

  updatePlaylist: adminProcedure
    .input(z.object({
      id: z.string().uuid(),
      groupId: z.string().uuid().nullable().optional(),
      title: z.string().min(1).optional(),
      description: z.string().nullable().optional(),
      status: z.enum(["draft", "published"]).optional(),
      orderIndex: z.number().int().optional(),
    }))
    .mutation(async ({ ctx, input }) => {
      const { id, ...data } = input;
      const updateData: Record<string, unknown> = { updatedAt: new Date() };
      if (data.groupId !== undefined) updateData.groupId = data.groupId;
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

      const commentCounts = rowsOf<Record<string, unknown>>(await ctx.db.execute(sql`
        select
          vc.video_id,
          count(*)::integer as total,
          count(*) filter (where vc.is_read = false)::integer as unread
        from video_comments vc
        inner join videos v on v.id = vc.video_id
        where v.playlist_id = ${input.playlistId}
        group by vc.video_id
      `));
      const attentionCounts = await getCommentAttentionCounts(ctx.db, { playlistId: input.playlistId });

      return {
        playlist: playlist[0],
        videos: videoList.map((video) => {
          const stats = commentCounts.find((item) => item.video_id === video.id);
          return {
            ...video,
            commentCount: toNumber(stats?.total),
            unreadCommentCount: toNumber(stats?.unread),
            unansweredCommentCount: attentionCounts.perVideoUnanswered[video.id] ?? 0,
          };
        }),
      };
    }),

  reorderVideos: adminProcedure
    .input(z.object({ playlistId: z.string().uuid(), orderedIds: orderedIdsInput }))
    .mutation(({ ctx, input }) => persistVideoOrder(ctx.db, videos, input.orderedIds, eq(videos.playlistId, input.playlistId))),

  createVideo: adminProcedure
    .input(z.object({
      playlistId: z.string().uuid(),
      title: z.string().min(1),
      description: z.string().optional(),
      youtubeUrl: z.string().url(),
      orderIndex: z.number().int().min(0).optional(),
      attachmentUrl: z.string().optional(),
      attachmentName: z.string().optional(),
      durationSeconds: videoDurationInput,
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
          orderIndex: input.orderIndex ?? sql`(select coalesce(max(${videos.orderIndex}), -1) + 1 from ${videos} where ${videos.playlistId} = ${input.playlistId})`,
          attachmentUrl: input.attachmentUrl ?? null,
          attachmentName: input.attachmentName ?? null,
          durationSeconds: input.durationSeconds ?? null,
          durationSource: input.durationSeconds ? "manual" : null,
          durationUpdatedAt: input.durationSeconds ? new Date() : null,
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
      durationSeconds: videoDurationInput,
    }))
    .mutation(async ({ ctx, input }) => {
      const { id, ...data } = input;
      const updateData: Record<string, unknown> = { updatedAt: new Date() };

      if (data.title !== undefined) updateData.title = data.title;
      if (data.description !== undefined) updateData.description = data.description;
      if (data.orderIndex !== undefined) updateData.orderIndex = data.orderIndex;
      if (data.attachmentUrl !== undefined) updateData.attachmentUrl = data.attachmentUrl;
      if (data.attachmentName !== undefined) updateData.attachmentName = data.attachmentName;
      if (data.durationSeconds !== undefined) {
        updateData.durationSeconds = data.durationSeconds;
        updateData.durationSource = data.durationSeconds ? "manual" : null;
        updateData.durationUpdatedAt = data.durationSeconds ? new Date() : null;
      }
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
          isRead: videoComments.isRead,
          readAt: videoComments.readAt,
          readBy: videoComments.readBy,
          repliedBy: videoComments.repliedBy,
          replyUpdatedAt: videoComments.replyUpdatedAt,
          replyUpdatedBy: videoComments.replyUpdatedBy,
          createdAt: videoComments.createdAt,
          updatedAt: videoComments.updatedAt,
          userName: users.name,
          userEmail: users.email,
        })
        .from(videoComments)
        .leftJoin(users, eq(videoComments.userId, users.id))
        .where(eq(videoComments.videoId, input.videoId))
        .orderBy(
          sql`case when ${videoComments.adminRepliedAt} is null then 0 else 1 end asc`,
          sql`case when ${videoComments.adminRepliedAt} is null then ${videoComments.createdAt} end asc`,
          sql`case when ${videoComments.isRead} = false then 0 else 1 end asc`,
          desc(videoComments.createdAt),
        );

      return comments;
    }),

  commentBadge: adminProcedure.query(async ({ ctx }) => {
    return getCommentAttentionCounts(ctx.db);
  }),

  commentOptions: adminProcedure.query(async ({ ctx }) => {
    const [playlists, videoList] = await Promise.all([
      ctx.db
        .select({ id: videoPlaylists.id, title: videoPlaylists.title })
        .from(videoPlaylists)
        .orderBy(asc(videoPlaylists.orderIndex), asc(videoPlaylists.createdAt)),
      ctx.db
        .select({ id: videos.id, title: videos.title, playlistId: videos.playlistId })
        .from(videos)
        .orderBy(asc(videos.orderIndex), asc(videos.createdAt)),
    ]);

    return { playlists, videos: videoList };
  }),

  commentInbox: adminProcedure
    .input(commentInboxInput)
    .query(async ({ ctx, input }) => {
      const offset = (input.page - 1) * input.limit;
      const where = commentInboxWhere(input);
      const order = commentInboxOrder(input);

      const [itemsResult, totalResult, statsResult] = await Promise.all([
        ctx.db.execute(sql`
          select
            vc.id,
            vc.video_id,
            vc.user_id,
            vc.content,
            vc.admin_reply,
            vc.admin_replied_at,
            vc.is_read,
            vc.read_at,
            vc.read_by,
            vc.replied_by,
            vc.reply_updated_at,
            vc.reply_updated_by,
            vc.created_at,
            vc.updated_at,
            u.name as user_name,
            u.email as user_email,
            read_admin.name as read_by_name,
            replied_admin.name as replied_by_name,
            reply_editor.name as reply_updated_by_name,
            v.title as video_title,
            p.id as playlist_id,
            p.title as playlist_title,
            g.id as group_id,
            g.name as group_name
          from video_comments vc
          inner join videos v on v.id = vc.video_id
          inner join video_playlists p on p.id = v.playlist_id
          left join video_groups g on g.id = p.group_id
          left join users u on u.id = vc.user_id
          left join users read_admin on read_admin.id = vc.read_by
          left join users replied_admin on replied_admin.id = vc.replied_by
          left join users reply_editor on reply_editor.id = vc.reply_updated_by
          where ${where}
          order by ${order}
          limit ${input.limit}
          offset ${offset}
        `),
        ctx.db.execute(sql`
          select count(*)::integer as total
          from video_comments vc
          inner join videos v on v.id = vc.video_id
          inner join video_playlists p on p.id = v.playlist_id
          left join users u on u.id = vc.user_id
          where ${where}
        `),
        ctx.db.execute(sql`
          select
            count(*)::integer as total,
            count(*) filter (where vc.is_read = false)::integer as unread,
            count(*) filter (where vc.is_read = true)::integer as read,
            count(*) filter (where vc.admin_replied_at is null)::integer as unanswered,
            count(*) filter (where vc.admin_replied_at is not null)::integer as answered
          from video_comments vc
          inner join videos v on v.id = vc.video_id
          inner join video_playlists p on p.id = v.playlist_id
          left join users u on u.id = vc.user_id
          where ${where}
        `),
      ]);

      const total = toNumber(rowsOf<Record<string, unknown>>(totalResult)[0]?.total);
      const stats = rowsOf<Record<string, unknown>>(statsResult)[0] ?? {};

      return {
        items: rowsOf<Record<string, unknown>>(itemsResult).map((item) => ({
          id: item.id,
          videoId: item.video_id,
          userId: item.user_id,
          content: item.content,
          adminReply: item.admin_reply,
          adminRepliedAt: item.admin_replied_at,
          isRead: item.is_read,
          readAt: item.read_at,
          readBy: item.read_by,
          readByName: item.read_by_name,
          repliedBy: item.replied_by,
          repliedByName: item.replied_by_name,
          replyUpdatedAt: item.reply_updated_at,
          replyUpdatedBy: item.reply_updated_by,
          replyUpdatedByName: item.reply_updated_by_name,
          createdAt: item.created_at,
          updatedAt: item.updated_at,
          userName: item.user_name,
          userEmail: item.user_email,
          videoTitle: item.video_title,
          playlistId: item.playlist_id,
          playlistTitle: item.playlist_title,
          groupId: item.group_id,
          groupName: item.group_name,
        })),
        stats: {
          total: toNumber(stats.total),
          unread: toNumber(stats.unread),
          read: toNumber(stats.read),
          unanswered: toNumber(stats.unanswered),
          answered: toNumber(stats.answered),
        },
        page: input.page,
        limit: input.limit,
        total,
        totalPages: Math.ceil(total / input.limit),
      };
    }),

  markCommentRead: adminProcedure
    .input(z.object({ commentId: z.string().uuid(), isRead: z.boolean().default(true) }))
    .mutation(async ({ ctx, input }) => {
      const now = new Date();
      const [existing] = await ctx.db
        .select({ id: videoComments.id, readAt: videoComments.readAt, readBy: videoComments.readBy })
        .from(videoComments)
        .where(eq(videoComments.id, input.commentId))
        .limit(1);

      if (!existing) throw new TRPCError({ code: "NOT_FOUND", message: "Komentar tidak ditemukan" });

      const [updated] = await ctx.db
        .update(videoComments)
        .set(input.isRead
          ? {
              isRead: true,
              readAt: existing.readAt ?? now,
              readBy: existing.readBy ?? ctx.user.id,
              updatedAt: now,
            }
          : {
              isRead: false,
              readAt: null,
              readBy: null,
              updatedAt: now,
            })
        .where(eq(videoComments.id, input.commentId))
        .returning();

      return updated;
    }),

  replyComment: adminProcedure
    .input(z.object({
      commentId: z.string().uuid(),
      reply: z.string().min(1),
    }))
    .mutation(async ({ ctx, input }) => {
      const now = new Date();
      const [existing] = await ctx.db
        .select({
          id: videoComments.id,
          adminRepliedAt: videoComments.adminRepliedAt,
          repliedBy: videoComments.repliedBy,
          readAt: videoComments.readAt,
          readBy: videoComments.readBy,
        })
        .from(videoComments)
        .where(eq(videoComments.id, input.commentId))
        .limit(1);

      if (!existing) throw new TRPCError({ code: "NOT_FOUND", message: "Komentar tidak ditemukan" });

      const [updated] = await ctx.db
        .update(videoComments)
        .set({
          adminReply: input.reply,
          adminRepliedAt: existing.adminRepliedAt ?? now,
          repliedBy: existing.repliedBy ?? ctx.user.id,
          replyUpdatedAt: existing.adminRepliedAt ? now : null,
          replyUpdatedBy: existing.adminRepliedAt ? ctx.user.id : null,
          isRead: true,
          readAt: existing.readAt ?? now,
          readBy: existing.readBy ?? ctx.user.id,
          updatedAt: now,
        })
        .where(eq(videoComments.id, input.commentId))
        .returning();

      return updated;
    }),

  deleteComment: adminProcedure
    .input(z.object({ id: z.string().uuid() }))
    .mutation(async ({ ctx, input }) => {
      await ctx.db.delete(videoComments).where(eq(videoComments.id, input.id));
      return { success: true };
    }),

  monitoringOptions: adminProcedure.query(async ({ ctx }) => {
    const [playlists, videoList] = await Promise.all([
      ctx.db
        .select({ id: videoPlaylists.id, title: videoPlaylists.title })
        .from(videoPlaylists)
        .orderBy(asc(videoPlaylists.orderIndex), asc(videoPlaylists.createdAt)),
      ctx.db
        .select({ id: videos.id, title: videos.title, playlistId: videos.playlistId })
        .from(videos)
        .orderBy(asc(videos.orderIndex), asc(videos.createdAt)),
    ]);

    return { playlists, videos: videoList };
  }),

  monitoringDashboard: adminProcedure.query(async ({ ctx }) => {
    const sevenDaysAgoIso = new Date(Date.now() - 7 * 86_400_000).toISOString();
    const thirtyDaysAgoIso = new Date(Date.now() - 30 * 86_400_000).toISOString();

    const [
      summaryResult,
      dailyResult,
      activeResult,
      topStartedResult,
      topCompletedResult,
      lowestCompletionResult,
      lowPlaylistResult,
      commentSummary,
      recentUnansweredCommentsResult,
    ] = await Promise.all([
      ctx.db.execute(sql`
        with published_videos as (
          select v.id
          from videos v
          inner join video_playlists p on p.id = v.playlist_id and p.status = 'published'
        ),
        student_stats as (
          select
            u.id,
            count(vp.id)::integer as started_videos,
            count(vp.id) filter (where vp.is_completed = true)::integer as completed_videos,
            coalesce(sum(vp.watched_seconds), 0)::integer as watched_seconds,
            coalesce(avg(vp.progress_percent), 0)::integer as avg_progress,
            max(vp.last_activity_at) as last_activity_at
          from users u
          left join video_progress vp on vp.user_id = u.id
          where u.role = 'user'
          group by u.id
        ),
        video_count as (select count(*)::integer as total_videos from published_videos)
        select
          count(*)::integer as total_students,
          count(*) filter (where started_videos > 0)::integer as started_students,
          count(*) filter (where started_videos = 0)::integer as not_started_students,
          count(*) filter (where last_activity_at >= ${sevenDaysAgoIso}::timestamp)::integer as active_7d,
          count(*) filter (where started_videos > 0 and last_activity_at < ${sevenDaysAgoIso}::timestamp)::integer as inactive_7d,
          coalesce(round(avg(case when vc.total_videos > 0 then 100.0 * completed_videos / vc.total_videos else 0 end)), 0)::integer as avg_progress,
          coalesce(sum(completed_videos), 0)::integer as total_completed_videos,
          coalesce(sum(watched_seconds), 0)::integer as total_watched_seconds,
          coalesce(round(avg(watched_seconds)), 0)::integer as avg_watched_seconds,
          coalesce(round(100.0 * sum(completed_videos) / nullif(count(*) * max(vc.total_videos), 0)), 0)::integer as completion_rate,
          max(vc.total_videos)::integer as total_videos
        from student_stats
        cross join video_count vc
      `),
      ctx.db.execute(sql`
        select
          to_char(date_trunc('day', last_activity_at), 'YYYY-MM-DD') as date,
          count(*)::integer as events,
          coalesce(sum(watched_seconds), 0)::integer as watched_seconds
        from video_progress
        where last_activity_at >= ${thirtyDaysAgoIso}::timestamp
        group by date_trunc('day', last_activity_at)
        order by date_trunc('day', last_activity_at)
      `),
      ctx.db.execute(sql`
        select
          to_char(date_trunc('day', last_activity_at), 'YYYY-MM-DD') as date,
          count(distinct user_id)::integer as students
        from video_progress
        where last_activity_at >= ${thirtyDaysAgoIso}::timestamp
        group by date_trunc('day', last_activity_at)
        order by date_trunc('day', last_activity_at)
      `),
      ctx.db.execute(sql`
        select v.id, v.title, count(vp.id)::integer as count
        from videos v
        left join video_progress vp on vp.video_id = v.id
        group by v.id
        order by count(vp.id) desc, v.order_index asc
        limit 8
      `),
      ctx.db.execute(sql`
        select v.id, v.title, count(vp.id) filter (where vp.is_completed = true)::integer as count
        from videos v
        left join video_progress vp on vp.video_id = v.id
        group by v.id
        order by count(vp.id) filter (where vp.is_completed = true) desc, v.order_index asc
        limit 8
      `),
      ctx.db.execute(sql`
        select
          v.id,
          v.title,
          count(vp.id)::integer as started,
          count(vp.id) filter (where vp.is_completed = true)::integer as completed,
          coalesce(round(100.0 * count(vp.id) filter (where vp.is_completed = true) / nullif(count(vp.id), 0)), 0)::integer as completion_rate
        from videos v
        left join video_progress vp on vp.video_id = v.id
        group by v.id
        having count(vp.id) > 0
        order by coalesce(100.0 * count(vp.id) filter (where vp.is_completed = true) / nullif(count(vp.id), 0), 0) asc
        limit 8
      `),
      ctx.db.execute(sql`
        select
          p.id,
          p.title,
          coalesce(round(avg(vp.progress_percent)), 0)::integer as avg_progress
        from video_playlists p
        left join videos v on v.playlist_id = p.id
        left join video_progress vp on vp.video_id = v.id
        group by p.id
        order by coalesce(avg(vp.progress_percent), 0) asc
        limit 8
      `),
      getCommentAttentionCounts(ctx.db),
      ctx.db.execute(sql`
        select
          vc.id,
          vc.content,
          vc.created_at,
          u.name as user_name,
          u.email as user_email,
          v.title as video_title,
          p.id as playlist_id,
          p.title as playlist_title,
          g.id as group_id
        from video_comments vc
        inner join videos v on v.id = vc.video_id
        inner join video_playlists p on p.id = v.playlist_id
        left join video_groups g on g.id = p.group_id
        left join users u on u.id = vc.user_id
        where vc.admin_replied_at is null
        order by vc.created_at asc
        limit 5
      `),
    ]);

    const summary = rowsOf<Record<string, unknown>>(summaryResult)[0] ?? {};
    const totalStudents = toNumber(summary.total_students);
    const startedStudents = toNumber(summary.started_students);
    const active7d = toNumber(summary.active_7d);
    const inactive7d = toNumber(summary.inactive_7d);
    const completedStudents = toNumber(summary.total_videos) > 0
      ? Math.floor(toNumber(summary.total_completed_videos) / toNumber(summary.total_videos))
      : 0;

    return {
      summary: {
        totalStudents,
        startedStudents,
        notStartedStudents: toNumber(summary.not_started_students),
        active7d,
        inactive7d,
        avgProgress: toNumber(summary.avg_progress),
        totalCompletedVideos: toNumber(summary.total_completed_videos),
        totalWatchedSeconds: toNumber(summary.total_watched_seconds),
        avgWatchedSeconds: toNumber(summary.avg_watched_seconds),
        completionRate: toNumber(summary.completion_rate),
        totalVideos: toNumber(summary.total_videos),
      },
      dailyActivity: rowsOf<Record<string, unknown>>(dailyResult),
      activeStudentsByDay: rowsOf<Record<string, unknown>>(activeResult),
      statusDistribution: [
        { status: "Belum mulai", count: toNumber(summary.not_started_students) },
        { status: "Sedang belajar", count: Math.max(0, startedStudents - completedStudents - inactive7d) },
        { status: "Selesai", count: completedStudents },
        { status: "Tidak aktif", count: inactive7d },
        { status: "Aktif 7 hari", count: active7d },
      ],
      topStartedVideos: rowsOf<Record<string, unknown>>(topStartedResult),
      topCompletedVideos: rowsOf<Record<string, unknown>>(topCompletedResult),
      lowestCompletionVideos: rowsOf<Record<string, unknown>>(lowestCompletionResult),
      lowestProgressPlaylists: rowsOf<Record<string, unknown>>(lowPlaylistResult),
      commentSummary: {
        total: toNumber(commentSummary.total),
        unread: toNumber(commentSummary.unread),
        unanswered: toNumber(commentSummary.unanswered),
        answered: toNumber(commentSummary.answered),
        answeredToday: toNumber(commentSummary.answeredToday),
      },
      recentUnansweredComments: rowsOf<Record<string, unknown>>(recentUnansweredCommentsResult).map((item) => ({
        id: item.id,
        content: item.content,
        createdAt: item.created_at,
        userName: item.user_name,
        userEmail: item.user_email,
        videoTitle: item.video_title,
        playlistId: item.playlist_id,
        playlistTitle: item.playlist_title,
        groupId: item.group_id,
      })),
    };
  }),

  monitoringStudents: adminProcedure.input(monitoringListInput.extend({
    progressStatus: z.string().optional(),
  })).query(async ({ ctx, input }) => {
    const offset = (input.page - 1) * input.limit;
    const sevenDaysAgoIso = new Date(Date.now() - 7 * 86_400_000).toISOString();
    const conditions = [eq(users.role, "user")];
    if (input.search) conditions.push(sql`(${users.name} ilike ${`%${input.search}%`} or ${users.email} ilike ${`%${input.search}%`})`);

    const progressJoinConditions = [eq(videoProgress.userId, users.id)];
    if (input.playlistId) progressJoinConditions.push(eq(videoProgress.playlistId, input.playlistId));
    if (input.videoId) progressJoinConditions.push(eq(videoProgress.videoId, input.videoId));

    const totalVideosResult = input.playlistId
      ? await ctx.db.select({ count: count() }).from(videos).where(eq(videos.playlistId, input.playlistId))
      : await ctx.db
          .select({ count: count() })
          .from(videos)
          .innerJoin(videoPlaylists, and(eq(videos.playlistId, videoPlaylists.id), eq(videoPlaylists.status, "published")));
    const totalVideos = Number(totalVideosResult[0]?.count ?? 0);

    const having = [];
    if (input.activity === "not_started") having.push(sql`count(${videoProgress.id}) = 0`);
    if (input.activity === "in_progress") having.push(sql`count(${videoProgress.id}) > 0 and count(${videoProgress.id}) filter (where ${videoProgress.isCompleted} = true) < ${totalVideos}`);
    if (input.activity === "completed") having.push(sql`${totalVideos} > 0 and count(${videoProgress.id}) filter (where ${videoProgress.isCompleted} = true) >= ${totalVideos}`);
    if (input.activity === "active_7d") having.push(sql`max(${videoProgress.lastActivityAt}) >= ${sevenDaysAgoIso}::timestamp`);
    if (input.activity === "inactive_7d") having.push(sql`count(${videoProgress.id}) > 0 and max(${videoProgress.lastActivityAt}) < ${sevenDaysAgoIso}::timestamp`);
    if (input.activity === "below_target") having.push(sql`coalesce(round(100.0 * count(${videoProgress.id}) filter (where ${videoProgress.isCompleted} = true) / nullif(${totalVideos}, 0)), 0) < 30 and count(${videoProgress.id}) > 0`);

    const progressExpr = sql<number>`coalesce(round(100.0 * count(${videoProgress.id}) filter (where ${videoProgress.isCompleted} = true) / nullif(${totalVideos}, 0)), 0)`;
    const orderField = {
      name: users.name,
      lastActivityAt: sql`max(${videoProgress.lastActivityAt})`,
      progressPercent: progressExpr,
      completedVideos: sql`count(${videoProgress.id}) filter (where ${videoProgress.isCompleted} = true)`,
      watchedSeconds: sql`coalesce(sum(${videoProgress.watchedSeconds}), 0)`,
    }[input.sortBy];

    const [rows, totalRows] = await Promise.all([
      ctx.db
        .select({
          id: users.id,
          name: users.name,
          email: users.email,
          createdAt: users.createdAt,
          lastActivityAt: sql<Date | null>`max(${videoProgress.lastActivityAt})`,
          startedVideos: sql<number>`count(${videoProgress.id})::integer`,
          completedVideos: sql<number>`count(${videoProgress.id}) filter (where ${videoProgress.isCompleted} = true)::integer`,
          watchedSeconds: sql<number>`coalesce(sum(${videoProgress.watchedSeconds}), 0)::integer`,
          progressPercent: sql<number>`${progressExpr}::integer`,
          playlistCompleted: sql<number>`count(distinct ${videoProgress.playlistId}) filter (where ${videoProgress.isCompleted} = true)::integer`,
        })
        .from(users)
        .leftJoin(videoProgress, and(...progressJoinConditions))
        .where(and(...conditions))
        .groupBy(users.id)
        .having(having.length > 0 ? and(...having) : undefined)
        .orderBy(input.sortDir === "asc" ? asc(orderField) : desc(orderField))
        .limit(input.limit)
        .offset(offset),
      ctx.db
        .select({ id: users.id })
        .from(users)
        .leftJoin(videoProgress, and(...progressJoinConditions))
        .where(and(...conditions))
        .groupBy(users.id)
        .having(having.length > 0 ? and(...having) : undefined),
    ]);

    let items = rows.map((row) => {
      const activityStatus = resolveVideoActivityStatus({
        startedAt: row.startedVideos > 0 ? row.createdAt : null,
        lastActivityAt: row.lastActivityAt,
        completedAt: totalVideos > 0 && row.completedVideos >= totalVideos ? row.lastActivityAt : null,
      });
      const progressStatus = resolveVideoProgressStatus({
        progressPercent: row.progressPercent,
        completedVideos: row.completedVideos,
        totalVideos,
        lastActivityAt: row.lastActivityAt,
      });
      return { ...row, totalVideos, activityStatus, progressStatus };
    });

    if (input.progressStatus && videoStudentStatuses.includes(input.progressStatus as VideoStudentProgressStatus)) {
      items = items.filter((item) => item.progressStatus === input.progressStatus);
    }

    return {
      items,
      total: totalRows.length,
      page: input.page,
      limit: input.limit,
      totalPages: Math.ceil(totalRows.length / input.limit),
    };
  }),

  monitoringStudentDetail: adminProcedure.input(z.object({ userId: z.string().uuid() })).query(async ({ ctx, input }) => {
    const [student] = await ctx.db
      .select({ id: users.id, name: users.name, email: users.email, createdAt: users.createdAt })
      .from(users)
      .where(eq(users.id, input.userId))
      .limit(1);

    if (!student) throw new TRPCError({ code: "NOT_FOUND", message: "Siswa tidak ditemukan" });

    const [summaryRows, playlistRows, videoRows] = await Promise.all([
      ctx.db.execute(sql`
        with total_videos as (
          select count(*)::integer as total from videos v
          inner join video_playlists p on p.id = v.playlist_id and p.status = 'published'
        )
        select
          max(vp.last_activity_at) as last_activity_at,
          count(vp.id)::integer as started_videos,
          count(vp.id) filter (where vp.is_completed = true)::integer as completed_videos,
          coalesce(sum(vp.watched_seconds), 0)::integer as watched_seconds,
          coalesce(avg(vp.progress_percent), 0)::integer as avg_completion,
          max(tv.total)::integer as total_videos
        from total_videos tv
        left join video_progress vp on vp.user_id = ${input.userId}
      `),
      ctx.db.execute(sql`
        select
          p.id,
          p.title,
          count(v.id)::integer as total_videos,
          count(vp.id)::integer as started_videos,
          count(vp.id) filter (where vp.is_completed = true)::integer as completed_videos,
          coalesce(round(100.0 * count(vp.id) filter (where vp.is_completed = true) / nullif(count(v.id), 0)), 0)::integer as progress_percent,
          coalesce(sum(vp.watched_seconds), 0)::integer as watched_seconds,
          max(vp.last_activity_at) as last_activity_at
        from video_playlists p
        left join videos v on v.playlist_id = p.id
        left join video_progress vp on vp.video_id = v.id and vp.user_id = ${input.userId}
        where p.status = 'published'
        group by p.id
        order by p.order_index asc, p.created_at asc
      `),
      ctx.db
        .select({
          id: videos.id,
          title: videos.title,
          playlistId: videos.playlistId,
          playlistTitle: videoPlaylists.title,
          status: videoProgress.status,
          isCompleted: videoProgress.isCompleted,
          completedAt: videoProgress.completedAt,
          progressPercent: videoProgress.progressPercent,
          watchedSeconds: videoProgress.watchedSeconds,
          lastPositionSeconds: videoProgress.lastPositionSeconds,
          durationSeconds: videoProgress.durationSeconds,
          lastActivityAt: videoProgress.lastActivityAt,
          playCount: videoProgress.playCount,
        })
        .from(videos)
        .innerJoin(videoPlaylists, eq(videos.playlistId, videoPlaylists.id))
        .leftJoin(videoProgress, and(eq(videoProgress.videoId, videos.id), eq(videoProgress.userId, input.userId)))
        .where(eq(videoPlaylists.status, "published"))
        .orderBy(asc(videoPlaylists.orderIndex), asc(videos.orderIndex)),
    ]);

    const summary = rowsOf<Record<string, unknown>>(summaryRows)[0] ?? {};
    const totalVideos = toNumber(summary.total_videos);
    const completedVideos = toNumber(summary.completed_videos);
    const activityStatus = resolveVideoActivityStatus({
      startedAt: toNumber(summary.started_videos) > 0 ? student.createdAt : null,
      lastActivityAt: toNullableDateValue(summary.last_activity_at),
      completedAt: totalVideos > 0 && completedVideos >= totalVideos ? toNullableDateValue(summary.last_activity_at) : null,
    });
    const progressStatus = resolveVideoProgressStatus({
      progressPercent: totalVideos > 0 ? Math.round((completedVideos / totalVideos) * 100) : 0,
      completedVideos,
      totalVideos,
      lastActivityAt: toNullableDateValue(summary.last_activity_at),
    });

    return {
      student,
      summary: {
        lastActivityAt: summary.last_activity_at ?? null,
        startedVideos: toNumber(summary.started_videos),
        completedVideos,
        totalVideos,
        watchedSeconds: toNumber(summary.watched_seconds),
        avgCompletion: toNumber(summary.avg_completion),
        playlistCompleted: rowsOf<Record<string, unknown>>(playlistRows).filter((item) => toNumber(item.total_videos) > 0 && toNumber(item.completed_videos) >= toNumber(item.total_videos)).length,
        activityStatus,
        progressStatus,
      },
      playlists: rowsOf<Record<string, unknown>>(playlistRows),
      videos: videoRows.map((item) => ({
        ...item,
        status: item.isCompleted ? "completed" : item.status ?? "not_started",
        progressPercent: item.progressPercent ?? 0,
        watchedSeconds: item.watchedSeconds ?? 0,
        lastPositionSeconds: item.lastPositionSeconds ?? 0,
        durationSeconds: item.durationSeconds ?? 0,
        playCount: item.playCount ?? 0,
      })),
      activity: videoRows
        .filter((item) => item.lastActivityAt)
        .slice(0, 30)
        .map((item) => ({
          date: item.lastActivityAt,
          videoTitle: item.title,
          event: item.isCompleted ? "Selesai" : "Aktivitas terakhir",
          positionSeconds: item.lastPositionSeconds ?? 0,
          watchedSeconds: item.watchedSeconds ?? 0,
          status: item.isCompleted ? "completed" : item.status ?? "in_progress",
        })),
    };
  }),

  videoAnalytics: adminProcedure.input(z.object({ videoId: z.string().uuid().optional() }).optional()).query(async ({ ctx, input }) => {
    const selectedVideoId = input?.videoId;
    const list = await ctx.db
      .select({ id: videos.id, title: videos.title, playlistTitle: videoPlaylists.title })
      .from(videos)
      .innerJoin(videoPlaylists, eq(videos.playlistId, videoPlaylists.id))
      .orderBy(asc(videoPlaylists.orderIndex), asc(videos.orderIndex));

    const targetId = selectedVideoId ?? list[0]?.id;
    if (!targetId) return { videos: list, selected: null, incompleteStudents: [], distribution: [] };

    const [video] = list.filter((item) => item.id === targetId);
    const [stats] = await ctx.db
      .select({
        started: sql<number>`count(${videoProgress.id})::integer`,
        completed: sql<number>`count(${videoProgress.id}) filter (where ${videoProgress.isCompleted} = true)::integer`,
        avgProgress: sql<number>`coalesce(round(avg(${videoProgress.progressPercent})), 0)::integer`,
        avgWatchedSeconds: sql<number>`coalesce(round(avg(${videoProgress.watchedSeconds})), 0)::integer`,
        avgPositionSeconds: sql<number>`coalesce(round(avg(${videoProgress.lastPositionSeconds})), 0)::integer`,
        replayCount: sql<number>`coalesce(sum(greatest(${videoProgress.playCount} - 1, 0)), 0)::integer`,
      })
      .from(videoProgress)
      .where(eq(videoProgress.videoId, targetId));

    const incompleteStudents = await ctx.db
      .select({
        id: users.id,
        name: users.name,
        email: users.email,
        progressPercent: videoProgress.progressPercent,
        lastActivityAt: videoProgress.lastActivityAt,
      })
      .from(videoProgress)
      .innerJoin(users, eq(videoProgress.userId, users.id))
      .where(and(eq(videoProgress.videoId, targetId), eq(videoProgress.isCompleted, false)))
      .orderBy(asc(videoProgress.progressPercent))
      .limit(30);

    const distribution = await ctx.db.execute(sql`
      select
        count(*) filter (where progress_percent < 25)::integer as under_25,
        count(*) filter (where progress_percent >= 25 and progress_percent < 50)::integer as p25_49,
        count(*) filter (where progress_percent >= 50 and progress_percent < 75)::integer as p50_74,
        count(*) filter (where progress_percent >= 75 and progress_percent < 100)::integer as p75_99,
        count(*) filter (where progress_percent = 100)::integer as completed
      from video_progress
      where video_id = ${targetId}
    `);
    const dist = rowsOf<Record<string, unknown>>(distribution)[0] ?? {};
    const started = Number(stats?.started ?? 0);

    return {
      videos: list,
      selected: {
        ...video,
        started,
        completed: Number(stats?.completed ?? 0),
        completionRate: started > 0 ? Math.round((Number(stats?.completed ?? 0) / started) * 100) : 0,
        avgProgress: Number(stats?.avgProgress ?? 0),
        avgWatchedSeconds: Number(stats?.avgWatchedSeconds ?? 0),
        avgPositionSeconds: Number(stats?.avgPositionSeconds ?? 0),
        replayCount: Number(stats?.replayCount ?? 0),
      },
      incompleteStudents,
      distribution: [
        { label: "<25%", count: toNumber(dist.under_25) },
        { label: "25-49%", count: toNumber(dist.p25_49) },
        { label: "50-74%", count: toNumber(dist.p50_74) },
        { label: "75-99%", count: toNumber(dist.p75_99) },
        { label: "100%", count: toNumber(dist.completed) },
      ],
    };
  }),

  playlistAnalytics: adminProcedure.input(z.object({ playlistId: z.string().uuid().optional() }).optional()).query(async ({ ctx, input }) => {
    const playlists = await ctx.db
      .select({ id: videoPlaylists.id, title: videoPlaylists.title })
      .from(videoPlaylists)
      .orderBy(asc(videoPlaylists.orderIndex), asc(videoPlaylists.createdAt));

    const targetId = input?.playlistId ?? playlists[0]?.id;
    if (!targetId) return { playlists, selected: null, videos: [], laggingStudents: [] };

    const selected = playlists.find((item) => item.id === targetId) ?? null;
    const statsResult = await ctx.db.execute(sql`
      with playlist_videos as (
        select id from videos where playlist_id = ${targetId}
      ),
      student_progress as (
        select
          u.id,
          count(vp.id)::integer as started,
          count(vp.id) filter (where vp.is_completed = true)::integer as completed,
          coalesce(sum(vp.watched_seconds), 0)::integer as watched_seconds,
          max(vp.last_activity_at) as last_activity_at
        from users u
        left join video_progress vp on vp.user_id = u.id and vp.playlist_id = ${targetId}
        where u.role = 'user'
        group by u.id
      ),
      vc as (select count(*)::integer as total_videos from playlist_videos)
      select
        count(*)::integer as total_students,
        count(*) filter (where started > 0)::integer as started_students,
        count(*) filter (where vc.total_videos > 0 and completed >= vc.total_videos)::integer as completed_students,
        coalesce(round(avg(case when vc.total_videos > 0 then 100.0 * completed / vc.total_videos else 0 end)), 0)::integer as avg_progress,
        coalesce(round(avg(watched_seconds)), 0)::integer as avg_watched_seconds,
        max(vc.total_videos)::integer as total_videos
      from student_progress
      cross join vc
    `);
    const videoRows = await ctx.db.execute(sql`
      select
        v.id,
        v.title,
        count(vp.id)::integer as started,
        count(vp.id) filter (where vp.is_completed = true)::integer as completed,
        coalesce(round(100.0 * count(vp.id) filter (where vp.is_completed = true) / nullif(count(vp.id), 0)), 0)::integer as completion_rate,
        coalesce(round(avg(vp.progress_percent)), 0)::integer as avg_progress
      from videos v
      left join video_progress vp on vp.video_id = v.id
      where v.playlist_id = ${targetId}
      group by v.id
      order by completion_rate asc, v.order_index asc
    `);
    const laggingStudents = await ctx.db.execute(sql`
      with vc as (select count(*)::integer as total_videos from videos where playlist_id = ${targetId})
      select
        u.id,
        u.name,
        u.email,
        count(vp.id) filter (where vp.is_completed = true)::integer as completed_videos,
        max(vp.last_activity_at) as last_activity_at,
        coalesce(round(100.0 * count(vp.id) filter (where vp.is_completed = true) / nullif(max(vc.total_videos), 0)), 0)::integer as progress_percent
      from users u
      cross join vc
      left join video_progress vp on vp.user_id = u.id and vp.playlist_id = ${targetId}
      where u.role = 'user'
      group by u.id
      having coalesce(round(100.0 * count(vp.id) filter (where vp.is_completed = true) / nullif(max(vc.total_videos), 0)), 0) < 60
      order by progress_percent asc, last_activity_at asc nulls first
      limit 30
    `);
    const stats = rowsOf<Record<string, unknown>>(statsResult)[0] ?? {};

    return {
      playlists,
      selected: {
        ...selected,
        totalStudents: toNumber(stats.total_students),
        startedStudents: toNumber(stats.started_students),
        completedStudents: toNumber(stats.completed_students),
        avgProgress: toNumber(stats.avg_progress),
        avgWatchedSeconds: toNumber(stats.avg_watched_seconds),
        totalVideos: toNumber(stats.total_videos),
      },
      videos: rowsOf<Record<string, unknown>>(videoRows),
      laggingStudents: rowsOf<Record<string, unknown>>(laggingStudents),
    };
  }),

  exportMonitoringStudentsCsv: adminProcedure.input(monitoringListInput.omit({ page: true, limit: true }).extend({
    limit: z.number().int().min(1).max(5000).default(5000),
    progressStatus: z.string().optional(),
  })).mutation(async ({ ctx, input }) => {
    const sevenDaysAgoIso = new Date(Date.now() - 7 * 86_400_000).toISOString();
    const conditions = [eq(users.role, "user")];
    if (input.search) conditions.push(sql`(${users.name} ilike ${`%${input.search}%`} or ${users.email} ilike ${`%${input.search}%`})`);

    const progressJoinConditions = [eq(videoProgress.userId, users.id)];
    if (input.playlistId) progressJoinConditions.push(eq(videoProgress.playlistId, input.playlistId));
    if (input.videoId) progressJoinConditions.push(eq(videoProgress.videoId, input.videoId));

    const totalVideosResult = input.playlistId
      ? await ctx.db.select({ count: count() }).from(videos).where(eq(videos.playlistId, input.playlistId))
      : await ctx.db
          .select({ count: count() })
          .from(videos)
          .innerJoin(videoPlaylists, and(eq(videos.playlistId, videoPlaylists.id), eq(videoPlaylists.status, "published")));
    const totalVideos = Number(totalVideosResult[0]?.count ?? 0);

    const having = [];
    if (input.activity === "not_started") having.push(sql`count(${videoProgress.id}) = 0`);
    if (input.activity === "in_progress") having.push(sql`count(${videoProgress.id}) > 0 and count(${videoProgress.id}) filter (where ${videoProgress.isCompleted} = true) < ${totalVideos}`);
    if (input.activity === "completed") having.push(sql`${totalVideos} > 0 and count(${videoProgress.id}) filter (where ${videoProgress.isCompleted} = true) >= ${totalVideos}`);
    if (input.activity === "active_7d") having.push(sql`max(${videoProgress.lastActivityAt}) >= ${sevenDaysAgoIso}::timestamp`);
    if (input.activity === "inactive_7d") having.push(sql`count(${videoProgress.id}) > 0 and max(${videoProgress.lastActivityAt}) < ${sevenDaysAgoIso}::timestamp`);
    if (input.activity === "below_target") having.push(sql`coalesce(round(100.0 * count(${videoProgress.id}) filter (where ${videoProgress.isCompleted} = true) / nullif(${totalVideos}, 0)), 0) < 30 and count(${videoProgress.id}) > 0`);

    const rows = await ctx.db
      .select({
        name: users.name,
        email: users.email,
        createdAt: users.createdAt,
        lastActivityAt: sql<Date | null>`max(${videoProgress.lastActivityAt})`,
        startedVideos: sql<number>`count(${videoProgress.id})::integer`,
        completedVideos: sql<number>`count(${videoProgress.id}) filter (where ${videoProgress.isCompleted} = true)::integer`,
        watchedSeconds: sql<number>`coalesce(sum(${videoProgress.watchedSeconds}), 0)::integer`,
        progressPercent: sql<number>`coalesce(round(100.0 * count(${videoProgress.id}) filter (where ${videoProgress.isCompleted} = true) / nullif(${totalVideos}, 0)), 0)::integer`,
        playlistCompleted: sql<number>`count(distinct ${videoProgress.playlistId}) filter (where ${videoProgress.isCompleted} = true)::integer`,
      })
      .from(users)
      .leftJoin(videoProgress, and(...progressJoinConditions))
      .where(and(...conditions))
      .groupBy(users.id)
      .having(having.length > 0 ? and(...having) : undefined)
      .limit(input.limit);

    let items = rows.map((row) => {
      const activityStatus = resolveVideoActivityStatus({
        startedAt: row.startedVideos > 0 ? row.createdAt : null,
        lastActivityAt: row.lastActivityAt,
        completedAt: totalVideos > 0 && row.completedVideos >= totalVideos ? row.lastActivityAt : null,
      });
      const progressStatus = resolveVideoProgressStatus({
        progressPercent: row.progressPercent,
        completedVideos: row.completedVideos,
        totalVideos,
        lastActivityAt: row.lastActivityAt,
      });
      return { ...row, totalVideos, activityStatus, progressStatus };
    });

    if (input.progressStatus && videoStudentStatuses.includes(input.progressStatus as VideoStudentProgressStatus)) {
      items = items.filter((item) => item.progressStatus === input.progressStatus);
    }

    const header = [
      "nama",
      "email",
      "progres_keseluruhan",
      "video_selesai",
      "total_video",
      "playlist_selesai",
      "watched_seconds",
      "total_durasi",
      "terakhir_aktif",
      "status_aktivitas",
      "status_progres",
    ];
    const lines = items.map((item) => [
      item.name,
      item.email,
      `${item.progressPercent}%`,
      item.completedVideos,
      item.totalVideos,
      item.playlistCompleted,
      item.watchedSeconds,
      formatSeconds(item.watchedSeconds),
      item.lastActivityAt ? new Date(item.lastActivityAt).toISOString() : "",
      item.activityStatus,
      item.progressStatus,
    ].map(sanitizeCsvCell).join(","));

    return {
      filename: `video-monitoring-siswa-${new Date().toISOString().slice(0, 10)}.csv`,
      content: `\uFEFF${[header.join(","), ...lines].join("\n")}`,
    };
  }),
});
