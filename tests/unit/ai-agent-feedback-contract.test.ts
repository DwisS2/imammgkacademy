import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const route = readFileSync("app/api/ai/agent/route.ts", "utf8");
const panel = readFileSync("components/ai/AiChatPanel.tsx", "utf8");

test("agent answers persist as feedback-addressable AI messages", () => {
  assert.match(route, /insert\(aiConversations\)/);
  assert.match(route, /insert\(aiMessages\)/);
  assert.match(route, /role: "assistant"/);
  assert.match(route, /messageId: persistedMessageId/);
  assert.match(route, /conversationId: persistedConversationId/);
});

test("student panel exposes feedback controls when an AI message has an id", () => {
  assert.match(panel, /submitFeedback\.useMutation/);
  assert.match(panel, /line\.role === "assistant" && line\.messageId/);
  assert.match(panel, /consentToShare: true/);
});
