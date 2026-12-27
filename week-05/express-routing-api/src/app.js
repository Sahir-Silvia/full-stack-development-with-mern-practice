const express = require("express");
const { config } = require("./config/env");
const taskRoutes = require("./routes/taskRoutes");
const uploadRoutes = require("./routes/uploadRoutes");
const { requestLogger, requireJsonContentType } = require("./middleware/customMiddleware");
const { securityHeaders, corsPolicy, rateLimit } = require("./middleware/security");
const { notFound, errorHandler } = require("./middleware/errorHandler");

const app = express();

// Lesson 122: Security Best Practices.
app.disable("x-powered-by");
app.use(securityHeaders);
app.use(corsPolicy);
app.use(rateLimit());
app.use(express.json({ limit: config.jsonBodyLimit }));
app.use(requestLogger);

app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Express Routing API — FSD404 Week 5 practice (Lessons 109-122)",
    requestTime: req.requestTime,
  });
});
app.get("/health", (req, res) => res.status(200).send("OK"));

app.use("/api/tasks", requireJsonContentType, taskRoutes);
// Lessons 118-119: file uploads (multipart, so no JSON guard here).
app.use("/api/uploads", uploadRoutes);

// Error handling must be registered last (Lessons 115-116).
app.use(notFound);
app.use(errorHandler);

module.exports = app;
