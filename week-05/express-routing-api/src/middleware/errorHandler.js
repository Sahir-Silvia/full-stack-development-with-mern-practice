// Lessons 115-116: Error Handling (Parts 1-2) — 404 handler plus a
// central 4-argument error middleware. Part 2 additions: operational
// AppErrors keep their status/message/details; known library errors
// (bad JSON, multer limits) map to clean client errors; anything else
// is a generic 500 with no internal detail. Stack traces are only
// exposed outside production.
const multer = require("multer");
const { config } = require("../config/env");
const { AppError } = require("../utils/AppError");

function notFound(req, res, next) {
  next(new AppError(`Route not found: ${req.method} ${req.originalUrl}`, 404));
}

// eslint-disable-next-line no-unused-vars
function errorHandler(err, req, res, next) {
  let status = err.status || 500;
  let message = err.message || "Internal Server Error";
  let details = err.details;

  if (err instanceof multer.MulterError) {
    status = err.code === "LIMIT_FILE_SIZE" ? 413 : 400;
    message =
      err.code === "LIMIT_FILE_SIZE"
        ? `File too large. Max size is ${config.uploadMaxBytes} bytes.`
        : `Upload error: ${err.message}`;
  } else if (err.type === "entity.parse.failed" || err instanceof SyntaxError) {
    status = 400;
    message = "Request body is not valid JSON";
  } else if (err.type === "entity.too.large") {
    status = 413;
    message = "Request body too large";
  } else if (!err.isOperational) {
    console.error(err);
    status = 500;
    message = "Internal Server Error";
    details = undefined;
  }

  const body = { success: false, error: message, path: req.originalUrl };
  if (details !== undefined) body.details = details;
  if (!config.isProduction && err.stack) body.stack = err.stack;
  res.status(status).json(body);
}

module.exports = { notFound, errorHandler };
