import { expect, test, type TestInfo } from "@playwright/test";
import bcrypt from "bcryptjs";
import {
  callerFor,
  REGRESSION_PASSWORD,
  sql,
} from "../utils/regression-fixtures";
import {
  KAIGO_UNIT_ERROR_CODES,
  KAIGO_UNIT_WARNING_CODES,
} from "@/lib/kaigofukushi/units";

const SUBJECT_A = 9811;
const SUBJECT_B = 9812;
const SUBJECT_A_NAME = "E2E Unit Bidang A";
const SUBJECT_B_NAME = "E2E Unit Bidang B";

type TestUser = { id: string; email: string; role: string; password: string };

function scopedPrefix(testInfo: TestInfo) {
  const runId = process.env.PLAYWRIGHT_TEST_RUN_ID ?? "local";
  const titleId = testInfo.titlePath.slice(1).join("-").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 48);
  return `e2e-kaigo-unit-${runId}-${testInfo.workerIndex}-${titleId}`;
}

async function cleanupScoped(prefix: string) {
  await sql.begin(async (tx) => {
    await tx`delete from user_answers where user_id in (select id from users where email like ${`${prefix}-%@example.com`})`;
    await tx`delete from session_questions where session_id in (select id from tryout_sessions where user_id in (select id from users where email like ${`${prefix}-%@example.com`}))`;
    await tx`delete from tryout_sessions where user_id in (select id from users where email like ${`${prefix}-%@example.com`})`;
    await tx`delete from session_questions where question_id like ${`${prefix}-%`}`;
    await tx`delete from user_answers where question_id like ${`${prefix}-%`}`;
    await tx`delete from questions where id like ${`${prefix}-%`}`;
    await tx`delete from kaigo_units where code like ${`${prefix}-%`}`;
    await tx`delete from users where email like ${`${prefix}-%@example.com`}`;
  });
}

async function createScopedUser(prefix: string, role: "admin" | "user", allowedMenus: string[] = []) {
  const email = `${prefix}-${role}-${crypto.randomUUID()}@example.com`;
  const passwordHash = await bcrypt.hash(REGRESSION_PASSWORD, 4);
  const [user] = await sql<TestUser[]>`
    insert into users (name, email, password_hash, role, allowed_menus, access_expiration_date)
    values (${`Kaigo Unit ${role}`}, ${email}, ${passwordHash}, ${role}, ${JSON.stringify(allowedMenus)}::jsonb, '2099-12-31')
    returning id, email, role
  `;
  return { ...user, password: REGRESSION_PASSWORD };
}

function questionInput(input: {
  id: string;
  subjectId?: number;
  subjectName?: string;
  unitId?: string | null;
  unitCode?: string | null;
  isVerified?: boolean;
  number?: number;
}) {
  return {
    id: input.id,
    source: "kaigofukushi",
    year: 2099,
    examRound: "e2e-unit",
    subjectId: input.subjectId ?? SUBJECT_A,
    subjectName: input.subjectName ?? SUBJECT_A_NAME,
    number: input.number ?? 1,
    promptHtml: `<p>${input.id} prompt</p>`,
    choices: [
      { id: "a", label: "A", html: "Jawaban benar" },
      { id: "b", label: "B", html: "Jawaban salah" },
    ],
    correctChoiceId: "a",
    explanationHtml: "<p>E2E Unit explanation</p>",
    explanationId: null,
    difficulty: "medium" as const,
    isVerified: input.isVerified ?? true,
    unitId: input.unitId ?? null,
    unitCode: input.unitCode ?? null,
  };
}

function readErrorCode(error: unknown) {
  const cause = error instanceof Error ? error.cause : undefined;
  if (cause && typeof cause === "object" && "errorCode" in cause) {
    return String((cause as { errorCode: unknown }).errorCode);
  }
  return null;
}

async function expectErrorCode(action: Promise<unknown>, errorCode: string) {
  let actual: string | null = null;
  try {
    await action;
  } catch (error) {
    actual = readErrorCode(error);
  }
  expect(actual).toBe(errorCode);
}

async function createUnit(
  adminCaller: ReturnType<typeof callerFor>,
  input: {
    prefix: string;
    suffix: string;
    subjectId?: number;
    subjectName?: string;
    active?: boolean;
  },
) {
  const result = await adminCaller.adminKaigoUnits.create({
    subjectId: input.subjectId ?? SUBJECT_A,
    subjectNameSnapshot: input.subjectName ?? SUBJECT_A_NAME,
    code: `${input.prefix}-${input.suffix}`,
    nameJa: `単元${input.suffix}`,
    nameId: `Unit ${input.suffix}`,
    position: 1,
    isActive: input.active ?? true,
  });
  return result.unit;
}

test.describe("kaigo unit production contracts", () => {
  test.afterEach(async ({}, testInfo) => {
    await cleanupScoped(scopedPrefix(testInfo));
  });

  test("CRUD guards, cross-subject validation, and soft-required question mapping are deterministic", async ({}, testInfo) => {
    const prefix = scopedPrefix(testInfo);
    await cleanupScoped(prefix);
    const admin = await createScopedUser(prefix, "admin");
    const adminCaller = callerFor(admin);

    const unitX = await createUnit(adminCaller, { prefix, suffix: "x" });
    const duplicateSameSubject = adminCaller.adminKaigoUnits.create({
      subjectId: SUBJECT_A,
      subjectNameSnapshot: SUBJECT_A_NAME,
      code: unitX.code,
      nameJa: "重複",
      nameId: "Duplicate",
      position: 2,
      isActive: true,
    });
    await expect(duplicateSameSubject).rejects.toThrow();

    const duplicateOtherSubject = await adminCaller.adminKaigoUnits.create({
      subjectId: SUBJECT_B,
      subjectNameSnapshot: SUBJECT_B_NAME,
      code: unitX.code,
      slug: unitX.slug,
      nameJa: "別分野",
      nameId: "Same code other subject",
      position: 1,
      isActive: true,
    });
    expect(duplicateOtherSubject.success).toBe(true);

    const emptyUnit = await createUnit(adminCaller, { prefix, suffix: "empty" });
    const unmappedId = `${prefix}-unmapped`;
    const unmapped = await adminCaller.admin.createQuestion(questionInput({ id: unmappedId, unitId: null }));
    expect(unmapped.warnings).toContain(KAIGO_UNIT_WARNING_CODES.UNIT_REQUIRED_WARNING);

    const [unmappedRow] = await sql<{ unit_id: string | null }[]>`select unit_id from questions where id=${unmappedId}`;
    expect(unmappedRow.unit_id).toBeNull();

    const unmappedList = await adminCaller.admin.listQuestions({ search: unmappedId, unitState: "unmapped", page: 1, limit: 10 });
    expect(unmappedList.total).toBe(1);

    const activeAUnits = await adminCaller.adminKaigoUnits.activeBySubject({ subjectId: SUBJECT_A });
    expect(activeAUnits.map((unit) => unit.id)).toEqual(expect.arrayContaining([unitX.id, emptyUnit.id]));
    expect(activeAUnits.map((unit) => unit.id)).not.toContain(duplicateOtherSubject.unit.id);

    await expectErrorCode(
      adminCaller.admin.createQuestion(questionInput({
        id: `${prefix}-cross-subject`,
        subjectId: SUBJECT_B,
        subjectName: SUBJECT_B_NAME,
        unitId: unitX.id,
      })),
      KAIGO_UNIT_ERROR_CODES.UNIT_SUBJECT_MISMATCH,
    );

    const mappedId = `${prefix}-mapped`;
    await adminCaller.admin.createQuestion(questionInput({ id: mappedId, unitId: unitX.id }));
    const resetResult = await adminCaller.admin.updateQuestion({
      targetId: mappedId,
      data: questionInput({
        id: mappedId,
        subjectId: SUBJECT_B,
        subjectName: SUBJECT_B_NAME,
        unitId: unitX.id,
      }),
    });
    expect(resetResult.warnings).toContain(KAIGO_UNIT_WARNING_CODES.UNIT_RESET_DUE_TO_SUBJECT_CHANGE);
    const [resetRow] = await sql<{ subject_id: number; unit_id: string | null }[]>`select subject_id, unit_id from questions where id=${mappedId}`;
    expect(resetRow.subject_id).toBe(SUBJECT_B);
    expect(resetRow.unit_id).toBeNull();

    const deletedEmpty = await adminCaller.adminKaigoUnits.archiveOrDelete({ id: emptyUnit.id });
    expect(deletedEmpty.archived).toBe(false);
    const [emptyCount] = await sql<{ count: number }[]>`select count(*)::int count from kaigo_units where id=${emptyUnit.id}`;
    expect(emptyCount.count).toBe(0);

    await adminCaller.admin.createQuestion(questionInput({ id: `${prefix}-archive-guard-usage`, unitId: unitX.id, number: 9 }));
    const archivedUsed = await adminCaller.adminKaigoUnits.archiveOrDelete({ id: unitX.id });
    expect(archivedUsed.archived).toBe(true);
    const [archivedRow] = await sql<{ is_archived: boolean; is_active: boolean }[]>`select is_archived, is_active from kaigo_units where id=${unitX.id}`;
    expect(archivedRow).toEqual({ is_archived: true, is_active: false });
  });

  test("bulk mapping and import are all-or-nothing with structured rollback reasons", async ({}, testInfo) => {
    const prefix = scopedPrefix(testInfo);
    await cleanupScoped(prefix);
    const admin = await createScopedUser(prefix, "admin");
    const adminCaller = callerFor(admin);
    const unitX = await createUnit(adminCaller, { prefix, suffix: "bulk-x" });
    const unitY = await createUnit(adminCaller, { prefix, suffix: "bulk-y" });
    const unitZ = await createUnit(adminCaller, {
      prefix,
      suffix: "bulk-z",
      subjectId: SUBJECT_B,
      subjectName: SUBJECT_B_NAME,
    });

    const q1 = `${prefix}-bulk-q1`;
    const q2 = `${prefix}-bulk-q2`;
    await adminCaller.admin.createQuestion(questionInput({ id: q1, number: 1 }));
    await adminCaller.admin.createQuestion(questionInput({ id: q2, number: 2 }));

    const duplicateResult = await adminCaller.admin.bulkUpdateQuestions({
      ids: [q1, q1, q2],
      action: "changeUnit",
      unitId: unitX.id,
    });
    expect(duplicateResult.count).toBe(2);

    await sql`update questions set subject_id=${SUBJECT_B}, subject_name=${SUBJECT_B_NAME}, unit_id=null where id=${q2}`;
    await expectErrorCode(
      adminCaller.admin.bulkUpdateQuestions({ ids: [q1, q2], action: "changeUnit", unitId: unitY.id }),
      KAIGO_UNIT_ERROR_CODES.UNIT_SUBJECT_MISMATCH,
    );
    const [afterMixedSubject] = await sql<{ unit_id: string | null }[]>`select unit_id from questions where id=${q1}`;
    expect(afterMixedSubject.unit_id).toBe(unitX.id);

    await expect(adminCaller.admin.bulkUpdateQuestions({
      ids: [q1, `${prefix}-missing-question`],
      action: "changeUnit",
      unitId: unitY.id,
    })).rejects.toThrow(/Sebagian soal tidak ditemukan/);
    const [afterMissing] = await sql<{ unit_id: string | null }[]>`select unit_id from questions where id=${q1}`;
    expect(afterMissing.unit_id).toBe(unitX.id);

    await adminCaller.adminKaigoUnits.update({ id: unitY.id, data: { isActive: false } });
    await expectErrorCode(
      adminCaller.admin.bulkUpdateQuestions({ ids: [q1], action: "changeUnit", unitId: unitY.id }),
      KAIGO_UNIT_ERROR_CODES.UNIT_ARCHIVED,
    );

    const legacyImportId = `${prefix}-import-legacy`;
    const validImportId = `${prefix}-import-valid`;
    const rollbackImportId = `${prefix}-import-rollback-valid`;
    const mismatchImportId = `${prefix}-import-rollback-mismatch`;

    await adminCaller.admin.importQuestions([questionInput({ id: legacyImportId, unitId: null })]);
    const [legacyRow] = await sql<{ unit_id: string | null }[]>`select unit_id from questions where id=${legacyImportId}`;
    expect(legacyRow.unit_id).toBeNull();

    await adminCaller.admin.importQuestions([questionInput({ id: validImportId, unitCode: unitX.code })]);
    const [validRow] = await sql<{ unit_id: string | null }[]>`select unit_id from questions where id=${validImportId}`;
    expect(validRow.unit_id).toBe(unitX.id);

    await expectErrorCode(
      adminCaller.admin.importQuestions([
        questionInput({ id: rollbackImportId, unitCode: unitX.code }),
        questionInput({ id: mismatchImportId, unitId: unitZ.id }),
      ]),
      KAIGO_UNIT_ERROR_CODES.UNIT_SUBJECT_MISMATCH,
    );
    const [rollbackCount] = await sql<{ count: number }[]>`
      select count(*)::int count from questions where id in (${rollbackImportId}, ${mismatchImportId})
    `;
    expect(rollbackCount.count).toBe(0);
  });

  test("Unit X to Unit Y acceptance scenario preserves historical snapshots and frozen membership", async ({}, testInfo) => {
    const prefix = scopedPrefix(testInfo);
    await cleanupScoped(prefix);
    const admin = await createScopedUser(prefix, "admin");
    const student = await createScopedUser(prefix, "user", ["kaigofukushi-tryout"]);
    const otherStudent = await createScopedUser(prefix, "user", ["kaigofukushi-tryout"]);
    const adminCaller = callerFor(admin);
    const studentCaller = callerFor(student);
    const otherStudentCaller = callerFor(otherStudent);
    const unitX = await createUnit(adminCaller, { prefix, suffix: "accept-x" });
    const unitY = await createUnit(adminCaller, { prefix, suffix: "accept-y" });
    const emptyUnit = await createUnit(adminCaller, { prefix, suffix: "accept-empty" });
    const archivedUnit = await createUnit(adminCaller, { prefix, suffix: "accept-archived" });

    const questionA = `${prefix}-question-a`;
    const questionY = `${prefix}-question-y`;
    const questionNull = `${prefix}-question-null`;
    const questionUnverified = `${prefix}-question-unverified`;
    await adminCaller.admin.createQuestion(questionInput({ id: questionA, unitId: unitX.id, number: 1 }));
    await adminCaller.admin.createQuestion(questionInput({ id: questionY, unitId: unitY.id, number: 2 }));
    await adminCaller.admin.createQuestion(questionInput({ id: questionNull, unitId: null, number: 3 }));
    await adminCaller.admin.createQuestion(questionInput({ id: questionUnverified, unitId: emptyUnit.id, isVerified: false, number: 4 }));
    await adminCaller.adminKaigoUnits.archiveOrDelete({ id: archivedUnit.id });

    const catalog = await studentCaller.questions.units({ subjectId: SUBJECT_A });
    expect(catalog.map((unit) => unit.id)).toEqual(expect.arrayContaining([unitX.id, unitY.id]));
    expect(catalog.map((unit) => unit.id)).not.toEqual(expect.arrayContaining([emptyUnit.id, archivedUnit.id]));
    expect(catalog.find((unit) => unit.id === unitX.id)?.questionCount).toBe(1);

    const session = await studentCaller.progress.startSession({
      title: "Acceptance Unit X",
      mode: "unit",
      totalQuestions: 1,
      unitId: unitX.id,
    });
    const [sessionSnapshot] = await sql<{ unit_id: string; unit_code: string; unit_name_ja: string; subject_id: number }[]>`
      select unit_id, unit_code, unit_name_ja, subject_id from tryout_sessions where id=${session.sessionId}
    `;
    expect(sessionSnapshot).toEqual({
      unit_id: unitX.id,
      unit_code: unitX.code,
      unit_name_ja: unitX.nameJa,
      subject_id: SUBJECT_A,
    });

    const membershipBeforeMove = await sql<{ question_id: string }[]>`
      select question_id from session_questions where session_id=${session.sessionId} order by order_index
    `;
    expect(membershipBeforeMove.map((row) => row.question_id)).toEqual([questionA]);

    await expect(otherStudentCaller.progress.submitAnswer({
      sessionId: session.sessionId,
      questionId: questionA,
      chosenChoiceId: "a",
    })).rejects.toThrow(/Sesi tidak ditemukan/);

    await studentCaller.progress.submitAnswer({
      sessionId: session.sessionId,
      questionId: questionA,
      chosenChoiceId: "b",
      isCorrect: true,
      totalTimeSpentSeconds: 10,
    });

    await sql`update questions set unit_id=${unitY.id}, updated_at=now() where id=${questionA}`;
    await studentCaller.progress.submitAnswer({
      sessionId: session.sessionId,
      questionId: questionA,
      chosenChoiceId: "a",
      totalTimeSpentSeconds: 20,
    });

    const [answerSnapshot] = await sql<{
      unit_id: string;
      unit_code: string;
      unit_name_ja: string;
      subject_id: number;
      chosen_choice_id: string;
      is_correct: boolean;
    }[]>`
      select unit_id, unit_code, unit_name_ja, subject_id, chosen_choice_id, is_correct
      from user_answers
      where session_id=${session.sessionId} and question_id=${questionA}
    `;
    expect(answerSnapshot).toEqual({
      unit_id: unitX.id,
      unit_code: unitX.code,
      unit_name_ja: unitX.nameJa,
      subject_id: SUBJECT_A,
      chosen_choice_id: "b",
      is_correct: false,
    });

    const [inventory] = await sql<{ unit_id: string | null }[]>`select unit_id from questions where id=${questionA}`;
    expect(inventory.unit_id).toBe(unitY.id);

    const unitStats = await studentCaller.stats.byUnit();
    const historicalX = unitStats.find((unit) => unit.unitId === unitX.id);
    expect(historicalX?.total).toBe(1);

    await adminCaller.adminKaigoUnits.archiveOrDelete({ id: unitX.id });
    const resumed = await studentCaller.progress.resumeSession({ sessionId: session.sessionId });
    expect(resumed.session.unitId).toBe(unitX.id);
    expect(resumed.questions.map((question) => question.id)).toEqual([questionA]);

    await expectErrorCode(
      studentCaller.progress.startSession({
        title: "Archived Unit X New Session",
        mode: "unit",
        totalQuestions: 1,
        unitId: unitX.id,
      }),
      KAIGO_UNIT_ERROR_CODES.UNIT_ARCHIVED,
    );

    const newUnitYSession = await studentCaller.progress.startSession({
      title: "Acceptance Unit Y",
      mode: "unit",
      totalQuestions: 2,
      unitId: unitY.id,
    });
    const yMembership = await sql<{ question_id: string }[]>`
      select question_id from session_questions where session_id=${newUnitYSession.sessionId} order by order_index
    `;
    expect(yMembership.map((row) => row.question_id)).toEqual(expect.arrayContaining([questionA, questionY]));
    expect(yMembership.map((row) => row.question_id)).not.toContain(questionNull);
  });
});
