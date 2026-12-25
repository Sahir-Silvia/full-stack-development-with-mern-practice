const express = require("express");
const taskRoutes = require("./routes/taskRoutes");
const { requestLogger, requireJsonContentType } = require("./middleware/customMiddleware");
const { notFound, errorHandler } = require("./middleware/errorHandler");

const app = express();

app.use(express.json());
app.use(requestLogger); // custom middleware, runs on every request

// Lesson 109: basic routes directly on the app.
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Express Routing API — FSD404 Week 5 practice (Lessons 109-115)",
    requestTime: req.requestTime,
  });
});
app.get("/health", (req, res) => res.status(200).send("OK"));

// Lesson 110: mount the tasks router; JSON check only on write routes.
app.use("/api/tasks", requireJsonContentType, taskRoutes);

// Error handling must be registered last.
app.use(notFound);
app.use(errorHandler);

module.exports = app;
