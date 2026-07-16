import { expect, test } from "@playwright/test";
import { mkdir } from "node:fs/promises";
import path from "node:path";
import { db } from "../../../db";
import type { Context } from "../../../lib/trpc/context";
import { appRouter } from "../../../lib/trpc/routers/_app";
import {
  cleanupRegressionData,
  createUser,
  loginAs,
  REGRESSION_PREFIX,
  sql,
  uniqueId,
} from "../utils/regression-fixtures";
import { getMinimumReadingSeconds } from "../../../lib/kokushi-navi/monitoring";

const SCREENSHOT_DIR = path.join(process.cwd(), "artifacts", "kokushi-release");

async function capture(page: import("@playwright/test").Page, name: string) {
  if (process.env.KOKUSHI_RELEASE_GATE) return;
  await mkdir(SCREENSHOT_DIR, { recursive: true });
  const globalLoader = page.getByLabel("Memuat halaman");
  if (await globalLoader.count()) {
    await globalLoader.first().waitFor({ state: "hidden", timeout: 15_000 }).catch(() => undefined);
  }
  await page.screenshot({ path: path.join(SCREENSHOT_DIR, name), fullPage: true });
}

function callerForKokushi(user: { id: string; email: string; role: string }) {
  const context = {
    db,
    session: {
      user: {
        id: user.id,
        email: user.email,
        name: `Regression ${user.role}`,
        role: user.role,
        allowedMenus: ["kokushi-navi"],
        accessExpirationDate: new Date("2099-12-31"),
      },
      expires: "2099-12-31T00:00:00.000Z",
    },
  } as unknown as Context;
  return appRouter.createCaller(context);
}

async function cleanupPdfData() {
  await sql.begin(async (tx) => {
    await tx`delete from kokushi_pdf_progress_pages where progress_id in (
      select p.id from kokushi_pdf_progress p
      inner join users u on u.id = p.user_id
      where u.email like ${`${REGRESSION_PREFIX}-%@example.com`}
    )`;
    await tx`delete from kokushi_pdf_progress where user_id in (
      select id from users where email like ${`${REGRESSION_PREFIX}-%@example.com`}
    )`;
    await tx`delete from kokushi_pdfs where title_id like ${`${REGRESSION_PREFIX}-%`}`;
    await tx`delete from kokushi_subjects where name_id like ${`${REGRESSION_PREFIX}-%`}`;
  });
  await cleanupRegressionData();
}

async function seedPdfFixture(pageCount = 10) {
  const subjectId = crypto.randomUUID();
  const pdfId = crypto.randomUUID();
  const suffix = uniqueId("pdf");
  await sql`
    insert into kokushi_subjects (id, name, name_id, description, color_key, icon_path, order_index, status)
    values (${subjectId}, 'E2E PDF Subject', ${suffix}, 'E2E PDF subject', 'orange', 'M12 2L2 7l10 5 10-5-10-5z', 0, 'published')
  `;
  await sql`
    insert into kokushi_pdfs (id, subject_id, title, title_id, description, file_url, file_name, page_count, order_index, status)
    values (${pdfId}, ${subjectId}, 'E2E PDF Document', ${suffix}, 'E2E PDF document', 'https://example.com/e2e.pdf', 'e2e.pdf', ${pageCount}, 0, 'published')
  `;
  return { subjectId, pdfId };
}

async function seedProgressDiscoveryFixture(userId: string) {
  const subjectId = crypto.randomUUID();
  const completedSubjectId = crypto.randomUUID();
  const completedPdfId = crypto.randomUUID();
  const completedProgressId = crypto.randomUUID();
  const pdfIds = [crypto.randomUUID(), crypto.randomUUID(), crypto.randomUUID()];
  const suffix = uniqueId("pdf-discovery");
  await sql`
    insert into kokushi_subjects (id, name, name_id, description, color_key, icon_path, order_index, status)
    values (${subjectId}, 'E2E Progress Subject', ${suffix}, 'E2E progress discovery', 'orange', 'M12 2L2 7l10 5 10-5-10-5z', -100, 'published')
  `;
  await sql`
    insert into kokushi_subjects (id, name, name_id, description, color_key, icon_path, order_index, status)
    values (${completedSubjectId}, 'E2E Completed Subject', ${`${suffix}-completed`}, 'E2E completed subject', 'emerald', 'M12 2L2 7l10 5 10-5-10-5z', -99, 'published')
  `;
  for (let index = 0; index < pdfIds.length; index++) {
    await sql`
      insert into kokushi_pdfs (
        id, subject_id, title, title_id, description, file_url, file_name,
        page_count, page_count_source, page_count_verified_at, order_index, status
      )
      values (
        ${pdfIds[index]}, ${subjectId}, ${`E2E Document ${index + 1}`}, ${`${suffix}-${index + 1}`},
        'E2E document state', 'https://example.com/e2e.pdf', 'e2e.pdf',
        10, 'pdfjs', now(), ${index}, 'published'
      )
    `;
  }
  await sql`
    insert into kokushi_pdfs (
      id, subject_id, title, title_id, description, file_url, file_name,
      page_count, page_count_source, page_count_verified_at, order_index, status
    )
    values (
      ${completedPdfId}, ${completedSubjectId}, 'E2E Completed Document', ${`${suffix}-completed-document`},
      'E2E completed document', 'https://example.com/e2e.pdf', 'e2e.pdf',
      10, 'pdfjs', now(), 0, 'published'
    )
  `;

  const inProgressId = crypto.randomUUID();
  const completedId = crypto.randomUUID();
  await sql`
    insert into kokushi_pdf_progress (
      id, user_id, document_id, subject_id, status, first_opened_at, last_activity_at,
      last_page, total_pages, viewed_pages_count, progress_percent, active_reading_seconds,
      open_count, reached_end, highest_page_reached, last_credited_at
    )
    values (
      ${inProgressId}, ${userId}, ${pdfIds[1]}, ${subjectId}, 'in_progress', now(), now(),
      4, 10, 4, 40, 35, 1, false, 4, now()
    )
  `;
  await sql`
    insert into kokushi_pdf_progress (
      id, user_id, document_id, subject_id, status, first_opened_at, last_activity_at, completed_at,
      last_page, total_pages, viewed_pages_count, progress_percent, active_reading_seconds,
      open_count, reached_end, highest_page_reached, last_credited_at
    )
    values (
      ${completedProgressId}, ${userId}, ${completedPdfId}, ${completedSubjectId}, 'completed',
      now() - interval '2 hours', now() - interval '2 hours', now() - interval '2 hours',
      10, 10, 10, 100, ${getMinimumReadingSeconds(10)}, 1, true, 10, now()
    )
  `;
  await sql`
    insert into kokushi_pdf_progress (
      id, user_id, document_id, subject_id, status, first_opened_at, last_activity_at, completed_at,
      last_page, total_pages, viewed_pages_count, progress_percent, active_reading_seconds,
      open_count, reached_end, highest_page_reached, last_credited_at
    )
    values (
      ${completedId}, ${userId}, ${pdfIds[2]}, ${subjectId}, 'completed', now() - interval '1 hour',
      now() - interval '1 hour', now() - interval '1 hour',
      10, 10, 10, 100, ${getMinimumReadingSeconds(10)}, 1, true, 10, now()
    )
  `;
  for (let pageNumber = 1; pageNumber <= 4; pageNumber++) {
    await sql`
      insert into kokushi_pdf_progress_pages (progress_id, page_number)
      values (${inProgressId}, ${pageNumber})
    `;
  }
  for (let pageNumber = 1; pageNumber <= 10; pageNumber++) {
    await sql`
      insert into kokushi_pdf_progress_pages (progress_id, page_number)
      values (${completedId}, ${pageNumber})
    `;
  }
  for (let pageNumber = 1; pageNumber <= 10; pageNumber++) {
    await sql`
      insert into kokushi_pdf_progress_pages (progress_id, page_number)
      values (${completedProgressId}, ${pageNumber})
    `;
  }

  return { subjectId, pdfIds, suffix };
}

async function seedReaderExperienceFixture(userId: string) {
  const subjectId = crypto.randomUUID();
  const pdfIds = [crypto.randomUUID(), crypto.randomUUID(), crypto.randomUUID()];
  const progressId = crypto.randomUUID();
  const suffix = uniqueId("pdf-reader");
  await sql`
    insert into kokushi_subjects (id, name, name_id, description, color_key, icon_path, order_index, status)
    values (${subjectId}, 'E2E Reader Subject', ${suffix}, 'E2E reader experience', 'orange', 'M12 2L2 7l10 5 10-5-10-5z', -100, 'published')
  `;
  for (let index = 0; index < pdfIds.length; index++) {
    await sql`
      insert into kokushi_pdfs (
        id, subject_id, title, title_id, description, file_url, file_name,
        page_count, page_count_source, page_count_verified_at, order_index, status
      )
      values (
        ${pdfIds[index]}, ${subjectId}, ${`E2E Reader Document ${index + 1}`}, ${`${suffix}-${index + 1}`},
        'E2E reader state', ${index === 2 ? "/api/kokushi-navi/missing-pdf" : "/api/kokushi-navi/demo-pdf"},
        'reader.pdf', 14, 'pdfjs', now(), ${index}, 'published'
      )
    `;
  }
  await sql`
    insert into kokushi_pdf_progress (
      id, user_id, document_id, subject_id, status, first_opened_at, last_activity_at,
      last_page, total_pages, viewed_pages_count, progress_percent, active_reading_seconds,
      open_count, reached_end, highest_page_reached, last_credited_at
    )
    values (
      ${progressId}, ${userId}, ${pdfIds[0]}, ${subjectId}, 'in_progress', now(), now(),
      4, 14, 4, 29, 35, 1, false, 4, now()
    )
  `;
  for (let pageNumber = 1; pageNumber <= 4; pageNumber++) {
    await sql`
      insert into kokushi_pdf_progress_pages (progress_id, page_number)
      values (${progressId}, ${pageNumber})
    `;
  }
  return { subjectId, pdfIds, progressId };
}

async function progressRow(userId: string, pdfId: string) {
  const [row] = await sql`
    select * from kokushi_pdf_progress
    where user_id = ${userId} and document_id = ${pdfId}
  `;
  return row;
}

async function rewindCredit(userId: string, pdfId: string, seconds = 50) {
  await sql`
    update kokushi_pdf_progress
    set last_credited_at = now() - (${seconds} || ' seconds')::interval
    where user_id = ${userId} and document_id = ${pdfId}
  `;
}

test.describe.serial("PDF monitoring lifecycle hardening", () => {
  test.beforeEach(cleanupPdfData);
  test.afterEach(cleanupPdfData);

  test("open, page view, duplicate page, refresh resume, jump-end guard, valid completion, and admin monitoring", async ({ page }) => {
    const student = await createUser("user", { allowedMenus: ["kokushi-navi"] });
    const admin = await createUser("admin");
    const { pdfId } = await seedPdfFixture(10);
    const caller = callerForKokushi(student);

    await caller.kokushi.trackPdfProgress({
      pdfId,
      eventType: "open",
      page: 1,
      totalPages: 10,
      isVisible: true,
      isIdle: false,
      sessionId: "tab-a",
      eventId: "tab-a:1",
      sequence: 1,
      clientTimestamp: new Date().toISOString(),
    });

    let row = await progressRow(student.id, pdfId);
    expect(row.first_opened_at).toBeTruthy();
    expect(row.status).toBe("in_progress");
    expect(row.open_count).toBe(1);

    await rewindCredit(student.id, pdfId);
    await caller.kokushi.trackPdfProgress({
      pdfId,
      eventType: "page_view",
      page: 2,
      totalPages: 10,
      isVisible: true,
      isIdle: false,
      sessionId: "tab-a",
      eventId: "tab-a:2",
      sequence: 2,
      clientTimestamp: new Date().toISOString(),
    });
    await caller.kokushi.trackPdfProgress({
      pdfId,
      eventType: "page_view",
      page: 2,
      totalPages: 10,
      isVisible: true,
      isIdle: false,
      sessionId: "tab-a",
      eventId: "tab-a:2",
      sequence: 2,
      clientTimestamp: new Date().toISOString(),
    });

    const [{ page_count }] = await sql`
      select count(*)::integer as page_count
      from kokushi_pdf_progress_pages pp
      inner join kokushi_pdf_progress p on p.id = pp.progress_id
      where p.user_id = ${student.id} and p.document_id = ${pdfId} and pp.page_number = 2
    `;
    expect(page_count).toBe(1);

    row = await progressRow(student.id, pdfId);
    expect(row.last_page).toBe(2);
    expect(row.viewed_pages_count).toBe(2);
    expect(row.active_reading_seconds).toBeLessThanOrEqual(35);

    const progress = await caller.kokushi.getProgress({ pdfId });
    expect(progress?.lastPage).toBe(2);

    await rewindCredit(student.id, pdfId);
    await caller.kokushi.trackPdfProgress({
      pdfId,
      eventType: "complete",
      page: 10,
      totalPages: 10,
      isVisible: true,
      isIdle: false,
      sessionId: "tab-a",
      eventId: "tab-a:3",
      sequence: 3,
      clientTimestamp: new Date().toISOString(),
    });
    row = await progressRow(student.id, pdfId);
    expect(row.reached_end).toBe(true);
    expect(row.completed_at).toBeNull();

    for (let pageNumber = 3; pageNumber <= 10; pageNumber++) {
      await caller.kokushi.trackPdfProgress({
        pdfId,
        eventType: pageNumber === 10 ? "complete" : "page_view",
        page: pageNumber,
        totalPages: 10,
        isVisible: true,
        isIdle: false,
        sessionId: "tab-a",
        eventId: `tab-a:fill:${pageNumber}`,
        sequence: 10 + pageNumber,
        clientTimestamp: new Date().toISOString(),
      });
    }
    await sql`
      update kokushi_pdf_progress
      set active_reading_seconds = ${getMinimumReadingSeconds(10)},
          last_credited_at = now() - interval '50 seconds'
      where user_id = ${student.id} and document_id = ${pdfId}
    `;
    await caller.kokushi.trackPdfProgress({
      pdfId,
      eventType: "complete",
      page: 10,
      totalPages: 10,
      isVisible: true,
      isIdle: false,
      sessionId: "tab-a",
      eventId: "tab-a:complete",
      sequence: 99,
      clientTimestamp: new Date().toISOString(),
    });

    row = await progressRow(student.id, pdfId);
    expect(row.completed_at).toBeTruthy();
    const completedAt = new Date(row.completed_at as string | Date).getTime();

    await rewindCredit(student.id, pdfId);
    await caller.kokushi.trackPdfProgress({
      pdfId,
      eventType: "complete",
      page: 10,
      totalPages: 10,
      isVisible: true,
      isIdle: false,
      sessionId: "tab-a",
      eventId: "tab-a:complete-repeat",
      sequence: 100,
      clientTimestamp: new Date().toISOString(),
    });
    row = await progressRow(student.id, pdfId);
    expect(new Date(row.completed_at as string | Date).getTime()).toBe(completedAt);

    await loginAs(page, admin.email);
    await page.goto(`/admin/kokushi-navi/monitoring?tab=students&search=${encodeURIComponent(student.email)}`);
    await expect(page.getByRole("heading", { name: "Monitoring PDF" })).toBeVisible();
    await expect(page.getByText(student.email)).toBeVisible();
    await expect(page.getByRole("row").filter({ hasText: student.email }).getByText("1 selesai")).toBeVisible();
  });

  test("server credit guard prevents two tabs from doubling active reading time", async () => {
    const student = await createUser("user", { allowedMenus: ["kokushi-navi"] });
    const { pdfId } = await seedPdfFixture(10);
    const caller = callerForKokushi(student);

    await caller.kokushi.trackPdfProgress({
      pdfId,
      eventType: "open",
      page: 1,
      totalPages: 10,
      isVisible: true,
      isIdle: false,
      sessionId: "tab-a",
      eventId: "tab-a:1",
      sequence: 1,
      clientTimestamp: new Date().toISOString(),
    });
    await rewindCredit(student.id, pdfId, 50);

    await Promise.all([
      caller.kokushi.trackPdfProgress({
        pdfId,
        eventType: "heartbeat",
        page: 2,
        totalPages: 10,
        isVisible: true,
        isIdle: false,
        sessionId: "tab-a",
        eventId: "tab-a:2",
        sequence: 2,
        clientTimestamp: new Date().toISOString(),
      }),
      caller.kokushi.trackPdfProgress({
        pdfId,
        eventType: "heartbeat",
        page: 3,
        totalPages: 10,
        isVisible: true,
        isIdle: false,
        sessionId: "tab-b",
        eventId: "tab-b:1",
        sequence: 1,
        clientTimestamp: new Date().toISOString(),
      }),
    ]);

    const row = await progressRow(student.id, pdfId);
    expect(row.active_reading_seconds).toBeLessThanOrEqual(35);
    expect(row.viewed_pages_count).toBeGreaterThanOrEqual(2);
  });

  test("actual PDF page count reconciles metadata, progress, aggregates, and continue reading", async () => {
    const student = await createUser("user", { allowedMenus: ["kokushi-navi"] });
    const { subjectId, pdfId } = await seedPdfFixture(18);
    const caller = callerForKokushi(student);

    await caller.kokushi.trackPdfProgress({
      pdfId,
      eventType: "open",
      page: 1,
      totalPages: 18,
      isVisible: true,
      isIdle: false,
      sessionId: "tab-reconcile",
      eventId: "tab-reconcile:1",
      sequence: 1,
      clientTimestamp: new Date().toISOString(),
    });
    await caller.kokushi.trackPdfProgress({
      pdfId,
      eventType: "page_view",
      page: 2,
      totalPages: 18,
      isVisible: true,
      isIdle: false,
      sessionId: "tab-reconcile",
      eventId: "tab-reconcile:2",
      sequence: 2,
      clientTimestamp: new Date().toISOString(),
    });

    const result = await caller.kokushi.reportPdfPageCount({ pdfId, actualTotalPages: 1 });
    expect(result).toMatchObject({
      totalPages: 1,
      previousTotalPages: 18,
      reconciled: true,
    });

    const [document] = await sql`
      select page_count, page_count_source, page_count_verified_at, page_count_mismatch, previous_page_count
      from kokushi_pdfs
      where id = ${pdfId}
    `;
    expect(document).toMatchObject({
      page_count: 1,
      page_count_source: "pdfjs",
      page_count_mismatch: false,
      previous_page_count: 18,
    });
    expect(document.page_count_verified_at).toBeTruthy();

    const row = await progressRow(student.id, pdfId);
    expect(row.total_pages).toBe(1);
    expect(row.last_page).toBe(1);
    expect(row.highest_page_reached).toBe(1);
    expect(row.viewed_pages_count).toBe(1);
    expect(row.progress_percent).toBe(100);
    expect(row.reached_end).toBe(true);
    expect(row.completed_at).toBeNull();

    const pageHistory = await sql`
      select page_number, excluded_by_page_count_reconciliation
      from kokushi_pdf_progress_pages
      where progress_id = ${row.id}
      order by page_number
    `;
    expect(pageHistory).toEqual([
      expect.objectContaining({ page_number: 1, excluded_by_page_count_reconciliation: false }),
      expect.objectContaining({ page_number: 2, excluded_by_page_count_reconciliation: true }),
    ]);

    const subjects = await caller.kokushi.listSubjects();
    const aggregate = subjects.find((item) => item.id === subjectId);
    expect(aggregate).toMatchObject({
      totalDocuments: 1,
      startedDocuments: 1,
      completedDocuments: 0,
      progressPercent: 100,
      learningStatus: "in_progress",
    });
    expect(aggregate?.lastOpenedDocument).toMatchObject({ id: pdfId, totalPages: 1 });

    const subject = await caller.kokushi.getSubject({ subjectId });
    expect(subject.pdfs[0]).toMatchObject({
      id: pdfId,
      totalPages: 1,
      lastPage: 1,
      progressPercent: 100,
      learningStatus: "in_progress",
      isCompleted: false,
    });

    await expect(caller.kokushi.getContinueReading()).resolves.toMatchObject({
      id: pdfId,
      subjectId,
      totalPages: 1,
      lastPage: 1,
      progressPercent: 100,
    });
  });

  test("homepage and subject detail expose progress, continue reading, and contextual CTAs", async ({ page }) => {
    const student = await createUser("user", { allowedMenus: ["kokushi-navi"] });
    const { subjectId, suffix } = await seedProgressDiscoveryFixture(student.id);
    await loginAs(page, student.email);

    await page.goto("/kokushi-navi");
    await expect(page.getByRole("heading", { name: "Lanjutkan Belajar" })).toBeVisible();
    await expect(page.getByText(`${suffix}-2`, { exact: true })).toBeVisible();
    const subjectCard = page.locator(`a[href="/kokushi-navi/${subjectId}"]`);
    await expect(subjectCard.getByText("Sedang Dipelajari", { exact: true })).toBeVisible();
    await expect(subjectCard.getByText("1 dari 3 materi selesai", { exact: true })).toBeVisible();
    await expect(subjectCard.getByText("Lanjutkan →", { exact: true })).toBeVisible();
    const completedSubjectCard = page.getByRole("link").filter({ hasText: `${suffix}-completed` });
    await expect(completedSubjectCard.getByText("Selesai", { exact: true })).toBeVisible();
    await expect(completedSubjectCard.getByText("Lihat Kembali →", { exact: true })).toBeVisible();
    await capture(page, "01-home-progress-and-continue.png");

    await page.goto(`/kokushi-navi/${subjectId}`);
    await expect(page.getByText("Mulai Membaca", { exact: true })).toBeVisible();
    await expect(page.getByText("Lanjutkan", { exact: true })).toBeVisible();
    await expect(page.getByText("Baca Ulang", { exact: true })).toBeVisible();
    await expect(page.getByText("Halaman 4 dari 10", { exact: true })).toBeVisible();
    await expect(page.getByText("Materi selesai", { exact: true })).toBeVisible();
    await capture(page, "02-detail-three-cta-states.png");
  });

  test("reader provides resume choice, live save feedback, completion guidance, next CTA, and error recovery", async ({ page }) => {
    test.setTimeout(60_000);
    const student = await createUser("user", { allowedMenus: ["kokushi-navi"] });
    const { subjectId, pdfIds, progressId } = await seedReaderExperienceFixture(student.id);
    await loginAs(page, student.email);

    await page.goto(`/kokushi-navi/${subjectId}/${pdfIds[0]}`);
    await expect(page.getByRole("dialog", { name: "Lanjutkan dari halaman 4?" })).toBeVisible();
    await capture(page, "03-reader-resume.png");
    await page.getByRole("button", { name: "Lanjutkan", exact: true }).click();
    await expect(page.getByLabel("Nomor halaman")).toHaveValue("4");
    await expect(page.getByText("Progres tersimpan", { exact: true }).first()).toBeVisible();
    await expect(page.getByText("Baca minimal 85% halaman dan capai bagian akhir agar materi selesai.", { exact: true })).toBeVisible();
    await capture(page, "04-reader-live-progress-saved.png");

    await sql`
      update kokushi_pdf_progress
      set last_page = 14,
          reached_end = true,
          highest_page_reached = 14,
          last_activity_at = now(),
          updated_at = now()
      where id = ${progressId}
    `;
    await page.reload();
    await expect(page.getByRole("dialog", { name: /Lanjutkan dari halaman \d+\?/ })).toBeVisible();
    await page.getByRole("button", { name: "Mulai dari Awal" }).click();
    await expect(page.getByText("Beberapa halaman belum tercatat dibaca. Lengkapi bagian yang terlewat.", { exact: true })).toBeVisible();
    await capture(page, "05-reader-incomplete-feedback.png");

    await sql`
      update kokushi_pdf_progress
      set status = 'completed',
          completed_at = now(),
          last_page = 14,
          total_pages = 14,
          viewed_pages_count = 14,
          progress_percent = 100,
          active_reading_seconds = ${getMinimumReadingSeconds(14)},
          reached_end = true,
          highest_page_reached = 14,
          last_activity_at = now(),
          updated_at = now()
      where id = ${progressId}
    `;
    for (let pageNumber = 5; pageNumber <= 14; pageNumber++) {
      await sql`
        insert into kokushi_pdf_progress_pages (progress_id, page_number)
        values (${progressId}, ${pageNumber})
        on conflict do nothing
      `;
    }

    await page.reload();
    const completionResumeDialog = page.getByRole("dialog", { name: /Lanjutkan dari halaman \d+\?/ });
    if (await completionResumeDialog.isVisible()) {
      await page.getByRole("button", { name: "Mulai dari Awal" }).click();
    }
    await expect(page.locator("span").filter({ hasText: /^Selesai$/ })).toBeVisible();
    await expect(page.getByRole("link", { name: "Lanjut ke Materi Berikutnya" })).toHaveAttribute("href", `/kokushi-navi/${subjectId}/${pdfIds[1]}`);
    await capture(page, "06-reader-completion-next.png");

    await page.goto(`/kokushi-navi/${subjectId}/${pdfIds[2]}`);
    await expect(page.getByRole("heading", { name: "Dokumen gagal dimuat" })).toBeVisible();
    await expect(page.getByRole("button", { name: "Coba Lagi" })).toBeVisible();
    await expect(page.getByRole("link", { name: "Kembali ke Daftar" })).toHaveAttribute("href", `/kokushi-navi/${subjectId}`);
    await capture(page, "07-reader-pdf-error.png");
  });

  test("mobile reader drawer, toolbar, keyboard navigation, and responsive layouts remain usable", async ({ page }) => {
    test.setTimeout(60_000);
    const student = await createUser("user", { allowedMenus: ["kokushi-navi"] });
    const { subjectId, pdfIds } = await seedReaderExperienceFixture(student.id);
    await loginAs(page, student.email);
    await page.setViewportSize({ width: 360, height: 800 });

    await page.goto("/kokushi-navi");
    await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);

    await page.goto(`/kokushi-navi/${subjectId}/${pdfIds[0]}`);
    await page.getByRole("button", { name: "Mulai dari Awal" }).click();
    await expect(page.getByRole("button", { name: "Perbesar" })).toBeVisible();
    await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);

    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/kokushi-navi");
    await capture(page, "08-mobile-home.png");

    await page.goto(`/kokushi-navi/${subjectId}`);
    await capture(page, "09-mobile-detail.png");

    await page.goto(`/kokushi-navi/${subjectId}/${pdfIds[0]}`);
    const resumeButton = page.getByRole("button", { name: "Mulai dari Awal" });
    if (await resumeButton.isVisible()) {
      await resumeButton.click();
    }
    const toolbarButtons = page.getByRole("button", { name: /Halaman sebelumnya|Halaman berikutnya|Perkecil|Perbesar|Reset zoom/ });
    const buttonCount = await toolbarButtons.count();
    for (let index = 0; index < buttonCount; index++) {
      const box = await toolbarButtons.nth(index).boundingBox();
      expect(box?.height ?? 0).toBeGreaterThanOrEqual(44);
      expect(box?.width ?? 0).toBeGreaterThanOrEqual(44);
    }
    await capture(page, "10-mobile-reader.png");

    const drawerButton = page.getByRole("button", { name: "Daftar dokumen", exact: true });
    await drawerButton.click();
    await expect(drawerButton).toHaveAttribute("aria-expanded", "true");
    const drawer = page.getByRole("complementary");
    await expect(drawer).toBeVisible();
    await expect.poll(async () => (await drawer.boundingBox())?.x ?? -999).toBeGreaterThanOrEqual(0);
    await capture(page, "11-mobile-reader-drawer.png");
    await page.getByRole("button", { name: "Tutup daftar dokumen" }).first().click();
    await expect(drawerButton).toBeFocused();

    await page.locator(".react-pdf__Page").first().click();
    await page.keyboard.press("ArrowRight");
    await expect(page.getByLabel("Nomor halaman")).toHaveValue("2");

    await page.setViewportSize({ width: 844, height: 390 });
    await expect(page.getByRole("button", { name: "Perbesar" })).toBeVisible();
    await capture(page, "12-mobile-reader-landscape.png");
  });

  test("empty subject state is explicit", async ({ page }) => {
    const student = await createUser("user", { allowedMenus: ["kokushi-navi"] });
    const subjectId = crypto.randomUUID();
    const suffix = uniqueId("pdf-empty");
    await sql`
      insert into kokushi_subjects (id, name, name_id, description, color_key, icon_path, order_index, status)
      values (${subjectId}, 'E2E Empty Subject', ${suffix}, 'No documents yet', 'orange', 'M12 2L2 7l10 5 10-5-10-5z', -100, 'published')
    `;
    await loginAs(page, student.email);
    await page.goto(`/kokushi-navi/${subjectId}`);
    await expect(page.getByText("Materi segera hadir", { exact: true })).toBeVisible();
    await capture(page, "13-empty-subject.png");
  });

  test("hidden and idle events reset the credit window without retroactive payment", async () => {
    const student = await createUser("user", { allowedMenus: ["kokushi-navi"] });
    const { pdfId } = await seedPdfFixture(10);
    const caller = callerForKokushi(student);

    await caller.kokushi.trackPdfProgress({
      pdfId,
      eventType: "open",
      page: 1,
      totalPages: 10,
      isVisible: true,
      isIdle: false,
      sessionId: "tab-a",
      eventId: "tab-a:1",
      sequence: 1,
      clientTimestamp: new Date().toISOString(),
    });
    await rewindCredit(student.id, pdfId, 50);
    await caller.kokushi.trackPdfProgress({
      pdfId,
      eventType: "heartbeat",
      page: 1,
      totalPages: 10,
      isVisible: false,
      isIdle: false,
      sessionId: "tab-a",
      eventId: "tab-a:hidden",
      sequence: 2,
      clientTimestamp: new Date().toISOString(),
    });

    let row = await progressRow(student.id, pdfId);
    expect(row.active_reading_seconds).toBe(0);

    await caller.kokushi.trackPdfProgress({
      pdfId,
      eventType: "heartbeat",
      page: 1,
      totalPages: 10,
      isVisible: true,
      isIdle: true,
      sessionId: "tab-a",
      eventId: "tab-a:idle",
      sequence: 3,
      clientTimestamp: new Date().toISOString(),
    });
    row = await progressRow(student.id, pdfId);
    expect(row.active_reading_seconds).toBe(0);
  });

  test("authorization rejects guest admin monitoring and invalid payloads", async ({ page }) => {
    await page.goto("/admin/kokushi-navi/monitoring");
    await expect(page).toHaveURL(/\/login/);

    const student = await createUser("user", { allowedMenus: ["kokushi-navi"] });
    const { pdfId } = await seedPdfFixture(10);
    const caller = callerForKokushi(student);

    await expect(caller.kokushi.trackPdfProgress({
      pdfId,
      eventType: "page_view",
      page: 11,
      totalPages: 10,
      isVisible: true,
      isIdle: false,
      sessionId: "tab-a",
      eventId: "tab-a:bad",
      sequence: 1,
      clientTimestamp: new Date().toISOString(),
    })).rejects.toThrow();
  });
});
