import { and, desc, eq, gt, isNull, lte, or } from "drizzle-orm";
import type { db as database } from "@/db";
import { coursePackages, packageFeatures, userPackageAssignments, users } from "@/db/schema";

const legacyFeatureMenus: Record<string, string[]> = {
  tutor: ["theory", "practice-test", "kaigofukushi-tryout", "kaigofukushi-mogi", "video-learning", "kokushi-navi"],
  ask_question: ["theory", "practice-test", "kaigofukushi-tryout", "kaigofukushi-mogi"],
  planner: ["theory", "practice-test"],
  generated_practice: ["practice-test"],
};

export async function resolveAiEntitlement(db: typeof database, userId: string, feature: string) {
  const now = new Date();
  const assignments = await db.select({ packageId: userPackageAssignments.packageId, feature: packageFeatures.feature, enabled: packageFeatures.enabled, dailyLimit: packageFeatures.dailyLimit, inputTokenLimit: packageFeatures.inputTokenLimit, outputTokenLimit: packageFeatures.outputTokenLimit })
    .from(userPackageAssignments).innerJoin(coursePackages, eq(userPackageAssignments.packageId, coursePackages.id)).innerJoin(packageFeatures, eq(userPackageAssignments.packageId, packageFeatures.packageId))
    .where(and(eq(userPackageAssignments.userId, userId), lte(userPackageAssignments.startsAt, now), or(isNull(userPackageAssignments.expiresAt), gt(userPackageAssignments.expiresAt, now)), eq(coursePackages.isActive, true), eq(packageFeatures.feature, feature), eq(packageFeatures.enabled, true)))
    .orderBy(desc(userPackageAssignments.startsAt), desc(userPackageAssignments.createdAt), desc(userPackageAssignments.id)).limit(1);
  if (assignments[0]) return { entitled: true, source: "package" as const, ...assignments[0] };
  const [user] = await db.select({ allowedMenus: users.allowedMenus, role: users.role }).from(users).where(eq(users.id, userId)).limit(1);
  const entitled = user?.role === "admin" || (legacyFeatureMenus[feature] ?? []).some((menu) => user?.allowedMenus?.includes(menu));
  return { entitled, source: "legacy" as const, packageId: null, feature, enabled: entitled, dailyLimit: null, inputTokenLimit: null, outputTokenLimit: null };
}

export async function resolveKnowledgeFeatureKeys(db: typeof database, userId: string) {
  const now = new Date();
  const [user, packageRows] = await Promise.all([
    db.select({ allowedMenus: users.allowedMenus, role: users.role }).from(users).where(eq(users.id, userId)).limit(1),
    db.select({ feature: packageFeatures.feature }).from(userPackageAssignments).innerJoin(coursePackages, eq(userPackageAssignments.packageId, coursePackages.id)).innerJoin(packageFeatures, eq(userPackageAssignments.packageId, packageFeatures.packageId)).where(and(eq(userPackageAssignments.userId, userId), lte(userPackageAssignments.startsAt, now), eq(coursePackages.isActive, true), eq(packageFeatures.enabled, true), or(isNull(userPackageAssignments.expiresAt), gt(userPackageAssignments.expiresAt, now)))),
  ]);
  if (user[0]?.role === "admin") return ["theory", "practice-test", "kaigofukushi-tryout", "kaigofukushi-mogi", "video-learning", "kokushi-navi", "flashcard"];
  return [...new Set([...(user[0]?.allowedMenus ?? []), ...packageRows.map((row) => row.feature)])];
}
