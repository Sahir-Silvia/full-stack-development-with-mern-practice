// Lesson 114: Custom Middleware — functions (req, res, next) that run
// before route handlers. Call next() to continue, or respond / next(err).
function requestLogger(req, res, next) {
  req.requestTime = new Date().toISOString();
  res.set("X-Request-Time", req.requestTime);
  next();
}

function requireJsonContentType(req, res, next) {
  if (["POST", "PUT", "PATCH"].includes(req.method)) {
    const type = req.headers["content-type"] || "";
    if (!type.includes("application/json")) {
      const err = new Error("Content-Type must be application/json");
      err.status = 415;
      return next(err);
    }
  }
  next();
}

module.exports = { requestLogger, requireJsonContentType };
