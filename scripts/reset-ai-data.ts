import { db } from "@/db";
import {
  aiAgentLearningSessions,
  aiAgentSuggestions,
  aiAgentToolEvents,
  aiAgentRuns,
  aiCitations,
  aiFeedback,
  aiGeneratedAttempts,
  aiGeneratedQuestions,
  aiGeneratedExercises,
  aiQuestionLocks,
  aiRecommendations,
  aiStudyPlans,
  aiMessages,
  aiConversations,
} from "@/db/schema";

const apply = process.argv.includes("--apply");

if (!apply) {
  console.log("AI reset dry-run. No data changed.");
  console.log("Run with --apply only after taking a database backup and disabling AI globally.");
  process.exit(0);
}

await db.transaction(async (tx) => {
  await tx.delete(aiAgentToolEvents);
  await tx.delete(aiAgentSuggestions);
  await tx.delete(aiAgentLearningSessions);
  await tx.delete(aiAgentRuns);
  await tx.delete(aiCitations);
  await tx.delete(aiFeedback);
  await tx.delete(aiGeneratedAttempts);
  await tx.delete(aiGeneratedQuestions);
  await tx.delete(aiGeneratedExercises);
  await tx.delete(aiQuestionLocks);
  await tx.delete(aiRecommendations);
  await tx.delete(aiStudyPlans);
  await tx.delete(aiMessages);
  await tx.delete(aiConversations);
});

console.log("AI learner runtime data reset. Provider, rights, source, and official learning data were preserved.");
