// Lesson 110: Express Router — group related routes in their own module,
// then mount the router in app.js with app.use("/api/tasks", taskRoutes).
const express = require("express");
const {
  listTasks, getTask, createTask, updateTask, deleteTask,
} = require("../controllers/taskController");

const router = express.Router();

// Lesson 109: Routing Basics — method + path define each route.
router.route("/").get(listTasks).post(createTask);
router.route("/:id").get(getTask).put(updateTask).delete(deleteTask);

module.exports = router;
