// Lesson 116: Error Handling (Part 2) — one error type for expected
// ("operational") failures: bad input, not found, forbidden, etc.
// Programming bugs stay plain Errors and become a generic 500, so
// internal details never leak to the client.
class AppError extends Error {
  constructor(message, status = 400, details = undefined) {
    super(message);
    this.name = "AppError";
    this.status = status;
    this.isOperational = true;
    if (details !== undefined) this.details = details;
    Error.captureStackTrace(this, AppError);
  }
}

module.exports = { AppError };
