// Lessons 120-121: Input Validation (Parts 1-2) — never trust client
// input: check types, lengths, allowed values, and sanitize (trim /
// escape) before the controller sees it.
const { body, param, query } = require("express-validator");

const PRIORITIES = ["low", "medium", "high"];

const listTasksValidator = [
  query("priority")
    .optional()
    .isIn(PRIORITIES)
    .withMessage(`priority must be one of: ${PRIORITIES.join(", ")}`),
  query("completed")
    .optional()
    .isBoolean()
    .withMessage("completed must be true or false")
    .toBoolean(),
];

const taskIdValidator = [
  param("id").isInt({ min: 1 }).withMessage("id must be a positive integer").toInt(),
];

const createTaskValidator = [
  body("title")
    .exists({ values: "falsy" })
    .withMessage("title is required")
    .bail()
    .isString()
    .withMessage("title must be a string")
    .trim()
    .isLength({ min: 3, max: 120 })
    .withMessage("title must be 3-120 characters")
    .escape(),
  body("priority")
    .optional()
    .isIn(PRIORITIES)
    .withMessage(`priority must be one of: ${PRIORITIES.join(", ")}`),
];

const updateTaskValidator = [
  ...taskIdValidator,
  body("title")
    .optional()
    .isString()
    .withMessage("title must be a string")
    .trim()
    .isLength({ min: 3, max: 120 })
    .withMessage("title must be 3-120 characters")
    .escape(),
  body("priority")
    .optional()
    .isIn(PRIORITIES)
    .withMessage(`priority must be one of: ${PRIORITIES.join(", ")}`),
  body("completed")
    .optional()
    .isBoolean()
    .withMessage("completed must be true or false")
    .toBoolean(),
  // Reject an empty update instead of silently doing nothing.
  body().custom((value) => {
    const allowed = ["title", "priority", "completed"];
    if (!value || !allowed.some((key) => value[key] !== undefined)) {
      throw new Error("provide at least one of: title, priority, completed");
    }
    return true;
  }),
];

module.exports = {
  PRIORITIES,
  listTasksValidator,
  taskIdValidator,
  createTaskValidator,
  updateTaskValidator,
};
