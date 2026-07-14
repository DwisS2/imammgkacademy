import { loadEnvConfig } from "@next/env";
import postgres from "postgres";

loadEnvConfig(process.cwd());

const apply = process.argv.includes("--apply");
const hoursArg = process.argv.find((arg) => arg.startsWith("--hours="));
const thresholdHours = hoursArg ? Number(hoursArg.split("=")[1]) : Number(process.env.KAIGO_SESSION_ABANDON_HOURS ?? 168);
const cutoff = new Date(Date.now() - thresholdHours * 3_600_000);
const connectionString = process.env.DATABASE_URL || "postgresql://postgres:root@localhost:5432/kursus_jepang";
const db = postgres(connectionString, { max: 1, prepare: false });

type ActiveSessionRow = {
  id: string;
  user_id: string;
  user_name: string | null;
  user_email: string;
  mode: string;
  exam_year: number | null;
  subject_id: number | null;
  subject_name: string | null;
  started_at: Date;
  last_activity_at: Date;
  answer_count: number;
};

function scopeKey(session: ActiveSessionRow) {
  return [
    session.user_id,
    session.mode,
    session.exam_year ?? "none",
    session.subject_id ?? "none",
  ].join(":");
}

async function main() {
  const sessions = await db<ActiveSessionRow[]>`
    select
      ts.id,
      ts.user_id,
      u.name as user_name,
      u.email as user_email,
      ts.mode,
      ts.exam_year,
      ts.subject_id,
      ts.subject_name,
      ts.started_at,
      ts.last_activity_at,
      count(ua.id)::int as answer_count
    from tryout_sessions ts
    inner join users u on u.id = ts.user_id
    left join user_answers ua on ua.session_id = ts.id
    where ts.status = 'active'
    group by ts.id, u.name, u.email
    order by ts.user_id, ts.mode, ts.exam_year nulls first, ts.subject_id nulls first, ts.last_activity_at desc, ts.started_at desc
  `;

  const groups = new Map<string, ActiveSessionRow[]>();
  for (const session of sessions) {
    const key = scopeKey(session);
    groups.set(key, [...(groups.get(key) ?? []), session]);
  }

  const rows = sessions.map((session) => {
    const group = groups.get(scopeKey(session)) ?? [];
    const keep = group[0];
    const isDuplicate = group.length > 1 && session.id !== keep.id;
    const isStale = session.last_activity_at.getTime() < cutoff.getTime();
    const willAbandon = isDuplicate || isStale;
    const reasons = [
      isDuplicate ? "duplicate_scope" : null,
      isStale ? `inactive_over_${thresholdHours}h` : null,
    ].filter(Boolean);

    return {
      userId: session.user_id,
      userName: session.user_name,
      userEmail: session.user_email,
      sessionId: session.id,
      mode: session.mode,
      examYear: session.exam_year,
      subjectId: session.subject_id,
      subjectName: session.subject_name,
      startedAt: session.started_at.toISOString(),
      lastActivityAt: session.last_activity_at.toISOString(),
      answerCount: session.answer_count,
      scopeSize: group.length,
      keepSessionId: keep.id,
      action: willAbandon ? "abandon" : "keep",
      reasons,
    };
  });

  const abandonIds = rows.filter((row) => row.action === "abandon").map((row) => row.sessionId);

  if (apply && abandonIds.length > 0) {
    await db`
      update tryout_sessions
      set status = 'abandoned',
          last_activity_at = now()
      where status = 'active'
        and id in ${db(abandonIds)}
    `;
  }

  const report = {
    mode: apply ? "apply" : "dry-run",
    thresholdHours,
    cutoff: cutoff.toISOString(),
    totalActiveSessions: sessions.length,
    duplicateScopes: [...groups.values()].filter((group) => group.length > 1).length,
    wouldKeep: rows.filter((row) => row.action === "keep").length,
    wouldAbandon: abandonIds.length,
    abandoned: apply ? abandonIds.length : 0,
    rows,
  };

  console.log(JSON.stringify(report, null, 2));
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await db.end();
  });
