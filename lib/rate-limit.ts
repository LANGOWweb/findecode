import "server-only";

/**
 * INTERIM in-memory rate limiter.
 *
 * bao-mat-CHUAN-OWASP.md RULE-16 explicitly warns this does NOT work
 * correctly on Vercel serverless — each instance has its own memory, so a
 * determined attacker rotating across instances is not reliably blocked.
 * This is a placeholder until Upstash Redis is wired in (swap the body of
 * `tooMany` for an `@upstash/ratelimit` call; the call sites don't change).
 */
const buckets = new Map<string, { count: number; resetAt: number }>();

export function tooMany(key: string, limit: number, windowSeconds: number): boolean {
  const now = Date.now();
  const bucket = buckets.get(key);
  if (!bucket || bucket.resetAt < now) {
    buckets.set(key, { count: 1, resetAt: now + windowSeconds * 1000 });
    return false;
  }
  bucket.count += 1;
  return bucket.count > limit;
}
