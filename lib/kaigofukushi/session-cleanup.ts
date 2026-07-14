export const kaigoSessionCleanupConfig = {
  inactiveThresholdHours: Number(process.env.KAIGO_SESSION_ABANDON_HOURS ?? 168),
};

export function getKaigoSessionAbandonCutoff(now = new Date()) {
  return new Date(now.getTime() - kaigoSessionCleanupConfig.inactiveThresholdHours * 3_600_000);
}

export function isKaigoSessionStale(lastActivityAt: Date | string | null, now = new Date()) {
  if (!lastActivityAt) return false;
  const date = typeof lastActivityAt === "string" ? new Date(lastActivityAt) : lastActivityAt;
  return date.getTime() < getKaigoSessionAbandonCutoff(now).getTime();
}
