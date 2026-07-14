import { expect, test, type Page } from "@playwright/test";
import { loadEnvConfig } from "@next/env";
import bcrypt from "bcryptjs";
import postgres from "postgres";

loadEnvConfig(process.cwd());

const ADMIN_ID = "2d1b234e-c9c4-4c06-90f3-6ad0d10bb901";
const STARTED_USER_ID = "2d1b234e-c9c4-4c06-90f3-6ad0d10bb902";
const EMPTY_USER_ID = "2d1b234e-c9c4-4c06-90f3-6ad0d10bb903";
const FLOW_USER_ID = "2d1b234e-c9c4-4c06-90f3-6ad0d10bb904";
const SESSION_ID = "e2e-kaigo-monitoring-session";
const QUESTION_ID = "e2e-kaigo-monitoring-question";
const FLOW_QUESTION_ID = "e2e-kaigo-monitoring-flow-question";
const ADMIN_EMAIL = "kaigo.monitoring.admin@example.com";
const STARTED_EMAIL = "kaigo.monitoring.started@example.com";
const EMPTY_EMAIL = "kaigo.monitoring.empty@example.com";
const FLOW_EMAIL = "kaigo.monitoring.flow@example.com";
const PASSWORD = "kaigo-monitoring-e2e";

const sql = postgres(process.env.DATABASE_URL ?? "postgresql://postgres:root@localhost:5432/kursus_jepang", {
  prepare: false,
});

async function login(page: Page) {
  await loginAs(page, ADMIN_EMAIL);
}

async function loginAs(page: Page, email: string) {
  const csrfRes = await page.request.get("/api/auth/csrf");
  expect(csrfRes.ok()).toBeTruthy();
  const { csrfToken } = await csrfRes.json();

  const signInRes = await page.request.post("/api/auth/callback/credentials", {
    form: {
      csrfToken,
      email,
      password: PASSWORD,
      redirect: "false",
      json: "true",
    },
    maxRedirects: 0,
    failOnStatusCode: false,
  });
  expect([200, 302]).toContain(signInRes.status());
}

async function seedFixture() {
  const passwordHash = await bcrypt.hash(PASSWORD, 4);
  await sql.begin(async (tx) => {
    await tx`delete from user_answers where session_id=${SESSION_ID}`;
    await tx`delete from user_answers where user_id=${FLOW_USER_ID}`;
    await tx`delete from session_questions where session_id in (select id from tryout_sessions where user_id=${FLOW_USER_ID})`;
    await tx`delete from session_questions where session_id=${SESSION_ID}`;
    await tx`delete from tryout_sessions where id=${SESSION_ID} or user_id=${FLOW_USER_ID}`;
    await tx`delete from questions where id in (${QUESTION_ID}, ${FLOW_QUESTION_ID})`;
    await tx`delete from users where email in (${ADMIN_EMAIL}, ${STARTED_EMAIL}, ${EMPTY_EMAIL}, ${FLOW_EMAIL})`;

    await tx`insert into users (id, name, email, password_hash, role, allowed_menus, access_expiration_date)
      values
        (${ADMIN_ID}, 'E2E Monitoring Admin', ${ADMIN_EMAIL}, ${passwordHash}, 'admin', '[]'::jsonb, '2099-12-31'),
        (${STARTED_USER_ID}, 'E2E Monitoring Started', ${STARTED_EMAIL}, ${passwordHash}, 'user', '[]'::jsonb, '2099-12-31'),
        (${EMPTY_USER_ID}, 'E2E Monitoring Empty', ${EMPTY_EMAIL}, ${passwordHash}, 'user', '[]'::jsonb, '2099-12-31'),
        (${FLOW_USER_ID}, 'E2E Monitoring Flow', ${FLOW_EMAIL}, ${passwordHash}, 'user', '["kaigofukushi-tryout"]'::jsonb, '2099-12-31')`;

    await tx`insert into questions
      (id, source, year, exam_round, subject_id, subject_name, number, prompt_html, choices, correct_choice_id, explanation_html, is_verified)
      values
      (${QUESTION_ID}, 'kaigofukushi', 2026, 'e2e', 99, 'E2E Bidang', 1, '<p>E2E question</p>',
       '[{"id":"a","label":"A","html":"Benar"},{"id":"b","label":"B","html":"Salah"}]'::jsonb,
       'a', '<p>E2E explanation</p>', true),
      (${FLOW_QUESTION_ID}, 'kaigofukushi', 2027, 'e2e', 98, 'E2E Flow Bidang', 1, '<p>E2E flow question</p>',
       '[{"id":"a","label":"A","html":"Flow benar"},{"id":"b","label":"B","html":"Flow salah"}]'::jsonb,
       'a', '<p>E2E flow explanation</p>', true)`;

    await tx`insert into tryout_sessions
      (id, user_id, title, mode, exam_year, subject_id, subject_name, attempt_number, status, total_questions, answered, correct, skipped, score_percent, time_spent_seconds, completed_at)
      values
      (${SESSION_ID}, ${STARTED_USER_ID}, 'E2E Paket 2026', 'year', 2026, null, null, 1, 'completed', 1, 1, 1, 0, 100, 90, now())`;

    await tx`insert into session_questions (session_id, question_id, order_index)
      values (${SESSION_ID}, ${QUESTION_ID}, 0)`;

    await tx`insert into user_answers
      (user_id, session_id, question_id, chosen_choice_id, is_correct, is_skipped, time_spent_seconds, explanation_viewed)
      values (${STARTED_USER_ID}, ${SESSION_ID}, ${QUESTION_ID}, 'a', true, false, 12, true)`;
  });
}

async function cleanupFixture() {
  await sql.begin(async (tx) => {
    await tx`delete from user_answers where session_id=${SESSION_ID}`;
    await tx`delete from user_answers where user_id=${FLOW_USER_ID}`;
    await tx`delete from session_questions where session_id in (select id from tryout_sessions where user_id=${FLOW_USER_ID})`;
    await tx`delete from session_questions where session_id=${SESSION_ID}`;
    await tx`delete from tryout_sessions where id=${SESSION_ID} or user_id=${FLOW_USER_ID}`;
    await tx`delete from questions where id in (${QUESTION_ID}, ${FLOW_QUESTION_ID})`;
    await tx`delete from users where email in (${ADMIN_EMAIL}, ${STARTED_EMAIL}, ${EMPTY_EMAIL}, ${FLOW_EMAIL})`;
  });
  await sql.end();
}

test.describe.serial("Kaigo monitoring admin", () => {
  test.beforeAll(seedFixture);
  test.afterAll(cleanupFixture);

  test("shows student with saved answers and student with no activity", async ({ page }) => {
    await login(page);
    await page.goto("/admin/kaigofukushi/monitoring-siswa");
    await expect(page.getByRole("heading", { name: "Monitoring Siswa" })).toBeVisible();

    await page.getByPlaceholder("Cari nama/email").fill(STARTED_EMAIL);
    await expect(page.getByText("E2E Monitoring Started")).toBeVisible();
    await expect(page.getByText("100%")).toBeVisible();
    await expect(page.getByRole("cell", { name: "1" }).first()).toBeVisible();

    await page.getByPlaceholder("Cari nama/email").fill(EMPTY_EMAIL);
    await expect(page.getByText("E2E Monitoring Empty")).toBeVisible();
    await expect(page.getByRole("table").getByText("Belum mulai")).toBeVisible();
    await expect(page.getByText(EMPTY_EMAIL)).toBeVisible();
  });

  test("dashboard loads aggregate monitoring without client error", async ({ page }) => {
    await login(page);
    await page.goto("/admin/kaigofukushi/dashboard");
    await expect(page.getByRole("heading", { name: "Dashboard Monitoring" })).toBeVisible();
    await expect(page.getByText("Total siswa")).toBeVisible();
    await expect(page.getByText("Pernah latihan")).toBeVisible();
  });

  test("student can start, refresh resume, complete, and appear in admin monitoring", async ({ page }) => {
    await loginAs(page, FLOW_EMAIL);
    await page.goto("/");
    await page.evaluate((questionId) => {
      localStorage.setItem("kaigoFuriganaEnabled", "false");
      localStorage.setItem(
        "kaigoTryoutConfig",
        JSON.stringify({
          mode: "selection",
          title: "E2E Flow Paket",
          questionIds: [questionId],
        }),
      );
      localStorage.removeItem("kaigofukushi_active_session_id");
    }, FLOW_QUESTION_ID);

    await page.goto("/kaigofukushi-tryout/quiz");
    await expect(page.getByText("E2E Flow Bidang", { exact: true })).toBeVisible();
    await expect
      .poll(async () => {
        const [row] = await sql`select count(*)::int as total from tryout_sessions where user_id=${FLOW_USER_ID} and status='active'`;
        return row.total;
      })
      .toBe(1);

    await page.getByRole("button", { name: /Flow benar/ }).click();
    await expect(page.getByText("Jawaban benar: A")).toBeVisible();
    await expect
      .poll(async () => {
        const [row] = await sql`select count(*)::int as total from user_answers where user_id=${FLOW_USER_ID} and question_id=${FLOW_QUESTION_ID}`;
        return row.total;
      })
      .toBe(1);

    await page.reload();
    await expect(page.getByText("Sesi Kuis Dilanjutkan")).toBeVisible();
    await expect(page.getByText("Jawaban benar: A")).toBeVisible();
    await page.getByRole("button", { name: "Selesai" }).click();

    await expect
      .poll(async () => {
        const [row] = await sql`select status, score_percent, answered, correct from tryout_sessions where user_id=${FLOW_USER_ID} order by started_at desc limit 1`;
        return `${row.status}:${row.score_percent}:${row.answered}:${row.correct}`;
      })
      .toBe("completed:100:1:1");

    await login(page);
    await page.goto("/admin/kaigofukushi/monitoring-siswa");
    await page.getByPlaceholder("Cari nama/email").fill(FLOW_EMAIL);
    await expect(page.getByText("E2E Monitoring Flow")).toBeVisible();
    await expect(page.getByText("100%")).toBeVisible();
  });
});
