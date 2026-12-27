// Lesson 114: Custom Middleware — functions (req, res, next) that run
// before route handlers. Call next() to continue, or respond / next(err).
// Lesson 116: expected failures use AppError so they stay visible.
const { AppError } = require("../utils/AppError");

function requestLogger(req, res, next) {
  req.requestTime = new Date().toISOString();
  res.set("X-Request-Time", req.requestTime);
  next();
}

function requireJsonContentType(req, res, next) {
  if (["POST", "PUT", "PATCH"].includes(req.method)) {
    const type = req.headers["content-type"] || "";
    if (!type.includes("application/json")) {
      return next(new AppError("Content-Type must be application/json", 415));
    }
  }
  next();
}

module.exports = { requestLogger, requireJsonContentType };
