// Lesson 115: Error Handling Part 1 — a 404 handler for unknown routes
// and a central 4-argument error-handling middleware.
function notFound(req, res, next) {
  const err = new Error(`Route not found: ${req.method} ${req.originalUrl}`);
  err.status = 404;
  next(err);
}

// eslint-disable-next-line no-unused-vars
function errorHandler(err, req, res, next) {
  const status = err.status || 500;
  res.status(status).json({
    success: false,
    error: err.message || "Internal Server Error",
    path: req.originalUrl,
  });
}

module.exports = { notFound, errorHandler };
