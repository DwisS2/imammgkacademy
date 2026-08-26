import { and, desc, eq, gt, isNull, lte, or } from "drizzle-orm";
import type { db as database } from "@/db";
import { coursePackages, packageFeatures, userPackageAssignments, users } from "@/db/schema";

export const AI_ACCESS_REQUIRED = "AI_ACCESS_REQUIRED" as const;
export type StudentPermissions = { aiTutor: boolean };

export function hasAiTutorAccess(user: { role: string; studentPermissions?: StudentPermissions | null } | undefined) {
  return Boolean(user && (user.role === "admin" || user.studentPermissions?.aiTutor === true));
}

export async function resolveAiTutorAccess(db: typeof database, userId: string) {
  const [user] = await db.select({ role: users.role, studentPermissions: users.studentPermissions }).from(users).where(eq(users.id, userId)).limit(1);
  return hasAiTutorAccess(user);
}

const legacyFeatureMenus: Record<string, string[]> = {
  tutor: ["theory", "practice-test", "kaigofukushi-tryout", "kaigofukushi-mogi", "video-learning", "kokushi-navi"],
  ask_question: ["theory", "practice-test", "kaigofukushi-tryout", "kaigofukushi-mogi"],
  planner: ["theory", "practice-test"],
  generated_practice: ["practice-test"],
};

export function hasCurrentAiAccountAccess(user: { role: string; accessExpirationDate: Date | null } | undefined, now = new Date()) {
  return Boolean(user && (user.role === "admin" || user.accessExpirationDate === null || user.accessExpirationDate > now));
}

export async function resolveAiEntitlement(db: typeof database, userId: string, feature: string) {
  const now = new Date();
  const [[user], assignments] = await Promise.all([
    db.select({ allowedMenus: users.allowedMenus, role: users.role, studentPermissions: users.studentPermissions, accessExpirationDate: users.accessExpirationDate }).from(users).where(eq(users.id, userId)).limit(1),
    db.select({ packageId: userPackageAssignments.packageId, feature: packageFeatures.feature, enabled: packageFeatures.enabled, dailyLimit: packageFeatures.dailyLimit, inputTokenLimit: packageFeatures.inputTokenLimit, outputTokenLimit: packageFeatures.outputTokenLimit })
      .from(userPackageAssignments).innerJoin(coursePackages, eq(userPackageAssignments.packageId, coursePackages.id)).innerJoin(packageFeatures, eq(userPackageAssignments.packageId, packageFeatures.packageId))
      .where(and(eq(userPackageAssignments.userId, userId), lte(userPackageAssignments.startsAt, now), or(isNull(userPackageAssignments.expiresAt), gt(userPackageAssignments.expiresAt, now)), eq(coursePackages.isActive, true), eq(packageFeatures.feature, feature), eq(packageFeatures.enabled, true)))
      .orderBy(desc(userPackageAssignments.startsAt), desc(userPackageAssignments.createdAt), desc(userPackageAssignments.id)).limit(1),
  ]);
  if (!user || !hasAiTutorAccess(user) || !hasCurrentAiAccountAccess(user, now)) return { entitled: false, source: "legacy" as const, packageId: null, feature, enabled: false, dailyLimit: null, inputTokenLimit: null, outputTokenLimit: null };
  if (user.role === "admin") return { entitled: true, source: "legacy" as const, packageId: null, feature, enabled: true, dailyLimit: null, inputTokenLimit: null, outputTokenLimit: null };
  if (assignments[0]) return { entitled: true, source: "package" as const, ...assignments[0] };
  const entitled = (legacyFeatureMenus[feature] ?? []).some((menu) => user.allowedMenus.includes(menu));
  return { entitled, source: "legacy" as const, packageId: null, feature, enabled: entitled, dailyLimit: null, inputTokenLimit: null, outputTokenLimit: null };
}

export async function resolveKnowledgeFeatureKeys(db: typeof database, userId: string) {
  const now = new Date();
  const [user, packageRows] = await Promise.all([
    db.select({ allowedMenus: users.allowedMenus, role: users.role, studentPermissions: users.studentPermissions, accessExpirationDate: users.accessExpirationDate }).from(users).where(eq(users.id, userId)).limit(1),
    db.select({ feature: packageFeatures.feature }).from(userPackageAssignments).innerJoin(coursePackages, eq(userPackageAssignments.packageId, coursePackages.id)).innerJoin(packageFeatures, eq(userPackageAssignments.packageId, packageFeatures.packageId)).where(and(eq(userPackageAssignments.userId, userId), lte(userPackageAssignments.startsAt, now), eq(coursePackages.isActive, true), eq(packageFeatures.enabled, true), or(isNull(userPackageAssignments.expiresAt), gt(userPackageAssignments.expiresAt, now)))),
  ]);
  if (user[0]?.role === "admin") return ["theory", "practice-test", "kaigofukushi-tryout", "kaigofukushi-mogi", "video-learning", "kokushi-navi", "flashcard"];
  if (!hasAiTutorAccess(user[0]) || !hasCurrentAiAccountAccess(user[0], now)) return [];
  return [...new Set([...(user[0]?.allowedMenus ?? []), ...packageRows.map((row) => row.feature)])];
}
