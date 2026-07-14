import { expect, test } from "@playwright/test";
import { randomUUID } from "node:crypto";
import { db } from "../../../db";
import type { Context } from "../../../lib/trpc/context";
import { appRouter } from "../../../lib/trpc/routers/_app";
import { createUser, loginAs, sql, uniqueId } from "../utils/regression-fixtures";

type TestUser = { id: string; email: string; role: string };

function callerForTheory(user: TestUser, allowedMenus: string[] = ["theory"]) {
  const context = {
    db,
    session: {
      user: {
        id: user.id,
        email: user.email,
        name: `Theory ${user.role}`,
        role: user.role,
        allowedMenus,
        accessExpirationDate: new Date("2099-12-31"),
      },
      expires: "2099-12-31T00:00:00.000Z",
    },
  } as unknown as Context;
  return appRouter.createCaller(context);
}

async function cleanupTheory(prefix: string) {
  await sql.begin(async (tx) => {
    await tx`delete from theory_quiz_answers where attempt_id in (select id from theory_quiz_attempts where user_id in (select id from users where email like ${`${prefix}-%@example.com`}))`;
    await tx`delete from theory_quiz_attempt_questions where attempt_id in (select id from theory_quiz_attempts where user_id in (select id from users where email like ${`${prefix}-%@example.com`}))`;
    await tx`delete from theory_quiz_attempts where user_id in (select id from users where email like ${`${prefix}-%@example.com`})`;
    await tx`delete from theory_item_progress where item_id like ${`${prefix}%`}`;
    await tx`delete from theory_lesson_progress where user_id in (select id from users where email like ${`${prefix}-%@example.com`}) or last_item_id like ${`${prefix}%`}`;
    await tx`delete from theory_bookmarks where item_id like ${`${prefix}%`}`;
    await tx`delete from theory_overrides where item_id like ${`${prefix}%`}`;
    await tx`delete from theory_items where id like ${`${prefix}%`}`;
    await tx`delete from users where email like ${`${prefix}-%@example.com`}`;
  });
}

async function seedTheoryItems(prefix: string) {
  const items = {
    first: `${prefix}-item-active-1`,
    second: `${prefix}-item-active-2`,
    draft: `${prefix}-item-draft`,
    archived: `${prefix}-item-archived`,
    unused: `${prefix}-item-unused`,
  };
  await sql`
    insert into theory_items
      (id, source, source_url, level, level_number, type, type_label, unit, item_id, position, title, reading, meaning, data, status, is_archived, archived_at, published_at, content_version)
    values
      (${items.first}, 'e2e', '', 'n5', 5, 'kanji', 'Kanji', 91, 1, 1, 'E2E Theory One', 'ひとつ', 'original answer', '{}'::jsonb, 'published', false, null, now(), 1),
      (${items.second}, 'e2e', '', 'n5', 5, 'kanji', 'Kanji', 91, 2, 2, 'E2E Theory Two', 'ふたつ', 'fallback answer', '{}'::jsonb, 'published', false, null, now(), 1),
      (${items.draft}, 'e2e', '', 'n5', 5, 'kanji', 'Kanji', 91, 3, 3, 'E2E Theory Draft', 'draft', 'draft answer', '{}'::jsonb, 'draft', false, null, now(), 1),
      (${items.archived}, 'e2e', '', 'n5', 5, 'kanji', 'Kanji', 91, 4, 4, 'E2E Theory Archived', 'archived', 'archived answer', '{}'::jsonb, 'archived', true, now(), now(), 1),
      (${items.unused}, 'e2e', '', 'n5', 5, 'kanji', 'Kanji', 92, 1, 1, 'E2E Theory Unused', 'unused', 'unused answer', '{}'::jsonb, 'published', false, null, now(), 1)
  `;
  return items;
}

test.describe.serial("theory lifecycle and monitoring", () => {
  const prefix = uniqueId("theory");
  let student: Awaited<ReturnType<typeof createUser>>;
  let admin: Awaited<ReturnType<typeof createUser>>;
  let items: Awaited<ReturnType<typeof seedTheoryItems>>;

  test.beforeAll(async () => {
    student = await createUser("user", { email: `${prefix}-student@example.com`, allowedMenus: ["theory"] });
    admin = await createUser("admin", { email: `${prefix}-admin@example.com`, allowedMenus: ["theory"] });
    items = await seedTheoryItems(prefix);
  });

  test.afterAll(async () => {
    await cleanupTheory(prefix);
  });

  test("uses active denominators, snapshots quiz answers, archives used items, and falls back resume", async () => {
    const userCaller = callerForTheory(student);
    const adminCaller = callerForTheory(admin);

    const opened = await userCaller.theory.trackItemOpened({
      itemId: items.first,
      level: "n5",
      type: "kanji",
      unit: 91,
    });
    expect(opened.totalItems).toBe(2);
    expect(opened.itemsViewed).toBe(1);

    const attempt = await userCaller.theory.startQuizAttempt({
      level: "n5",
      type: "kanji",
      unit: 91,
      questions: [{ itemId: items.first, questionKind: "meaning" }],
    });
    await sql`update theory_items set meaning = 'edited answer', content_version = content_version + 1 where id = ${items.first}`;

    const submitted = await userCaller.theory.submitQuizAttempt({
      attemptId: attempt.attemptId,
      durationSeconds: 12,
      answers: [{ itemId: items.first, questionKind: "meaning", selectedAnswer: "original answer", durationSeconds: 12 }],
    });
    expect(submitted.score).toBe(100);

    const [answer] = await sql<{ correct_answer: string; question_text: string }[]>`
      select correct_answer, question_text from theory_quiz_answers where attempt_id = ${attempt.attemptId}
    `;
    expect(answer.correct_answer).toBe("original answer");
    expect(answer.question_text).toBe("E2E Theory One");

    const archived = await adminCaller.adminTheory.deleteItem({ id: items.first });
    expect(archived.action).toBe("archive");

    await expect(userCaller.theory.trackItemOpened({
      itemId: items.first,
      level: "n5",
      type: "kanji",
      unit: 91,
    })).rejects.toThrow();

    const resume = await userCaller.theory.getResume({ level: "n5", type: "kanji" });
    expect(resume?.lastItemId).toBe(items.second);

    const hardDeleted = await adminCaller.adminTheory.deleteItem({ id: items.unused });
    expect(hardDeleted.action).toBe("hard_delete");
    const [deleted] = await sql<{ count: number }[]>`select count(*)::integer as count from theory_items where id = ${items.unused}`;
    expect(Number(deleted.count)).toBe(0);
  });

  test("renders admin monitoring with deterministic fixture and captures screenshot", async ({ page }) => {
    await loginAs(page, admin.email);
    await page.goto("/admin/theory/monitoring");
    await expect(page.getByRole("heading", { name: "Monitoring Teori JLPT" })).toBeVisible();
    await page.getByRole("button", { name: "Siswa" }).click();
    await page.getByPlaceholder("Cari nama/email").fill(student.email);
    await expect(page.getByText(student.email)).toBeVisible();
    await page.screenshot({ path: `test-results/theory-monitoring-${randomUUID()}.png`, fullPage: true });
  });
});
