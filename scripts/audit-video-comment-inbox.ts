import { loadEnvConfig } from "@next/env";
import postgres from "postgres";

loadEnvConfig(process.cwd());

const sql = postgres(process.env.DATABASE_URL ?? "postgresql://postgres:root@localhost:5432/kursus_jepang", {
  prepare: false,
});

const checks = [
  {
    key: "replied_at_without_reply",
    query: sql`select count(*)::integer as count from video_comments where admin_replied_at is not null and nullif(btrim(admin_reply), '') is null`,
  },
  {
    key: "reply_without_replied_at",
    query: sql`select count(*)::integer as count from video_comments where nullif(btrim(admin_reply), '') is not null and admin_replied_at is null`,
  },
  {
    key: "read_without_read_at",
    query: sql`select count(*)::integer as count from video_comments where is_read = true and read_at is null`,
  },
  {
    key: "read_at_but_unread",
    query: sql`select count(*)::integer as count from video_comments where is_read = false and read_at is not null`,
  },
  {
    key: "reply_updated_before_replied",
    query: sql`select count(*)::integer as count from video_comments where reply_updated_at is not null and admin_replied_at is not null and reply_updated_at < admin_replied_at`,
  },
  {
    key: "invalid_replied_by",
    query: sql`select count(*)::integer as count from video_comments vc left join users u on u.id = vc.replied_by where vc.replied_by is not null and u.id is null`,
  },
  {
    key: "invalid_reply_updated_by",
    query: sql`select count(*)::integer as count from video_comments vc left join users u on u.id = vc.reply_updated_by where vc.reply_updated_by is not null and u.id is null`,
  },
  {
    key: "invalid_read_by",
    query: sql`select count(*)::integer as count from video_comments vc left join users u on u.id = vc.read_by where vc.read_by is not null and u.id is null`,
  },
  {
    key: "orphan_video",
    query: sql`select count(*)::integer as count from video_comments vc left join videos v on v.id = vc.video_id where v.id is null`,
  },
  {
    key: "orphan_user",
    query: sql`select count(*)::integer as count from video_comments vc left join users u on u.id = vc.user_id where u.id is null`,
  },
];

async function main() {
  const results: Record<string, number> = {};
  for (const check of checks) {
    const [row] = await check.query;
    results[check.key] = Number(row?.count ?? 0);
  }

  const [summary] = await sql`
    select
      count(*)::integer as total,
      count(*) filter (where is_read = false)::integer as unread,
      count(*) filter (where admin_replied_at is null)::integer as unanswered,
      count(*) filter (where admin_replied_at is not null)::integer as answered
    from video_comments
  `;

  const inboxPlan = await sql`
    explain (analyze, buffers, format json)
    select vc.id
    from video_comments vc
    inner join videos v on v.id = vc.video_id
    inner join video_playlists p on p.id = v.playlist_id
    left join users u on u.id = vc.user_id
    order by
      case when vc.admin_replied_at is null then 0 else 1 end asc,
      case when vc.is_read = false then 0 else 1 end asc,
      case when vc.admin_replied_at is null then vc.created_at end asc,
      vc.created_at desc
    limit 20
  `;

  console.log(JSON.stringify({ summary, inconsistencies: results, inboxPlan }, null, 2));
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await sql.end();
  });
