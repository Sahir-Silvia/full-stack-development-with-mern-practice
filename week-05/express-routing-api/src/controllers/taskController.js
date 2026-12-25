// Lesson 111: Controller Pattern — route handlers live in controllers,
// routes only map URLs + methods to controller functions.
const { tasks } = require("../data/tasks");

// Lesson 112: Request Object — req.params, req.query, req.body, req.headers.
// Lesson 113: Response Object — res.status().json(), res.set(), res.send().
function listTasks(req, res) {
  const { priority, completed } = req.query;
  let result = tasks;
  if (priority) result = result.filter((t) => t.priority === priority);
  if (completed !== undefined) {
    result = result.filter((t) => String(t.completed) === completed);
  }
  res.set("X-Total-Count", String(result.length));
  res.status(200).json({ success: true, count: result.length, data: result });
}

function getTask(req, res, next) {
  const id = Number(req.params.id);
  const task = tasks.find((t) => t.id === id);
  if (!task) {
    const err = new Error(`Task ${id} not found`);
    err.status = 404;
    return next(err); // Lesson 115: pass errors to error middleware
  }
  res.status(200).json({ success: true, data: task });
}

function createTask(req, res, next) {
  const { title, priority = "medium" } = req.body || {};
  if (!title || typeof title !== "string" || !title.trim()) {
    const err = new Error("title is required");
    err.status = 400;
    return next(err);
  }
  if (!["low", "medium", "high"].includes(priority)) {
    const err = new Error("priority must be low, medium or high");
    err.status = 400;
    return next(err);
  }
  const task = {
    id: Math.max(0, ...tasks.map((t) => t.id)) + 1,
    title: title.trim(),
    priority,
    completed: false,
  };
  tasks.push(task);
  res.status(201).location(`/api/tasks/${task.id}`).json({ success: true, data: task });
}

function updateTask(req, res, next) {
  const id = Number(req.params.id);
  const task = tasks.find((t) => t.id === id);
  if (!task) {
    const err = new Error(`Task ${id} not found`);
    err.status = 404;
    return next(err);
  }
  const { title, priority, completed } = req.body || {};
  if (title !== undefined) task.title = String(title);
  if (priority !== undefined) task.priority = priority;
  if (completed !== undefined) task.completed = Boolean(completed);
  res.status(200).json({ success: true, data: task });
}

function deleteTask(req, res, next) {
  const id = Number(req.params.id);
  const index = tasks.findIndex((t) => t.id === id);
  if (index === -1) {
    const err = new Error(`Task ${id} not found`);
    err.status = 404;
    return next(err);
  }
  const [removed] = tasks.splice(index, 1);
  res.status(200).json({ success: true, data: removed });
}

module.exports = { listTasks, getTask, createTask, updateTask, deleteTask };
