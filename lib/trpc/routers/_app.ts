import { router } from "../trpc";
import { questionsRouter } from "./questions";
import { authRouter } from "./auth";
import { bookmarksRouter } from "./bookmarks";
import { progressRouter } from "./progress";
import { statsRouter } from "./stats";
import { questionNotesRouter } from "./question_notes";
import { studyStreaksRouter } from "./study_streaks";
import { adminRouter } from "./admin";
import { jlptQuestionsRouter } from "./jlpt_questions";
import { jlptProgressRouter } from "./jlpt_progress";
import { jlptBookmarksRouter } from "./jlpt_bookmarks";
import { mogiRouter } from "./mogi";
import { adminMogiRouter } from "./admin_mogi";

export const appRouter = router({
  questions: questionsRouter,
  auth: authRouter,
  bookmarks: bookmarksRouter,
  progress: progressRouter,
  stats: statsRouter,
  questionNotes: questionNotesRouter,
  studyStreaks: studyStreaksRouter,
  admin: adminRouter,
  jlptQuestions: jlptQuestionsRouter,
  jlptProgress: jlptProgressRouter,
  jlptBookmarks: jlptBookmarksRouter,
  mogi: mogiRouter,
  adminMogi: adminMogiRouter,
});

export type AppRouter = typeof appRouter;

