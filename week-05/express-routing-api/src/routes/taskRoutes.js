// Lesson 110: Express Router. Lessons 120-121: validation chains
// + validate run before controllers.
const express = require("express");
const {
  listTasks, getTask, createTask, updateTask, deleteTask,
} = require("../controllers/taskController");
const {
  listTasksValidator,
  taskIdValidator,
  createTaskValidator,
  updateTaskValidator,
} = require("../validators/taskValidators");
const { validate } = require("../middleware/validate");

const router = express.Router();

router
  .route("/")
  .get(listTasksValidator, validate, listTasks)
  .post(createTaskValidator, validate, createTask);
router
  .route("/:id")
  .get(taskIdValidator, validate, getTask)
  .put(updateTaskValidator, validate, updateTask)
  .delete(taskIdValidator, validate, deleteTask);

module.exports = router;
