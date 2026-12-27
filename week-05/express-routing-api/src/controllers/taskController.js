// Lesson 111: Controller Pattern. Lessons 120-121: input is already
// validated/sanitized before it reaches these controllers.
// Lesson 116: expected failures are thrown as AppError; asyncHandler
// forwards them to the central error middleware.
const { tasks } = require("../data/tasks");
const { AppError } = require("../utils/AppError");
const { asyncHandler } = require("../utils/asyncHandler");

function findTaskOr404(id) {
  const task = tasks.find((t) => t.id === id);
  if (!task) throw new AppError(`Task ${id} not found`, 404);
  return task;
}

const listTasks = asyncHandler(async (req, res) => {
  const { priority, completed } = req.query;
  let result = tasks;
  if (priority) result = result.filter((t) => t.priority === priority);
  if (completed !== undefined) {
    result = result.filter((t) => t.completed === completed);
  }
  res.set("X-Total-Count", String(result.length));
  res.status(200).json({ success: true, count: result.length, data: result });
});

const getTask = asyncHandler(async (req, res) => {
  res.status(200).json({ success: true, data: findTaskOr404(req.params.id) });
});

const createTask = asyncHandler(async (req, res) => {
  const { title, priority = "medium" } = req.body;
  const task = {
    id: Math.max(0, ...tasks.map((t) => t.id)) + 1,
    title,
    priority,
    completed: false,
  };
  tasks.push(task);
  res.status(201).location(`/api/tasks/${task.id}`).json({ success: true, data: task });
});

const updateTask = asyncHandler(async (req, res) => {
  const task = findTaskOr404(req.params.id);
  const { title, priority, completed } = req.body;
  if (title !== undefined) task.title = title;
  if (priority !== undefined) task.priority = priority;
  if (completed !== undefined) task.completed = completed;
  res.status(200).json({ success: true, data: task });
});

const deleteTask = asyncHandler(async (req, res) => {
  const index = tasks.findIndex((t) => t.id === req.params.id);
  if (index === -1) throw new AppError(`Task ${req.params.id} not found`, 404);
  const [removed] = tasks.splice(index, 1);
  res.status(200).json({ success: true, data: removed });
});

module.exports = { listTasks, getTask, createTask, updateTask, deleteTask };
