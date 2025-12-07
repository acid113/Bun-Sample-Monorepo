import { cache } from "@repo/cache";
import { db, sessions, users } from "@repo/db";
import { eq, and, gt } from "drizzle-orm";

/**
 * Resolve user session with Redis-first caching strategy
 * 1. Try Redis cache first
 * 2. On cache miss, query PostgreSQL
 * 3. Store result in Redis with TTL
 * 4. Return session or null
 */
export async function getSession(token: string) {
  const splitToken = token.split(".");
  if (splitToken.length > 1) {
    token = splitToken[0];
  }

  // Step 1: Try Redis cache first
  const cached = await cache.get<{
    id: string;
    userId: string;
    token: string;
    expiresAt: Date;
    createdAt: Date;
  }>(token);

  
  if (cached) {
    // Verify session is still valid
    if (new Date(cached.expiresAt) > new Date()) {
      // Fetch user data
      const user = await db.query.users.findFirst({
        where: eq(users.id, cached.userId),
      });
      
      if (user) {
        return {
          session: {
            id: cached.id,
            userId: cached.userId,
            token: cached.token,
            expiresAt: cached.expiresAt,
            createdAt: cached.createdAt,
          },
          user,
        };
      }
    } else {
      // Expired session, remove from cache
      await cache.del(token);
    }
  }

  // Step 2: Cache miss - query PostgreSQL
  const session = await db.query.sessions.findFirst({
    where: and(
      eq(sessions.token, token),
      gt(sessions.expiresAt, new Date())
    ),
    with: {
      user: true,
    },
  });

  if (!session) {
    return null;
  }

  // Step 3: Store result in Redis with TTL (1 hour)
  const ttl = Math.floor(
    (new Date(session.expiresAt).getTime() - Date.now()) / 1000
  );
  if (ttl > 0) {
    await cache.set(
      token,
      {
        id: session.id,
        userId: session.userId,
        token: token,
        expiresAt: session.expiresAt,
        createdAt: session.createdAt,
      },
      Math.min(ttl, 3600) // Max 1 hour TTL
    );
  }

  return {
    session: {
      id: session.id,
      userId: session.userId,
      token: session.token,
      expiresAt: session.expiresAt,
      createdAt: session.createdAt,
    },
    user: session.user,
  };
}
