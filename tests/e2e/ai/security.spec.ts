import { expect, test } from "@playwright/test";
import { cleanupRegressionData, createUser, loginAs, sql, uniqueId } from "../utils/regression-fixtures";

test.describe("AI HTTP security boundary", () => {
  test.beforeEach(cleanupRegressionData);
  test.afterEach(cleanupRegressionData);

  test("rejects guests before parsing a request and marks the response private no-store", async ({ request }) => {
    const response = await request.post("/api/ai/chat", { data: "not-json", failOnStatusCode: false });

    expect(response.status()).toBe(401);
    expect(response.headers()["cache-control"]).toContain("private");
    expect(response.headers()["cache-control"]).toContain("no-store");
    await expect(response.json()).resolves.toMatchObject({ error: "unauthorized" });
  });

  test("denies an active exam before parsing, retrieval, provider, or persistence", async ({ page }) => {
    const user = await createUser("user", { allowedMenus: ["kaigofukushi-tryout"] });
    await loginAs(page, user.email);
    const sessionId = uniqueId("active-ai-block");
    await sql`
      insert into tryout_sessions
        (id, user_id, title, mode, attempt_number, status, total_questions, answered, correct, skipped, score_percent, time_spent_seconds)
      values
        (${sessionId}, ${user.id}, 'Active exam AI security gate', 'selection', 1, 'active', 1, 0, 0, 0, 0, 0)
    `;

    const response = await page.request.post("/api/ai/chat", { data: "not-json", failOnStatusCode: false });

    expect(response.status()).toBe(403);
    expect(response.headers()["cache-control"]).toContain("private");
    expect(response.headers()["cache-control"]).toContain("no-store");
    const payload = await response.json();
    expect(payload).toMatchObject({ error: "active_exam" });
    expect(payload).not.toHaveProperty("answer");
    expect(payload).not.toHaveProperty("citations");
  });

  test("authenticated requests without an active exam reach request validation", async ({ page }) => {
    const user = await createUser("user");
    await loginAs(page, user.email);

    const response = await page.request.post("/api/ai/chat", { data: "not-json", failOnStatusCode: false });

    expect(response.status()).toBe(400);
    await expect(response.json()).resolves.toMatchObject({ error: "invalid_request" });
  });
});
