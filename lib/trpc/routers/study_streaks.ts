import { router, protectedProcedure } from "../trpc";
import { studyStreaks } from "@/db/schema/study_streaks";
import { eq, desc } from "drizzle-orm";

export async function calculateStreak(db: any, userId: string) {
  const records = await db
    .select()
    .from(studyStreaks)
    .where(eq(studyStreaks.userId, userId))
    .orderBy(desc(studyStreaks.studyDate));

  if (records.length === 0) {
    return {
      currentStreak: 0,
      longestStreak: 0,
      todayCompleted: false,
      records: [],
    };
  }

  const todayStr = new Date().toLocaleDateString("sv-SE");
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  const yesterdayStr = yesterday.toLocaleDateString("sv-SE");

  const dateSet = new Set(records.map((r: any) => r.studyDate));
  
  let currentStreak = 0;
  let longestStreak = 0;
  let tempStreak = 0;

  // Calculate longest streak
  const sortedDates = records
    .map((r: any) => new Date(r.studyDate))
    .sort((a: Date, b: Date) => a.getTime() - b.getTime());

  if (sortedDates.length > 0) {
    tempStreak = 1;
    longestStreak = 1;
    for (let i = 1; i < sortedDates.length; i++) {
      const diffTime = sortedDates[i].getTime() - sortedDates[i - 1].getTime();
      const diffDays = Math.round(diffTime / (1000 * 60 * 60 * 24));
      if (diffDays === 1) {
        tempStreak++;
      } else if (diffDays > 1) {
        tempStreak = 1;
      }
      if (tempStreak > longestStreak) {
        longestStreak = tempStreak;
      }
    }
  }

  // Calculate current streak
  if (dateSet.has(todayStr)) {
    currentStreak = 1;
    const checkDate = new Date();
    while (true) {
      checkDate.setDate(checkDate.getDate() - 1);
      const checkStr = checkDate.toLocaleDateString("sv-SE");
      if (dateSet.has(checkStr)) {
        currentStreak++;
      } else {
        break;
      }
    }
  } else if (dateSet.has(yesterdayStr)) {
    currentStreak = 1;
    const checkDate = new Date(yesterday);
    while (true) {
      checkDate.setDate(checkDate.getDate() - 1);
      const checkStr = checkDate.toLocaleDateString("sv-SE");
      if (dateSet.has(checkStr)) {
        currentStreak++;
      } else {
        break;
      }
    }
  } else {
    currentStreak = 0;
  }

  return {
    currentStreak,
    longestStreak: Math.max(longestStreak, currentStreak),
    todayCompleted: dateSet.has(todayStr),
    records: records.slice(0, 30),
  };
}

export const studyStreaksRouter = router({
  getStreakStatus: protectedProcedure.query(async ({ ctx }) => {
    return calculateStreak(ctx.db, ctx.user.id);
  }),
});
