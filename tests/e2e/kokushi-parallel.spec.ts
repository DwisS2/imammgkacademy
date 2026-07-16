import { expect, test } from "@playwright/test";
import { db } from "../../db";
import type { Context } from "../../lib/trpc/context";
import { appRouter } from "../../lib/trpc/routers/_app";
import { createUser, sql, uniqueId } from "./utils/regression-fixtures";

test.describe.configure({ mode: "parallel" });

function callerFor(user: { id: string; email: string; role: string }) {
  return appRouter.createCaller({
    db,
    session: {
      user: {
        id: user.id,
        email: user.email,
        name: "Kokushi parallel",
        role: user.role,
        allowedMenus: ["kokushi-navi"],
        accessExpirationDate: new Date("2099-12-31"),
      },
      expires: "2099-12-31T00:00:00.000Z",
    },
  } as unknown as Context);
}

async function fixture() {
  const user = await createUser("user", { allowedMenus: ["kokushi-navi"] });
  const subjectId = crypto.randomUUID();
  const pdfId = crypto.randomUUID();
  const suffix = uniqueId("kokushi-parallel");
  await sql`
    insert into kokushi_subjects (id, name, name_id, description, color_key, icon_path, order_index, status)
    values (${subjectId}, 'Parallel Subject', ${suffix}, 'Parallel fixture', 'orange', 'M12 2L2 7l10 5 10-5-10-5z', 0, 'published')
  `;
  await sql`
    insert into kokushi_pdfs (
      id, subject_id, title, title_id, description, file_url, file_name,
      page_count, page_count_source, page_count_verified_at, order_index, status
    )
    values (
      ${pdfId}, ${subjectId}, 'Parallel Document', ${suffix}, 'Parallel document',
      'https://example.com/parallel.pdf', 'parallel.pdf', 10, 'pdfjs', now(), 0, 'published'
    )
  `;
  return { user, subjectId, pdfId, caller: callerFor(user) };
}

async function cleanup(input: { user: { id: string }; subjectId: string }) {
  await sql.begin(async (tx) => {
    await tx`delete from kokushi_subjects where id = ${input.subjectId}`;
    await tx`delete from users where id = ${input.user.id}`;
  });
}

test("parallel aggregate query", async () => {
  const data = await fixture();
  try {
    const subjects = await data.caller.kokushi.listSubjects();
    await expect(subjects.find((item) => item.id === data.subjectId)).toMatchObject({
      totalDocuments: 1,
      startedDocuments: 0,
      learningStatus: "not_started",
    });
  } finally {
    await cleanup(data);
  }
});

test("parallel progress tracking", async () => {
  const data = await fixture();
  try {
    const result = await data.caller.kokushi.trackPdfProgress({
      pdfId: data.pdfId,
      eventType: "open",
      page: 1,
      totalPages: 10,
      sessionId: "parallel-track",
      eventId: "parallel-track:1",
      sequence: 1,
      isVisible: true,
      isIdle: false,
    });
    expect(result.progress.status).toBe("in_progress");
  } finally {
    await cleanup(data);
  }
});

test("parallel page count reconciliation", async () => {
  const data = await fixture();
  try {
    await expect(data.caller.kokushi.reportPdfPageCount({
      pdfId: data.pdfId,
      actualTotalPages: 7,
    })).resolves.toMatchObject({
      previousTotalPages: 10,
      totalPages: 7,
      reconciled: true,
    });
  } finally {
    await cleanup(data);
  }
});

test("parallel continue reading query", async () => {
  const data = await fixture();
  try {
    await data.caller.kokushi.trackPdfProgress({
      pdfId: data.pdfId,
      eventType: "open",
      page: 1,
      totalPages: 10,
      sessionId: "parallel-continue",
      eventId: "parallel-continue:1",
      sequence: 1,
      isVisible: true,
      isIdle: false,
    });
    await expect(data.caller.kokushi.getContinueReading()).resolves.toMatchObject({
      id: data.pdfId,
      subjectId: data.subjectId,
    });
  } finally {
    await cleanup(data);
  }
});
