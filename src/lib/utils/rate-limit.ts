import "server-only";
import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";

const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 5;

let upstash: Ratelimit | null | undefined;

function getUpstash(): Ratelimit | null {
  if (upstash !== undefined) return upstash;
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;
  upstash =
    url && token
      ? new Ratelimit({
          redis: new Redis({ url, token }),
          limiter: Ratelimit.slidingWindow(MAX_REQUESTS, "10 m"),
          prefix: "kitchen:forms",
          analytics: false,
        })
      : null;
  return upstash;
}

/** In-memory fallback (per server instance) for development / non-Redis setups. */
const memory = new Map<string, number[]>();

function memoryLimit(key: string): boolean {
  const now = Date.now();
  const hits = (memory.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  if (hits.length >= MAX_REQUESTS) {
    memory.set(key, hits);
    return false;
  }
  hits.push(now);
  memory.set(key, hits);
  if (memory.size > 5000) {
    for (const [k, v] of memory) {
      if (v.every((t) => now - t >= WINDOW_MS)) memory.delete(k);
    }
  }
  return true;
}

/** Returns true when the request is allowed. */
export async function checkRateLimit(identifier: string): Promise<boolean> {
  const limiter = getUpstash();
  if (limiter) {
    try {
      const { success } = await limiter.limit(identifier);
      return success;
    } catch (error) {
      console.error("[rate-limit] Upstash unavailable, using memory fallback", error);
    }
  }
  return memoryLimit(identifier);
}
