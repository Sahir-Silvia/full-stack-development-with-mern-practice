// Lesson 122: Security Best Practices — defence in depth:
// helmet security headers, CORS allow-list (no "*"), a simple
// per-IP rate limit, and (in app.js) disabled X-Powered-By plus a
// small JSON body limit. Secrets stay in env vars (Lesson 117).
const helmet = require("helmet");
const cors = require("cors");
const { config } = require("../config/env");
const { AppError } = require("../utils/AppError");

const securityHeaders = helmet();

const corsPolicy = cors({
  origin(origin, callback) {
    // Non-browser clients (curl, tests) send no Origin — allow them.
    if (!origin || config.corsOrigins.includes(origin)) {
      return callback(null, true);
    }
    return callback(new AppError(`Origin not allowed by CORS: ${origin}`, 403));
  },
});

// Minimal in-memory fixed-window limiter (practice version of what
// express-rate-limit does; a real deployment uses that package).
function rateLimit({ windowMs = 60_000, max = 300 } = {}) {
  const hits = new Map(); // ip -> { count, resetAt }
  return function limiter(req, res, next) {
    const now = Date.now();
    const entry = hits.get(req.ip);
    if (!entry || now >= entry.resetAt) {
      hits.set(req.ip, { count: 1, resetAt: now + windowMs });
      return next();
    }
    entry.count += 1;
    if (entry.count > max) {
      res.set("Retry-After", String(Math.ceil((entry.resetAt - now) / 1000)));
      return next(new AppError("Too many requests, please try again later", 429));
    }
    return next();
  };
}

module.exports = { securityHeaders, corsPolicy, rateLimit };
