import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";

const rateLimiter = (() => {
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;

  if (!url || !token) return null;

  return new Ratelimit({
    redis: new Redis({ url, token }),
    limiter: Ratelimit.slidingWindow(5, "10 m"),
    prefix: "portfolio:contact",
  });
})();

function getClientIp(request: Request) {
  const directIp = request.headers.get("x-real-ip")?.trim();
  if (directIp) return directIp;

  const forwardedFor = request.headers.get("x-forwarded-for");
  const forwardedIps = forwardedFor
    ?.split(",")
    .map((ip) => ip.trim())
    .filter(Boolean);

  // The last address is the closest trusted proxy in the forwarded chain.
  return forwardedIps?.at(-1) ?? "unknown";
}

async function hashIdentifier(value: string) {
  const digest = await crypto.subtle.digest(
    "SHA-256",
    new TextEncoder().encode(value)
  );

  return Array.from(new Uint8Array(digest), (byte) =>
    byte.toString(16).padStart(2, "0")
  ).join("");
}

export async function limitContactRequest(request: Request) {
  if (!rateLimiter) return { configured: false as const };

  const identifier = await hashIdentifier(getClientIp(request));
  const result = await rateLimiter.limit(identifier);

  return {
    configured: true as const,
    ...result,
  };
}
