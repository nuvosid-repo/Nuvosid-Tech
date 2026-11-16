// Lightweight bot protection for the public forms (server-only).
//  1. Honeypot: a hidden "website" field humans never see. Bots fill it.
//  2. Rate limit: max N submissions per IP per window. In-memory, so on
//     serverless hosting it is per instance — good enough to stop floods.

export const HONEYPOT = "website";

const hits = new Map();

export function clientIp(request) {
  const fwd = request.headers.get("x-forwarded-for");
  return (fwd ? fwd.split(",")[0] : request.headers.get("x-real-ip")) || "unknown";
}

/** true when this IP has exceeded `max` requests within `windowMs`. */
export function isRateLimited(key, { max = 5, windowMs = 10 * 60 * 1000 } = {}) {
  const now = Date.now();
  const recent = (hits.get(key) || []).filter((t) => now - t < windowMs);
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > 5000) hits.clear(); // keep memory bounded
  return recent.length > max;
}
