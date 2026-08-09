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
import { videoRouter } from "./video";
import { adminVideoRouter } from "./admin_video";
import { kokushiRouter } from "./kokushi";
import { adminKokushiRouter } from "./admin_kokushi";
import { adminKokushiMonitoringRouter } from "./admin_kokushi_monitoring";
import { theoryRouter, adminTheoryRouter } from "./theory";
import { flashcardRouter, adminFlashcardRouter } from "./flashcard";
import { jlptMockExamRouter } from "./jlpt_mock_exam";
import { adminJlptMockExamRouter } from "./admin_jlpt_mock_exam";
import { adminJlptMonitoringRouter } from "./admin_jlpt_monitoring";
import { adminKaigoMonitoringRouter } from "./admin_kaigo_monitoring";
import { adminKaigoUnitsRouter } from "./admin_kaigo_units";
import { aiRouter } from "./ai";
import { adminAiRouter } from "./admin_ai";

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
  video: videoRouter,
  adminVideo: adminVideoRouter,
  kokushi: kokushiRouter,
  adminKokushi: adminKokushiRouter,
  adminKokushiMonitoring: adminKokushiMonitoringRouter,
  theory: theoryRouter,
  adminTheory: adminTheoryRouter,
  flashcard: flashcardRouter,
  adminFlashcard: adminFlashcardRouter,
  jlptMockExam: jlptMockExamRouter,
  adminJlptMockExam: adminJlptMockExamRouter,
  adminJlptMonitoring: adminJlptMonitoringRouter,
  adminKaigoMonitoring: adminKaigoMonitoringRouter,
  adminKaigoUnits: adminKaigoUnitsRouter,
  ai: aiRouter,
  adminAi: adminAiRouter,
});

export type AppRouter = typeof appRouter;
