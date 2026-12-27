// Lessons 120-121: Input Validation — express-validator chains run
// first and collect errors; this middleware turns them into one
// 422 response with per-field details (Lesson 116 error shape).
const { validationResult } = require("express-validator");
const { AppError } = require("../utils/AppError");

function validate(req, res, next) {
  const result = validationResult(req);
  if (result.isEmpty()) return next();
  const details = result.array().map((e) => ({
    field: e.path,
    message: e.msg,
    value: e.value,
  }));
  return next(new AppError("Validation failed", 422, details));
}

module.exports = { validate };
