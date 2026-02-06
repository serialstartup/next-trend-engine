import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";

// Initialize Redis client
const redis = new Redis({
  url: process.env.UPSTASH_REDIS_REST_URL ?? "",
  token: process.env.UPSTASH_REDIS_REST_TOKEN ?? "",
});

// Create rate limiter instances

// General API rate limit: 100 requests per minute
export const apiRateLimit = new Ratelimit({
  redis,
  limiter: Ratelimit.slidingWindow(100, "1 m"),
  analytics: true,
  prefix: "api",
});

// AI endpoints rate limit: 20 requests per minute
export const aiRateLimit = new Ratelimit({
  redis,
  limiter: Ratelimit.slidingWindow(20, "1 m"),
  analytics: true,
  prefix: "ai",
});

// Auth endpoints rate limit: 10 requests per minute
export const authRateLimit = new Ratelimit({
  redis,
  limiter: Ratelimit.slidingWindow(10, "1 m"),
  analytics: true,
  prefix: "auth",
});

// Download/Export rate limit: 5 requests per minute
export const exportRateLimit = new Ratelimit({
  redis,
  limiter: Ratelimit.slidingWindow(5, "1 m"),
  analytics: true,
  prefix: "export",
});

// Helper to get client IP
export function getClientIP(request: Request): string {
  return request.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? 
         request.headers.get("x-real-ip") ?? 
         "127.0.0.1";
}

// Rate limit check helper
export async function checkRateLimit(
  request: Request,
  limiter: Ratelimit,
  identifier?: string
): Promise<{ success: boolean; remaining?: number; reset?: number }> {
  const ip = identifier ?? getClientIP(request);
  
  const { success, limit, reset, remaining } = await limiter.limit(ip);
  
  return { 
    success, 
    remaining: remaining ?? limit, 
    reset: reset 
  };
}
