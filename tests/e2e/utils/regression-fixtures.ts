import { expect, type Page } from "@playwright/test";
import { loadEnvConfig } from "@next/env";
import bcrypt from "bcryptjs";
import postgres from "postgres";
import { db } from "../../../db";
import type { Context } from "../../../lib/trpc/context";
import { appRouter } from "../../../lib/trpc/routers/_app";

loadEnvConfig(process.cwd());

export const REGRESSION_PREFIX = "e2e-regression";
export const REGRESSION_PASSWORD = "regression-e2e-password";

export const sql = postgres(process.env.DATABASE_URL ?? "postgresql://postgres:root@localhost:5432/kursus_jepang", {
  prepare: false,
});

export function uniqueId(label: string) {
  return `${REGRESSION_PREFIX}-${label}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export function uniqueEmail(label: string) {
  return `${uniqueId(label)}@example.com`;
}

export async function cleanupRegressionData() {
  await sql.begin(async (tx) => {
    await tx`delete from mogi_user_answers where user_id in (select id from users where email like ${`${REGRESSION_PREFIX}-%@example.com`})`;
    await tx`delete from mogi_sessions where user_id in (select id from users where email like ${`${REGRESSION_PREFIX}-%@example.com`})`;
    await tx`delete from mogi_questions where exam_id like ${`${REGRESSION_PREFIX}-%`}`;
    await tx`delete from mogi_sections where exam_id like ${`${REGRESSION_PREFIX}-%`}`;
    await tx`delete from mogi_exams where id like ${`${REGRESSION_PREFIX}-%`}`;

    await tx`delete from user_answers where user_id in (select id from users where email like ${`${REGRESSION_PREFIX}-%@example.com`})`;
    await tx`delete from session_questions where session_id in (select id from tryout_sessions where user_id in (select id from users where email like ${`${REGRESSION_PREFIX}-%@example.com`}))`;
    await tx`delete from tryout_sessions where user_id in (select id from users where email like ${`${REGRESSION_PREFIX}-%@example.com`})`;
    await tx`delete from session_questions where question_id like ${`${REGRESSION_PREFIX}-%`}`;
    await tx`delete from user_answers where question_id like ${`${REGRESSION_PREFIX}-%`}`;
    await tx`delete from questions where id like ${`${REGRESSION_PREFIX}-%`}`;
    await tx`delete from kaigo_units where code like ${`${REGRESSION_PREFIX}-%`}`;

    await tx`delete from users where email like ${`${REGRESSION_PREFIX}-%@example.com`}`;
  });
}

export async function createUser(role: "admin" | "user" | "teacher", options?: { email?: string; allowedMenus?: string[] }) {
  const email = options?.email ?? uniqueEmail(role);
  const passwordHash = await bcrypt.hash(REGRESSION_PASSWORD, 4);
  const [user] = await sql<{ id: string; email: string; role: string }[]>`
    insert into users (name, email, password_hash, role, allowed_menus, access_expiration_date)
    values (${`Regression ${role}`}, ${email}, ${passwordHash}, ${role}, ${JSON.stringify(options?.allowedMenus ?? [])}::jsonb, '2099-12-31')
    returning id, email, role
  `;
  return { ...user, password: REGRESSION_PASSWORD };
}

export async function loginAs(page: Page, email: string, password = REGRESSION_PASSWORD) {
  await page.context().clearCookies();
  const csrfRes = await page.request.get("/api/auth/csrf");
  expect(csrfRes.ok()).toBeTruthy();
  const { csrfToken } = await csrfRes.json();

  const signInRes = await page.request.post("/api/auth/callback/credentials", {
    form: { csrfToken, email, password, redirect: "false", json: "true" },
    maxRedirects: 0,
    failOnStatusCode: false,
  });
  expect([200, 302]).toContain(signInRes.status());

  const sessionRes = await page.request.get("/api/auth/session");
  expect(sessionRes.ok()).toBeTruthy();
  const session = await sessionRes.json();
  expect(session?.user?.email).toBe(email);

  await page.goto("/");
  await page.evaluate((userEmail) => {
    localStorage.setItem("isLoggedIn", "true");
    localStorage.setItem("userEmail", userEmail);
  }, email);
}

export function callerFor(user: { id: string; email: string; role: string }) {
  const context = {
    db,
    session: {
      user: {
        id: user.id,
        email: user.email,
        name: `Regression ${user.role}`,
        role: user.role,
        allowedMenus: ["kaigofukushi-tryout", "kaigofukushi-mogi"],
        accessExpirationDate: new Date("2099-12-31"),
      },
      expires: "2099-12-31T00:00:00.000Z",
    },
  } as unknown as Context;
  return appRouter.createCaller(context);
}

export async function seedKaigoQuestion(questionId = uniqueId("kaigo-question")) {
  await sql`
    insert into questions
      (id, source, year, exam_round, subject_id, subject_name, number, prompt_html, choices, correct_choice_id, explanation_html, explanation_id, difficulty, is_verified)
    values
      (${questionId}, 'kaigofukushi', 2099, 'e2e', 9901, 'E2E Regression Bidang', 1, '<p>E2E regression question</p>',
       '[{"id":"a","label":"A","html":"Jawaban benar"},{"id":"b","label":"B","html":"Jawaban salah"}]'::jsonb,
       'a', '<p>E2E explanation</p>', null, 'medium', true)
    on conflict (id) do update set is_verified = true, updated_at = now()
  `;
  return questionId;
}

export async function seedCompletedKaigoAttempt(userId: string, questionId: string) {
  const sessionId = uniqueId("kaigo-session");
  await sql.begin(async (tx) => {
    await tx`
      insert into tryout_sessions
        (id, user_id, title, mode, exam_year, subject_id, subject_name, attempt_number, status, total_questions, answered, correct, skipped, score_percent, time_spent_seconds, completed_at)
      values
        (${sessionId}, ${userId}, 'E2E Regression Package', 'selection', 2099, 9901, 'E2E Regression Bidang', 1, 'completed', 1, 1, 1, 0, 100, 30, now())
    `;
    await tx`insert into session_questions (session_id, question_id, order_index) values (${sessionId}, ${questionId}, 0)`;
    await tx`
      insert into user_answers (user_id, session_id, question_id, chosen_choice_id, is_correct, is_skipped, explanation_viewed)
      values (${userId}, ${sessionId}, ${questionId}, 'a', true, false, true)
    `;
  });
  return sessionId;
}

export async function seedMogiExam() {
  const examId = uniqueId("mogi-exam");
  const sectionId = `${examId}-section`;
  await sql.begin(async (tx) => {
    await tx`
      insert into mogi_exams (id, round, title, source, total_questions, passing_score, is_active)
      values (${examId}, 'E2E', 'E2E MOGI Regression', 'e2e', 2, 1, true)
    `;
    await tx`
      insert into mogi_sections (id, exam_id, section_key, label, range, order_index)
      values (${sectionId}, ${examId}, 's1', 'E2E MOGI Section', '1-2', 1)
    `;
    await tx`
      insert into mogi_questions
        (exam_id, section_id, number, part, theme, case_study, question_ja, question_translation_id, options, answer, answer_circle, explanation, is_archived)
      values
        (${examId}, ${sectionId}, 1, 1, 'E2E', null, 'E2E MOGI Q1', 'ID Q1',
         '[{"no":1,"text_ja":"正解","verdict":"correct","explanation_ja":"","explanation_id":""},{"no":2,"text_ja":"誤り","verdict":"wrong","explanation_ja":"","explanation_id":""}]'::jsonb,
         1, '①', '{"inti_soal":"e2e","keyword_kokushi":[],"jebakan_soal":"","cara_cepat":"","penjelasan_ja":"","penjelasan_id":"","materi_inti":"","hafalan_10detik":""}'::jsonb, false),
        (${examId}, ${sectionId}, 2, 1, 'E2E', null, 'E2E MOGI Q2', 'ID Q2',
         '[{"no":1,"text_ja":"誤り","verdict":"wrong","explanation_ja":"","explanation_id":""},{"no":2,"text_ja":"正解","verdict":"correct","explanation_ja":"","explanation_id":""}]'::jsonb,
         2, '②', '{"inti_soal":"e2e","keyword_kokushi":[],"jebakan_soal":"","cara_cepat":"","penjelasan_ja":"","penjelasan_id":"","materi_inti":"","hafalan_10detik":""}'::jsonb, false)
    `;
  });
  const questions = await sql<{ id: string; number: number }[]>`select id, number from mogi_questions where exam_id=${examId} order by number`;
  return { examId, sectionId, questions };
}
