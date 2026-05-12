export interface Session {
  id: string;
  userId: string;
  createdAt: number;
  expiresAt: number;
}

export function createSession(userId: string, durationMs: number = 3600000): Session {
  const now = Date.now();
  return {
    id: `sess_${now}_${Math.random().toString(36).slice(2, 10)}`,
    userId,
    createdAt: now,
    expiresAt: now + durationMs,
  };
}

export function isSessionValid(session: Session): boolean {
  return Date.now() < session.expiresAt;
}

export function remainingTimeMs(session: Session): number {
  const remaining = session.expiresAt - Date.now();
  return Math.max(0, remaining);
}
