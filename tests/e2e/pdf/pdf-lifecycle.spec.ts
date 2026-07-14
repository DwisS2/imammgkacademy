import { expect, test } from "@playwright/test";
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
