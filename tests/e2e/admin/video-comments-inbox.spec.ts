import { expect, test, type Page } from "@playwright/test";
import { randomUUID } from "node:crypto";
import { sql } from "../utils/regression-fixtures";

const student = {
  email: "video.student@example.com",
  password: "videopassword123",
};

const admin = {
  email: "video.admin@example.com",
  password: "adminvideo123",
};

const GROUP_JLPT = "a1b2c3d4-0001-4000-8000-000000000001";
const PLAYLIST_N5_STARTER = "8d35252b-4e58-43ad-9dc8-6f09f9b60f1f";
const VIDEO_POLA = "15e67e3e-01cb-4b78-9ce0-d01976bc8f90";

async function login(page: Page, credentials: { email: string; password: string }, nextPath: string) {
  await page.context().clearCookies();
  const csrfRes = await page.request.get("/api/auth/csrf");
  expect(csrfRes.ok()).toBeTruthy();
  const { csrfToken } = await csrfRes.json();

  const signInRes = await page.request.post("/api/auth/callback/credentials", {
    form: {
      csrfToken,
      email: credentials.email,
      password: credentials.password,
      redirect: "false",
      json: "true",
    },
    maxRedirects: 0,
    failOnStatusCode: false,
  });

  expect([200, 302]).toContain(signInRes.status());
  await page.goto(nextPath);
  await page.addStyleTag({
    content: '[aria-label="Memuat halaman"] { display: none !important; pointer-events: none !important; }',
  });
}

async function commentRow(content: string) {
  const rows = await sql<{
    id: string;
    is_read: boolean;
    read_at: Date | null;
    admin_replied_at: Date | null;
    admin_reply: string | null;
    replied_by: string | null;
    reply_updated_at: Date | null;
    reply_updated_by: string | null;
  }[]>`
    select id, is_read, read_at, admin_replied_at, admin_reply, replied_by, reply_updated_at, reply_updated_by
    from video_comments
    where content = ${content}
    order by created_at desc
    limit 1
  `;
  return rows[0] ?? null;
}

async function seededStudentId() {
  const [user] = await sql<{ id: string }[]>`select id from users where email = ${student.email} limit 1`;
  if (!user) throw new Error("Seeded video student not found");
  return user.id;
}

async function unansweredCount() {
  const [row] = await sql<{ count: number }[]>`select count(*)::integer as count from video_comments where admin_replied_at is null`;
  return Number(row?.count ?? 0);
}

test.describe("video comment inbox lifecycle", () => {
  test("student comment becomes admin inbox work, read, replied, edited, and visible to student", async ({ page }) => {
    const stamp = Date.now();
    const content = `E2E inbox comment ${stamp}`;
    const firstReply = `E2E inbox reply ${stamp}`;
    const editedReply = `E2E inbox edited reply ${stamp}`;

    await sql`delete from video_comments where content = ${content}`;

    try {
      await login(page, student, `/video/${GROUP_JLPT}/${PLAYLIST_N5_STARTER}/${VIDEO_POLA}`);
      await page.getByRole("button", { name: /Diskusi/ }).click();
      await page.getByPlaceholder("Tulis pertanyaan atau komentar...").fill(content);
      await page.getByRole("button", { name: "Kirim" }).click();
      await expect(page.getByText(content)).toBeVisible();

      await expect.poll(async () => {
        const row = await commentRow(content);
        return row ? { isRead: row.is_read, replied: Boolean(row.admin_replied_at) } : null;
      }).toEqual({ isRead: false, replied: false });

      await login(page, admin, `/admin/video/komentar?search=${encodeURIComponent(content)}&replyStatus=all`);
      await expect(page.getByRole("heading", { name: "Inbox Komentar" })).toBeVisible();
      await expect(page.getByText(content)).toBeVisible();

      await page.getByRole("button").filter({ hasText: content }).first().click();
      await expect(page.getByText("Komentar siswa", { exact: true })).toBeVisible();

      await expect.poll(async () => (await commentRow(content))?.is_read).toBe(true);
      await expect.poll(async () => Boolean((await commentRow(content))?.read_at)).toBe(true);

      await page.getByPlaceholder("Tulis jawaban yang akan terlihat oleh siswa...").fill(firstReply);
      await page.getByRole("button", { name: "Balas komentar" }).click();
      await expect(page.getByText("Balasan terlihat oleh siswa")).toBeVisible();
      await expect(page.locator("p").filter({ hasText: firstReply })).toBeVisible();

      await expect.poll(async () => {
        const row = await commentRow(content);
        return row ? {
          isRead: row.is_read,
          replied: Boolean(row.admin_replied_at),
          reply: row.admin_reply,
          hasRepliedBy: Boolean(row.replied_by),
          hasReplyUpdatedAt: Boolean(row.reply_updated_at),
          hasReplyUpdatedBy: Boolean(row.reply_updated_by),
        } : null;
      }).toEqual({
        isRead: true,
        replied: true,
        reply: firstReply,
        hasRepliedBy: true,
        hasReplyUpdatedAt: false,
        hasReplyUpdatedBy: false,
      });
      const firstRepliedAt = (await commentRow(content))?.admin_replied_at?.toISOString();

      await login(page, student, `/video/${GROUP_JLPT}/${PLAYLIST_N5_STARTER}/${VIDEO_POLA}`);
      await page.getByRole("button", { name: /Diskusi/ }).click();
      await expect(page.getByText(content)).toBeVisible();
      await expect(page.getByText(firstReply)).toBeVisible();

      await login(page, admin, `/admin/video/komentar?search=${encodeURIComponent(content)}&replyStatus=all`);
      await page.getByRole("button").filter({ hasText: content }).first().click();
      await page.getByPlaceholder("Tulis jawaban yang akan terlihat oleh siswa...").fill(editedReply);
      await page.getByRole("button", { name: "Simpan balasan" }).click();
      await expect(page.locator("p").filter({ hasText: editedReply })).toBeVisible();

      await expect.poll(async () => {
        const row = await commentRow(content);
        return row ? {
          repliedAtUnchanged: row.admin_replied_at?.toISOString() === firstRepliedAt,
          hasReplyUpdatedAt: Boolean(row.reply_updated_at),
          hasReplyUpdatedBy: Boolean(row.reply_updated_by),
          reply: row.admin_reply,
        } : null;
      }).toEqual({
        repliedAtUnchanged: true,
        hasReplyUpdatedAt: true,
        hasReplyUpdatedBy: true,
        reply: editedReply,
      });

      await login(page, student, `/video/${GROUP_JLPT}/${PLAYLIST_N5_STARTER}/${VIDEO_POLA}`);
      await page.getByRole("button", { name: /Diskusi/ }).click();
      await expect(page.getByText(content)).toBeVisible();
      await expect(page.getByText(editedReply)).toBeVisible();
    } finally {
      await sql`delete from video_comments where content = ${content}`;
    }
  });

  test("sidebar badge counts unanswered comments and does not drop after mark read", async ({ page }) => {
    const stamp = Date.now();
    const content = `E2E badge unanswered ${stamp}`;
    const before = await unansweredCount();

    await sql`
      insert into video_comments (id, video_id, user_id, content, is_read, created_at, updated_at)
      values (${randomUUID()}, ${VIDEO_POLA}, ${await seededStudentId()}, ${content}, false, now(), now())
    `;

    try {
      await login(page, admin, "/admin/video/dashboard");
      await expect(page.locator('aside a[href="/admin/video/komentar"]').filter({ hasText: String(before + 1) }).first()).toBeVisible();

      await page.goto(`/admin/video/komentar?search=${encodeURIComponent(content)}&replyStatus=all`);
      await page.getByRole("button").filter({ hasText: content }).first().click();
      await expect.poll(unansweredCount).toBe(before + 1);

      await page.getByPlaceholder("Tulis jawaban yang akan terlihat oleh siswa...").fill(`E2E badge reply ${stamp}`);
      await page.getByRole("button", { name: "Balas komentar" }).click();
      await expect.poll(unansweredCount).toBe(before);
    } finally {
      await sql`delete from video_comments where content = ${content}`;
    }
  });

  test("priority sorting keeps oldest unanswered above newer comments", async ({ page }) => {
    const prefix = `E2E priority ${Date.now()}`;
    const userId = await seededStudentId();
    const oldUnanswered = `${prefix} old unanswered`;
    const newUnanswered = `${prefix} new unanswered`;
    const answered = `${prefix} answered`;
    const unreadAnswered = `${prefix} unread answered`;

    await sql.begin(async (tx) => {
      await tx`delete from video_comments where content like ${`${prefix}%`}`;
      await tx`
        insert into video_comments (id, video_id, user_id, content, is_read, created_at, updated_at)
        values (${randomUUID()}, ${VIDEO_POLA}, ${userId}, ${oldUnanswered}, true, now() - interval '5 days', now() - interval '5 days')
      `;
      await tx`
        insert into video_comments (id, video_id, user_id, content, is_read, created_at, updated_at)
        values (${randomUUID()}, ${VIDEO_POLA}, ${userId}, ${newUnanswered}, false, now() - interval '1 hour', now() - interval '1 hour')
      `;
      await tx`
        insert into video_comments (id, video_id, user_id, content, admin_reply, admin_replied_at, is_read, read_at, created_at, updated_at)
        values (${randomUUID()}, ${VIDEO_POLA}, ${userId}, ${answered}, 'done', now() - interval '30 minutes', true, now() - interval '30 minutes', now() - interval '30 minutes', now() - interval '30 minutes')
      `;
      await tx`
        insert into video_comments (id, video_id, user_id, content, admin_reply, admin_replied_at, is_read, created_at, updated_at)
        values (${randomUUID()}, ${VIDEO_POLA}, ${userId}, ${unreadAnswered}, 'done unread', now() - interval '10 minutes', false, now() - interval '10 minutes', now() - interval '10 minutes')
      `;
    });

    try {
      await login(page, admin, `/admin/video/komentar?search=${encodeURIComponent(prefix)}&replyStatus=all`);
      const rows = page.locator("button").filter({ hasText: prefix });
      await expect(rows).toHaveCount(4);
      await expect(rows.nth(0)).toContainText(oldUnanswered);
      await expect(rows.nth(1)).toContainText(newUnanswered);
      await expect(rows.nth(2)).toContainText(unreadAnswered);
      await expect(rows.nth(3)).toContainText(answered);
    } finally {
      await sql`delete from video_comments where content like ${`${prefix}%`}`;
    }
  });

  test("focus refresh picks up count changes from another session", async ({ page }) => {
    const stamp = Date.now();
    const content = `E2E cross session ${stamp}`;
    const before = await unansweredCount();
    const userId = await seededStudentId();

    await login(page, admin, "/admin/video/dashboard");

    await sql`
      insert into video_comments (id, video_id, user_id, content, is_read, created_at, updated_at)
      values (${randomUUID()}, ${VIDEO_POLA}, ${userId}, ${content}, false, now(), now())
    `;

    try {
      await expect(page.locator('aside a[href="/admin/video/komentar"]').filter({ hasText: String(before + 1) }).first()).toBeVisible({ timeout: 35_000 });

      await sql`
        update video_comments
        set admin_reply = 'answered from other session',
            admin_replied_at = now(),
            is_read = true,
            read_at = coalesce(read_at, now()),
            updated_at = now()
        where content = ${content}
      `;

      if (before > 0) {
        await expect(page.locator('aside a[href="/admin/video/komentar"]').filter({ hasText: String(before) }).first()).toBeVisible({ timeout: 35_000 });
      } else {
        await expect(page.locator('aside a[href="/admin/video/komentar"]').filter({ hasText: "1" })).toHaveCount(0, { timeout: 35_000 });
      }
    } finally {
      await sql`delete from video_comments where content = ${content}`;
    }
  });
});
