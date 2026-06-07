import { router } from "../trpc";
import { questionsRouter } from "./questions";
import { authRouter } from "./auth";
import { bookmarksRouter } from "./bookmarks";
import { progressRouter } from "./progress";
import { statsRouter } from "./stats";
import { questionNotesRouter } from "./question_notes";
import { studyStreaksRouter } from "./study_streaks";
import { adminRouter } from "./admin";

export const appRouter = router({
  questions: questionsRouter,
  auth: authRouter,
  bookmarks: bookmarksRouter,
  progress: progressRouter,
  stats: statsRouter,
  questionNotes: questionNotesRouter,
  studyStreaks: studyStreaksRouter,
  admin: adminRouter,
});

export type AppRouter = typeof appRouter;
