export interface Session {
  id: string;
  userId: string;
  createdAt: number;
  expiresAt: number;
  active: boolean;
}

export class SessionPool {
  private readonly sessions = new Map<string, Session>();
  private readonly sessionsByUser = new Map<string, Set<string>>();

  constructor(private readonly maxSessionsPerUser = 3) {}

  create(userId: string, ttlMs: number): Session {
    const activeSessions = this.getActiveSessions(userId);

    if (activeSessions.length >= this.maxSessionsPerUser) {
      const oldest = activeSessions.reduce((a, b) =>
        a.createdAt < b.createdAt ? a : b,
      );

      this.remove(oldest.id);
    }

    const now = Date.now();

    const session: Session = {
      id: crypto.randomUUID(),
      userId,
      createdAt: now,
      expiresAt: now + ttlMs,
      active: true,
    };

    this.sessions.set(session.id, session);

    let userSessions = this.sessionsByUser.get(userId);

    if (!userSessions) {
      userSessions = new Set();
      this.sessionsByUser.set(userId, userSessions);
    }

    userSessions.add(session.id);

    return session;
  }

  get(sessionId: string): Session | undefined {
    const session = this.sessions.get(sessionId);

    if (!session || !session.active || session.expiresAt <= Date.now()) {
      return undefined;
    }

    return session;
  }

  remove(sessionId: string): boolean {
    const session = this.sessions.get(sessionId);

    if (!session) {
      return false;
    }

    this.sessions.delete(sessionId);

    const userSessions = this.sessionsByUser.get(session.userId);
    userSessions?.delete(sessionId);

    if (userSessions?.size === 0) {
      this.sessionsByUser.delete(session.userId);
    }

    return true;
  }

  getActiveSessions(userId: string): Session[] {
    const ids = this.sessionsByUser.get(userId);

    if (!ids) {
      return [];
    }

    const now = Date.now();
    const result: Session[] = [];

    for (const id of ids) {
      const session = this.sessions.get(id);

      if (session?.active && session.expiresAt > now) {
        result.push(session);
      }
    }

    return result;
  }

  revokeAll(userId: string): void {
    const ids = [...(this.sessionsByUser.get(userId) ?? [])];

    for (const id of ids) {
      this.remove(id);
    }
  }
}
