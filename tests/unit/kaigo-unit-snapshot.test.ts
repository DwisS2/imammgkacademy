import test from "node:test";
import assert from "node:assert/strict";
import { loadEnvConfig } from "@next/env";
import postgres from "postgres";
import bcrypt from "bcryptjs";
import { db, dbClient } from "@/db";
import type { Context } from "@/lib/trpc/context";
import { appRouter } from "@/lib/trpc/routers/_app";

loadEnvConfig(process.cwd());

const sql = postgres(process.env.DATABASE_URL ?? "postgresql://postgres:root@localhost:5432/kursus_jepang", {
  prepare: false,
});

const prefix = "unit-snapshot-regression";

function callerFor(user: { id: string; email: string; role: string }) {
  const context = {
    db,
    session: {
      user: {
        id: user.id,
        email: user.email,
        name: `Regression ${user.role}`,
        role: user.role,
        allowedMenus: ["kaigofukushi-tryout"],
        accessExpirationDate: new Date("2099-12-31"),
      },
      expires: "2099-12-31T00:00:00.000Z",
    },
  } as unknown as Context;
  return appRouter.createCaller(context);
}

async function cleanup() {
  await sql.begin(async (tx) => {
    await tx`delete from user_answers where question_id like ${`${prefix}-%`}`;
    await tx`delete from session_questions where question_id like ${`${prefix}-%`}`;
    await tx`delete from tryout_sessions where id like ${`${prefix}-%`}`;
    await tx`delete from questions where id like ${`${prefix}-%`}`;
    await tx`delete from kaigo_units where code like ${`${prefix}-%`}`;
    await tx`delete from users where email like ${`${prefix}-%@example.com`}`;
  });
}

test("answer Unit snapshot survives duplicate submit after question remap", async () => {
  await cleanup();
  try {
    const passwordHash = await bcrypt.hash("password", 4);
    const [student] = await sql<{ id: string; email: string; role: string }[]>`
      insert into users (name, email, password_hash, role, allowed_menus, access_expiration_date)
      values ('Unit Snapshot Student', ${`${prefix}-student@example.com`}, ${passwordHash}, 'user', '["kaigofukushi-tryout"]'::jsonb, '2099-12-31')
      returning id, email, role
    `;
    const [unitX] = await sql<{ id: string; code: string; name_ja: string }[]>`
      insert into kaigo_units (subject_id, subject_name_snapshot, code, name_ja, name_id, slug, position)
      values (9907, 'Snapshot Bidang', ${`${prefix}-x`}, 'Unit X', 'Unit X ID', ${`${prefix}-x`}, 1)
      returning id, code, name_ja
    `;
    const [unitY] = await sql<{ id: string; code: string; name_ja: string }[]>`
      insert into kaigo_units (subject_id, subject_name_snapshot, code, name_ja, name_id, slug, position)
      values (9907, 'Snapshot Bidang', ${`${prefix}-y`}, 'Unit Y', 'Unit Y ID', ${`${prefix}-y`}, 2)
      returning id, code, name_ja
    `;
    const questionId = `${prefix}-question`;
    await sql`
      insert into questions
        (id, source, year, exam_round, subject_id, subject_name, unit_id, number, prompt_html, choices, correct_choice_id, explanation_html, difficulty, is_verified)
      values
        (${questionId}, 'kaigofukushi', 2099, 'snapshot', 9907, 'Snapshot Bidang', ${unitX.id}, 1, '<p>Snapshot question</p>',
         '[{"id":"a","label":"A","html":"Correct"},{"id":"b","label":"B","html":"Wrong"}]'::jsonb,
         'a', '<p>Explanation</p>', 'medium', true)
    `;

    const caller = callerFor(student);
    const session = await caller.progress.startSession({
      title: "Unit X Session",
      mode: "unit",
      totalQuestions: 1,
      unitId: unitX.id,
      questionIds: [questionId],
    });

    await caller.progress.submitAnswer({
      sessionId: session.sessionId,
      questionId,
      chosenChoiceId: "a",
      totalTimeSpentSeconds: 10,
    });

    await sql`update questions set unit_id=${unitY.id}, updated_at=now() where id=${questionId}`;

    await caller.progress.submitAnswer({
      sessionId: session.sessionId,
      questionId,
      chosenChoiceId: "b",
      totalTimeSpentSeconds: 15,
    });

    const [answer] = await sql<{ unit_id: string; unit_code: string; unit_name_ja: string; chosen_choice_id: string; is_correct: boolean }[]>`
      select unit_id, unit_code, unit_name_ja, chosen_choice_id, is_correct
      from user_answers
      where session_id=${session.sessionId} and question_id=${questionId}
    `;
    const [inventory] = await sql<{ unit_id: string }[]>`select unit_id from questions where id=${questionId}`;

    assert.equal(answer.unit_id, unitX.id);
    assert.equal(answer.unit_code, unitX.code);
    assert.equal(answer.unit_name_ja, unitX.name_ja);
    assert.equal(answer.chosen_choice_id, "a");
    assert.equal(answer.is_correct, true);
    assert.equal(inventory.unit_id, unitY.id);
  } finally {
    await cleanup();
    await sql.end();
    await dbClient.end();
  }
});
