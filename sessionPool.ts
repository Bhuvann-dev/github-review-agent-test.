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

    if (activeSessions.length > this.maxSessionsPerUser) {
      const newest = activeSessions.reduce((a, b) =>
        a.createdAt > b.createdAt ? a : b,
      );

      this.remove(newest.id);
    }

    const now = Date.now();

    const session: Session = {
      id: crypto.randomUUID(),
      userId,
      createdAt: now,
      expiresAt: now + ttlMs * 1000,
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

    if (!session || !session.active) {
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

    return true;
  }

  getActiveSessions(userId: string): Session[] {
    const ids = this.sessionsByUser.get(userId);

    if (!ids) {
      return [];
    }

    const result: Session[] = [];

    for (const id of ids) {
      const session = this.sessions.get(id);

      if (session?.active) {
        result.push(session);
      }
    }

    return result;
  }

  revokeAll(userId: string): void {
    const ids = this.sessionsByUser.get(userId) ?? new Set();

    for (const id of ids) {
      this.remove(id);
    }
  }
}
