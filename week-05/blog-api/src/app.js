// Lessons 123-125: Blog API app — exported without listening so tests
// can start it on an ephemeral port.
const express = require("express");
const postRoutes = require("./routes/postRoutes");
const authorRoutes = require("./routes/authorRoutes");

const app = express();
app.disable("x-powered-by");
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Blog API practice — Lessons 123-135",
    endpoints: [
      "/api/posts",
      "/api/posts/:id",
      "/api/posts/stats/summary",
      "/api/authors",
      "/api/authors/:id",
    ],
  });
});

app.use("/api/posts", postRoutes);
app.use("/api/authors", authorRoutes);

app.use((req, res) => {
  res.status(404).json({ success: false, error: "Route not found" });
});

// Central error handler: Mongoose ValidationError -> 422 with field
// details, duplicate slug -> 409, anything else -> 500.
// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
  if (err.name === "ValidationError") {
    const details = {};
    for (const [field, fieldError] of Object.entries(err.errors)) {
      details[field] = fieldError.message;
    }
    return res
      .status(422)
      .json({ success: false, error: "Validation failed", details });
  }
  const status = err.statusCode || 500;
  return res.status(status).json({
    success: false,
    error: status === 500 ? "Internal server error" : err.message,
  });
});

module.exports = app;
