import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";

export function getRateLimiter() {
  const redis = Redis.fromEnv();
  return new Ratelimit({
    redis,
    limiter: Ratelimit.fixedWindow(8, "10 s"),
  });
}
