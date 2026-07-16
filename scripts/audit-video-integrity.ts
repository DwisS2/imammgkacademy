import { loadEnvConfig } from "@next/env";
import postgres from "postgres";

loadEnvConfig(process.cwd());

const sql = postgres(process.env.DATABASE_URL || "postgresql://postgres:root@localhost:5432/kursus_jepang", {
  prepare: false,
});

type Severity = "blocker" | "high" | "medium" | "low";

type AuditCheck = {
  key: string;
  label: string;
  severity: Severity;
  count: number;
};

async function countRows(query: ReturnType<typeof sql>) {
  const rows = await query as unknown as { count: number | string }[];
  return Number(rows[0]?.count ?? 0);
}

async function check(key: string, label: string, severity: Severity, query: ReturnType<typeof sql>): Promise<AuditCheck> {
  return {
    key,
    label,
    severity,
    count: await countRows(query),
  };
}

function summarize(checks: AuditCheck[]) {
  return checks.reduce<Record<Severity, number>>(
    (summary, item) => {
      summary[item.severity] += item.count;
      return summary;
    },
    { blocker: 0, high: 0, medium: 0, low: 0 },
  );
}

async function main() {
  const checks = await Promise.all([
    check("duplicateProgress", "duplicate progress rows for the same user and video", "blocker", sql`
      select count(*)::integer as count
      from (
        select user_id, video_id
        from video_progress
        group by user_id, video_id
        having count(*) > 1
      ) duplicates
    `),
    check("invalidProgressPercent", "progress percent outside 0-100", "blocker", sql`
      select count(*)::integer as count
      from video_progress
      where progress_percent < 0 or progress_percent > 100
    `),
    check("negativeWatchedSeconds", "negative watched seconds", "blocker", sql`
      select count(*)::integer as count
      from video_progress
      where watched_seconds < 0
    `),
    check("negativeLastPosition", "negative resume position", "blocker", sql`
      select count(*)::integer as count
      from video_progress
      where last_position_seconds < 0 or highest_position_seconds < 0
    `),
    check("positionBeyondDuration", "resume or highest position exceeds known duration", "high", sql`
      select count(*)::integer as count
      from video_progress
      where duration_seconds > 0
        and (last_position_seconds > duration_seconds + 5 or highest_position_seconds > duration_seconds + 5)
    `),
    check("highestBeforeResume", "highest watched position is lower than resume position", "high", sql`
      select count(*)::integer as count
      from video_progress
      where highest_position_seconds < last_position_seconds
    `),
    check("completedBelowThreshold", "completed progress below video completion threshold", "high", sql`
      select count(*)::integer as count
      from video_progress
      where is_completed = true
        and duration_seconds > 0
        and progress_percent < 90
    `),
    check("completedStatusMismatch", "completed flag/status/progress mismatch", "high", sql`
      select count(*)::integer as count
      from video_progress
      where (is_completed = true and (status <> 'completed' or completed_at is null or progress_percent <> 100))
         or (status = 'completed' and is_completed = false)
    `),
    check("hiddenTabOvercredit", "watched seconds exceed highest reached position", "medium", sql`
      select count(*)::integer as count
      from video_progress
      where watched_seconds > greatest(highest_position_seconds, last_position_seconds) + 45
    `),
    check("orphanProgressUser", "progress rows without user", "blocker", sql`
      select count(*)::integer as count
      from video_progress vp
      left join users u on u.id = vp.user_id
      where u.id is null
    `),
    check("orphanProgressVideo", "progress rows without video", "blocker", sql`
      select count(*)::integer as count
      from video_progress vp
      left join videos v on v.id = vp.video_id
      where v.id is null
    `),
    check("progressToUnpublishedVideo", "incomplete progress pointing at unpublished video tree", "high", sql`
      select count(*)::integer as count
      from video_progress vp
      left join videos v on v.id = vp.video_id
      left join video_playlists p on p.id = v.playlist_id
      left join video_groups g on g.id = p.group_id
      where vp.is_completed = false
        and (v.id is null or p.status <> 'published' or g.status <> 'published')
    `),
    check("orphanCommentUser", "comments without user", "blocker", sql`
      select count(*)::integer as count
      from video_comments vc
      left join users u on u.id = vc.user_id
      where u.id is null
    `),
    check("orphanCommentVideo", "comments without video", "blocker", sql`
      select count(*)::integer as count
      from video_comments vc
      left join videos v on v.id = vc.video_id
      where v.id is null
    `),
    check("invalidStudentReplyReadAt", "student reply read timestamp without readable admin reply", "high", sql`
      select count(*)::integer as count
      from video_comments
      where student_reply_read_at is not null
        and (admin_reply is null or coalesce(reply_updated_at, admin_replied_at) is null)
    `),
    check("studentReplyReadBeforeReply", "student has unread admin reply after latest reply timestamp", "low", sql`
      select count(*)::integer as count
      from video_comments
      where student_reply_read_at is not null
        and coalesce(reply_updated_at, admin_replied_at) is not null
        and student_reply_read_at < coalesce(reply_updated_at, admin_replied_at)
    `),
    check("completedStillContinueWatchingEligible", "status-completed rows still shaped like Continue Watching candidates", "medium", sql`
      select count(*)::integer as count
      from video_progress
      where status = 'completed'
        and is_completed = false
        and progress_percent > 0
        and last_position_seconds > 0
    `),
    check("videoWithoutPlaylist", "videos without playlist", "blocker", sql`
      select count(*)::integer as count
      from videos v
      left join video_playlists p on p.id = v.playlist_id
      where p.id is null
    `),
    check("playlistWithoutGroup", "playlists without group", "high", sql`
      select count(*)::integer as count
      from video_playlists p
      left join video_groups g on g.id = p.group_id
      where p.group_id is not null and g.id is null
    `),
    check("invalidVideoDuration", "video duration negative or too large", "blocker", sql`
      select count(*)::integer as count
      from videos
      where duration_seconds < 0 or duration_seconds > 86400
    `),
    check("invalidVideoDurationSource", "video duration source outside allowed values", "blocker", sql`
      select count(*)::integer as count
      from videos
      where duration_source is not null and duration_source not in ('manual', 'player', 'metadata')
    `),
    check("durationSourceWithoutDuration", "duration source set without a usable duration", "medium", sql`
      select count(*)::integer as count
      from videos
      where duration_source is not null and coalesce(duration_seconds, 0) <= 0
    `),
    check("duplicatePlaylistPosition", "duplicate playlist order within group", "medium", sql`
      select count(*)::integer as count
      from (
        select group_id, order_index
        from video_playlists
        group by group_id, order_index
        having count(*) > 1
      ) duplicates
    `),
    check("duplicateVideoPosition", "duplicate video order within playlist", "medium", sql`
      select count(*)::integer as count
      from (
        select playlist_id, order_index
        from videos
        group by playlist_id, order_index
        having count(*) > 1
      ) duplicates
    `),
  ]);

  const explain = {
    continueWatching: await sql`
      explain
      select vp.id
      from video_progress vp
      inner join videos v on v.id = vp.video_id
      inner join video_playlists p on p.id = v.playlist_id and p.status = 'published'
      inner join video_groups g on g.id = p.group_id and g.status = 'published'
      where vp.is_completed = false
        and vp.progress_percent > 0
        and vp.last_position_seconds > 0
      order by vp.last_activity_at desc nulls last
      limit 1
    `,
    commentsPage: await sql`
      explain
      select id
      from video_comments
      where video_id is not null
      order by created_at desc, id desc
      limit 11
    `,
    playlistVideos: await sql`
      explain
      select id
      from videos
      where playlist_id is not null
      order by playlist_id asc, order_index asc, created_at asc
      limit 50
    `,
  };

  const severityTotals = summarize(checks);
  const failingCount = severityTotals.blocker + severityTotals.high;
  const result = {
    mode: "dry-run",
    severityTotals,
    problemCount: checks.reduce((total, item) => total + item.count, 0),
    failingCount,
    checks,
    notes: [
      "No repair statements were executed.",
      "Duplicate heartbeat events require an event log; this schema stores aggregate progress only.",
    ],
    explain,
  };

  console.log(JSON.stringify(result, null, 2));
  if (failingCount > 0) process.exitCode = 1;
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await sql.end();
  });
