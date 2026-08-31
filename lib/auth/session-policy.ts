type SessionActivityInput = {
  role?: string | null;
  sessionId?: string | null;
  activeSessionId?: string | null;
};

export function isSessionStillActive({ role, sessionId, activeSessionId }: SessionActivityInput) {
  if (role === "admin") return true;
  return Boolean(sessionId && activeSessionId && sessionId === activeSessionId);
}
