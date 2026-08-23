import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const page = readFileSync("app/admin/ai/page.tsx", "utf8");
const router = readFileSync("lib/trpc/routers/admin_ai.ts", "utf8");

test("new AI admin control center exposes the V1 navigation", () => {
  for (const marker of [
    "AI Control Center",
    "Overview",
    "Conversations",
    "Feedback",
    "Usage & Cost",
    "AI service health",
  ])
    assert.match(page, new RegExp(marker.replace(/[\/&]/g, "\\$&")));
  assert.match(page, /const nav = \[/);
  assert.doesNotMatch(page, /\["modes", "Modes"/);
  assert.doesNotMatch(page, /\["prompts", "Prompts"/);
  assert.doesNotMatch(page, /\["knowledge", "Knowledge \/ Context"/);
  assert.doesNotMatch(page, /\["issues", "Issues"/);
  assert.doesNotMatch(page, /section === "issues"/);
});

test("admin UI has retryable loading, error, and empty states", () => {
  assert.match(page, /Memuat AI control center/);
  assert.match(page, /Sebagian data gagal dimuat/);
  assert.match(page, /Coba lagi/);
  for (const marker of [
    "Belum ada conversation log",
    "Belum ada usage event",
    "Detail error teknis tersedia di observability developer",
  ])
    assert.match(page, new RegExp(marker));
});

test("admin UI uses the new read-only logs and safe actions", () => {
  assert.match(page, /getConversationLogs/);
  assert.match(page, /updateFeedbackStatus/);
  assert.match(page, /Metadata-only operational view/);
  assert.match(page, /Official score mutation/);
  assert.match(page, /Never/);
  assert.match(router, /getIssues:/);
});

test("overview exposes actionable operational metrics", () => {
  for (const marker of [
    "AI activity",
    "ActivityChart",
    "Success rate",
    "User feedback",
    "AI service health",
    "Slow responses",
    "getActivityTrend",
  ])
    assert.match(page, new RegExp(marker));
  assert.match(page, /count === 0 \? "hidden"/);
  assert.match(router, /getActivityTrend:/);
  assert.match(router, /activeUsers:/);
});

test("usage attribution follows the agent learning mode", () => {
  const agentRoute = readFileSync("app/api/ai/agent/route.ts", "utf8");
  assert.match(agentRoute, /const usageFeature =/);
  assert.match(agentRoute, /feature: usageFeature/);
  assert.match(agentRoute, /set\(\{ feature: usageFeature \}\)/);
  assert.match(router, /aiAgentRuns\.mode/);
  assert.match(router, /mode: usageMode/);
  assert.match(router, /const conversationMode/);
  assert.match(router, /mode: conversationMode/);
  assert.match(page, /modeForFeature\(item\.mode \?\? item\.feature\)/);
  assert.match(page, /rowMode\(row\)/);
});

test("successful agent usage replaces the reservation estimate", () => {
  const agentRoute = readFileSync("app/api/ai/agent/route.ts", "utf8");
  assert.match(agentRoute, /let observedUsage/);
  assert.match(agentRoute, /observedUsage = \{/);
  assert.match(agentRoute, /inputTokens: generated\.inputTokens/);
  assert.match(agentRoute, /outputTokens: generated\.outputTokens/);
  assert.match(agentRoute, /\.\.\.\(observedUsage \?\? \{\}\)/);
});

test("AI behavior configuration lives in code, not admin controls", () => {
  for (const marker of [
    "AI_MODES",
    "maxOutputTokens",
    "temperature",
    "AI_LIMITS",
  ])
    assert.match(
      readFileSync("lib/ai/config/modes.ts", "utf8") +
        readFileSync("lib/ai/config/limits.ts", "utf8"),
      new RegExp(marker),
    );
  assert.match(
    readFileSync("lib/ai/prompts/index.ts", "utf8"),
    /getPromptForMode/,
  );
});

test("conversation monitoring is product-oriented and privacy-aware", () => {
  for (const marker of [
    "Cari user atau percakapan",
    "Semua mode",
    "Semua feedback",
    "Semua status",
    "Needs review",
    "AI service",
    "Avg messages/session",
    "Conversation logs",
    "Isi pesan tidak ditampilkan di listing",
  ])
    assert.match(page, new RegExp(marker.replace(/[.?]/g, "\\$&")));
  assert.match(page, /feedbackRating/);
  assert.match(page, /userName/);
  assert.match(router, /feedbackStatus/);
  assert.match(router, /getConversationLogs:/);
  assert.match(router, /getConversationStats:/);
  assert.match(page, /buildConversationTitle/);
  assert.match(page, /Limited conversation review/);
  assert.match(router, /getConversationReview:/);
  assert.match(router, /conversation\.review\.open/);
  assert.match(router, /consentToShare, true/);
  assert.match(page, /\["needs_review", "unrated"\]\.includes/);
  assert.match(router, /rating} <= 3/);
});

test("feedback monitoring separates analytics from the review queue", () => {
  for (const marker of [
    "Total feedback",
    "Needs attention",
    "Top issues",
    "All categories",
    "Feedback detail",
    "getFeedbackQueue",
  ])
    assert.match(page + router, new RegExp(marker.replace(/[.?]/g, "\\$&")));
  assert.match(page, /needsReview\(row\)/);
  assert.match(page, /review\.mutate\(\{ conversationId/);
  assert.match(router, /conversationId: aiConversations\.id/);
});

test("mode comparison cells use row-scoped React keys", () => {
  assert.match(page, /map\(\(cell, cellIndex\) =>/);
  assert.match(page, /key=\{`\$\{row\[0\]\}-\$\{cellIndex\}`\}/);
  assert.doesNotMatch(page, /<td key=\{cell\}/);
});

test("router exposes conversation metadata and audit-backed admin mutations", () => {
  for (const marker of [
    "getConversationLogs:",
    "updateFeedbackStatus:",
    "getIssues:",
  ])
    assert.match(router, new RegExp(marker));
  assert.match(router, /aiConversations\.id/);
  assert.match(router, /ai_messages messages/);
});
