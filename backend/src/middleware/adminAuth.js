import { timingSafeEqual } from "node:crypto";

const attempts = new Map();
const WINDOW_MS = 15 * 60 * 1000;
const MAX_ATTEMPTS = 10;

// Best-effort per-instance throttling. Use an edge/WAF rate limit for distributed deployments.
function isRateLimited(ip) {
  const now = Date.now();
  const record = attempts.get(ip);
  if (!record || now - record.startedAt > WINDOW_MS) {
    attempts.set(ip, { count: 0, startedAt: now });
    return false;
  }
  return record.count >= MAX_ATTEMPTS;
}

function recordFailure(ip) {
  const now = Date.now();
  const record = attempts.get(ip);
  if (!record || now - record.startedAt > WINDOW_MS) {
    attempts.set(ip, { count: 1, startedAt: now });
  } else {
    record.count += 1;
  }
}

/** Protect administrative endpoints with a strong server-side passcode. */
export function requireAdmin(req, res, next) {
  const expected = process.env.ADMIN_PASSCODE || "";
  const provided = req.get("x-admin-passcode") || "";
  const ip = req.ip || req.socket?.remoteAddress || "unknown";

  if (isRateLimited(ip)) {
    return res.status(429).json({ detail: "Too many login attempts. Please try again later." });
  }

  if (expected.length < 24) {
    return res.status(503).json({
      detail: "Admin access is not configured securely. Set ADMIN_PASSCODE to a random value of at least 24 characters.",
    });
  }

  const expectedBuffer = Buffer.from(expected);
  const providedBuffer = Buffer.from(provided);
  const matches =
    expectedBuffer.length === providedBuffer.length &&
    timingSafeEqual(expectedBuffer, providedBuffer);

  if (!matches) {
    recordFailure(ip);
    return res.status(401).json({ detail: "Unauthorized" });
  }

  attempts.delete(ip);
  next();
}
