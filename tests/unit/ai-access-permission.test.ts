import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

test("AI access uses one student permission and defaults to denied", () => {
  const schema = readFileSync("db/schema/users.ts", "utf8");
  const admin = readFileSync("lib/trpc/routers/admin.ts", "utf8");
  const form = readFileSync("app/admin/users/page.tsx", "utf8");

  assert.match(schema, /studentPermissions/);
  assert.match(schema, /aiTutor/);
  assert.match(admin, /studentPermissions/);
  assert.match(form, /Tutor AI/);
  assert.match(form, /Akses bantuan belajar AI/);
  assert.match(form, /aiTutor: false/);
});

test("AI surfaces use the permission guard and explicit denial contract", () => {
  const entitlement = readFileSync("lib/ai/entitlements.ts", "utf8");
  const chat = readFileSync("app/api/ai/chat/route.ts", "utf8");
  const agent = readFileSync("app/api/ai/agent/route.ts", "utf8");
  const page = readFileSync("app/ai-tutor/page.tsx", "utf8");
  const questionButton = readFileSync("components/ai/AskAiQuestionButton.tsx", "utf8");

  assert.match(entitlement, /hasAiTutorAccess/);
  assert.match(entitlement, /AI_ACCESS_REQUIRED/);
  assert.match(`${chat}\n${agent}`, /AI_ACCESS_REQUIRED/);
  assert.match(page, /Akses Tutor AI belum diberikan/);
  assert.match(questionButton, /capabilities\.isError/);
  assert.match(questionButton, /return null/);
});
