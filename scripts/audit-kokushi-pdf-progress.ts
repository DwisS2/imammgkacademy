import postgres from "postgres";

const sql = postgres(process.env.DATABASE_URL || "postgresql://postgres:root@localhost:5432/kursus_jepang", {
  prepare: false,
});

async function main() {
  const checks = {
    duplicateProgress: await sql`
      select user_id, document_id, count(*)::integer as count
      from kokushi_pdf_progress
      group by user_id, document_id
      having count(*) > 1
    `,
    duplicatePages: await sql`
      select progress_id, page_number, count(*)::integer as count
      from kokushi_pdf_progress_pages
      group by progress_id, page_number
      having count(*) > 1
    `,
    orphanUser: await sql`
      select count(*)::integer as count
      from kokushi_pdf_progress p
      left join users u on u.id = p.user_id
      where u.id is null
    `,
    orphanDocument: await sql`
      select count(*)::integer as count
      from kokushi_pdf_progress p
      left join kokushi_pdfs d on d.id = p.document_id
      where d.id is null
    `,
    orphanPageProgress: await sql`
      select count(*)::integer as count
      from kokushi_pdf_progress_pages pp
      left join kokushi_pdf_progress p on p.id = pp.progress_id
      where p.id is null
    `,
    invalidLastPage: await sql`
      select id, user_id, document_id, last_page, total_pages
      from kokushi_pdf_progress
      where last_page < 1 or (total_pages > 0 and last_page > total_pages)
    `,
    invalidPageNumber: await sql`
      select pp.progress_id, pp.page_number, p.total_pages
      from kokushi_pdf_progress_pages pp
      inner join kokushi_pdf_progress p on p.id = pp.progress_id
      where pp.page_number < 1 or (p.total_pages > 0 and pp.page_number > p.total_pages)
    `,
    viewedPagesMismatch: await sql`
      select p.id, p.viewed_pages_count, coalesce(x.actual_count, 0)::integer as actual_count
      from kokushi_pdf_progress p
      left join (
        select progress_id, count(*)::integer as actual_count
        from kokushi_pdf_progress_pages
        group by progress_id
      ) x on x.progress_id = p.id
      where p.viewed_pages_count <> coalesce(x.actual_count, 0)
    `,
    progressPercentMismatch: await sql`
      select p.id, p.progress_percent, p.viewed_pages_count, p.total_pages
      from kokushi_pdf_progress p
      where p.total_pages > 0
        and p.completed_at is null
        and p.progress_percent <> least(100, greatest(0, round(100.0 * p.viewed_pages_count / p.total_pages)::integer))
    `,
    completedWithoutThreshold: await sql`
      select p.id, p.user_id, p.document_id, p.viewed_pages_count, p.total_pages, p.active_reading_seconds, p.reached_end
      from kokushi_pdf_progress p
      where p.completed_at is not null
        and (
          p.total_pages <= 0
          or p.reached_end = false
          or round(100.0 * p.viewed_pages_count / nullif(p.total_pages, 0)) < 85
        )
    `,
    completedAtMismatch: await sql`
      select id, status, completed_at
      from kokushi_pdf_progress
      where (status = 'completed' and completed_at is null)
        or (status <> 'completed' and completed_at is not null)
    `,
    extremeActiveTime: await sql`
      select id, user_id, document_id, active_reading_seconds
      from kokushi_pdf_progress
      where active_reading_seconds > 28800
    `,
    invalidLastCreditedAt: await sql`
      select id, last_credited_at, created_at, updated_at
      from kokushi_pdf_progress
      where last_credited_at is not null and last_credited_at < created_at - interval '1 minute'
    `,
    pageCountMismatch: await sql`
      select p.id, p.document_id, p.total_pages as progress_total_pages, d.page_count as document_page_count
      from kokushi_pdf_progress p
      inner join kokushi_pdfs d on d.id = p.document_id
      where d.page_count is not null and p.total_pages <> d.page_count
    `,
  };

  const summary = Object.fromEntries(
    Object.entries(checks).map(([key, rows]) => {
      if (!Array.isArray(rows)) return [key, 0];
      if (rows.length === 1 && "count" in rows[0]) return [key, Number(rows[0].count ?? 0)];
      return [key, rows.length];
    }),
  );

  console.log(JSON.stringify({ mode: "dry-run", summary, checks }, null, 2));
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await sql.end();
  });
