import postgres from "postgres";

const sql = postgres(process.env.DATABASE_URL || "postgresql://postgres:root@localhost:5432/kursus_jepang", {
  prepare: false,
});

type Row = Record<string, unknown>;

function countRows(rows: Row[]) {
  if (rows.length === 1 && "count" in rows[0]) return Number(rows[0].count ?? 0);
  return rows.length;
}

async function main() {
  const checks: Record<string, Row[]> = {
    duplicateProgress: await sql`
      select user_id, document_id, count(*)::integer as count
      from kokushi_pdf_progress
      group by user_id, document_id
      having count(*) > 1
    `,
    invalidDocumentTotalPages: await sql`
      select id, subject_id, page_count, page_count_source
      from kokushi_pdfs
      where status = 'published'
        and file_url <> ''
        and (page_count is null or page_count < 1 or page_count > 2000)
    `,
    unresolvedPageCountMismatch: await sql`
      select id, subject_id, page_count, previous_page_count, page_count_source
      from kokushi_pdfs
      where page_count_mismatch = true
    `,
    progressPageCountMismatch: await sql`
      select p.id, p.document_id, p.total_pages, d.page_count
      from kokushi_pdf_progress p
      join kokushi_pdfs d on d.id = p.document_id
      where d.page_count is not null and p.total_pages <> d.page_count
    `,
    invalidLastPage: await sql`
      select id, user_id, document_id, last_page, total_pages
      from kokushi_pdf_progress
      where last_page < 1 or total_pages < 1 or last_page > total_pages
    `,
    uniquePagesOverTotal: await sql`
      select p.id, p.document_id, p.total_pages, count(pp.page_number)::integer as valid_unique_pages
      from kokushi_pdf_progress p
      join kokushi_pdf_progress_pages pp on pp.progress_id = p.id
      where pp.excluded_by_page_count_reconciliation = false
      group by p.id
      having count(pp.page_number) > p.total_pages
    `,
    viewedPagesMismatch: await sql`
      select p.id, p.viewed_pages_count, coalesce(x.actual_count, 0)::integer as actual_count
      from kokushi_pdf_progress p
      left join (
        select progress_id, count(*)::integer as actual_count
        from kokushi_pdf_progress_pages
        where excluded_by_page_count_reconciliation = false
        group by progress_id
      ) x on x.progress_id = p.id
      where p.viewed_pages_count <> coalesce(x.actual_count, 0)
    `,
    completedWithoutThreshold: await sql`
      select p.id, p.document_id, p.viewed_pages_count, p.total_pages, p.active_reading_seconds, p.reached_end
      from kokushi_pdf_progress p
      where p.completed_at is not null
        and (
          p.total_pages <= 0
          or round(100.0 * p.viewed_pages_count / nullif(p.total_pages, 0)) < 85
          or p.active_reading_seconds < case
            when p.total_pages <= 2 then 10
            when p.total_pages <= 5 then 30
            when p.total_pages >= 100 then greatest(120, p.total_pages * 6)
            else greatest(30, least(1200, p.total_pages * 6))
          end
        )
    `,
    completedWithoutReachedEnd: await sql`
      select id, user_id, document_id
      from kokushi_pdf_progress
      where completed_at is not null and reached_end = false
    `,
    completionStatusMismatch: await sql`
      select id, status, completed_at
      from kokushi_pdf_progress
      where (status = 'completed' and completed_at is null)
        or (status <> 'completed' and completed_at is not null)
    `,
    negativeActiveTime: await sql`
      select id, user_id, document_id, active_reading_seconds
      from kokushi_pdf_progress
      where active_reading_seconds < 0
    `,
    orphanProgress: await sql`
      select p.id, p.user_id, p.document_id
      from kokushi_pdf_progress p
      left join users u on u.id = p.user_id
      left join kokushi_pdfs d on d.id = p.document_id
      where u.id is null or d.id is null
    `,
    orphanProgressPages: await sql`
      select pp.progress_id, pp.page_number
      from kokushi_pdf_progress_pages pp
      left join kokushi_pdf_progress p on p.id = pp.progress_id
      where p.id is null
    `,
    progressToUnpublishedDocument: await sql`
      select p.id, p.user_id, p.document_id, d.status as document_status, s.status as subject_status
      from kokushi_pdf_progress p
      join kokushi_pdfs d on d.id = p.document_id
      join kokushi_subjects s on s.id = d.subject_id
      where d.status <> 'published' or s.status <> 'published'
    `,
    subjectAggregateMismatch: await sql`
      select p.id, p.subject_id as progress_subject_id, d.subject_id as document_subject_id
      from kokushi_pdf_progress p
      join kokushi_pdfs d on d.id = p.document_id
      where p.subject_id is distinct from d.subject_id
    `,
    duplicateDocumentPosition: await sql`
      select subject_id, order_index, count(*)::integer as count
      from kokushi_pdfs
      where status = 'published'
      group by subject_id, order_index
      having count(*) > 1
    `,
    invalidDocumentPositionSequence: await sql`
      select subject_id, min(order_index)::integer as min_position, max(order_index)::integer as max_position, count(*)::integer as document_count
      from kokushi_pdfs
      where status = 'published'
      group by subject_id
      having min(order_index) not in (0, 1)
        or max(order_index) - min(order_index) + 1 <> count(*)
    `,
    invalidProgressTimestampOrder: await sql`
      select id, created_at, first_opened_at, last_activity_at, completed_at, updated_at
      from kokushi_pdf_progress
      where (first_opened_at is not null and first_opened_at < created_at - interval '1 minute')
        or (last_activity_at is not null and last_activity_at < created_at - interval '1 minute')
        or (completed_at is not null and completed_at < created_at - interval '1 minute')
        or updated_at < created_at
    `,
  };

  const informational = {
    excludedPageHistory: countRows(await sql`
      select count(*)::integer as count
      from kokushi_pdf_progress_pages
      where excluded_by_page_count_reconciliation = true
    `),
    verifiedPdfJsDocuments: countRows(await sql`
      select count(*)::integer as count
      from kokushi_pdfs
      where page_count_source = 'pdfjs' and page_count_verified_at is not null
    `),
    unverifiedPublishedDocuments: countRows(await sql`
      select count(*)::integer as count
      from kokushi_pdfs
      where status = 'published' and file_url <> '' and page_count_source <> 'pdfjs'
    `),
  };

  const counters = Object.fromEntries(
    Object.entries(checks).map(([key, rows]) => [key, countRows(rows)]),
  );
  const blockerCount = Object.values(counters).reduce((sum, count) => sum + count, 0);
  const samples = Object.fromEntries(
    Object.entries(checks)
      .filter(([, rows]) => rows.length > 0)
      .map(([key, rows]) => [key, rows.slice(0, 20)]),
  );

  console.log(JSON.stringify({
    mode: "dry-run",
    blockerCount,
    counters,
    informational,
    samples,
  }, null, 2));

  if (blockerCount > 0) process.exitCode = 1;
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await sql.end();
  });
