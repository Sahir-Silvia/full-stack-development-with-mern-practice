// Lesson 117: Environment Variables — port and settings come from
// src/config/env.js (process.env / .env), not hard-coded values.
const app = require("./app");
const { config, configSummary } = require("./config/env");

const server = app.listen(config.port, () => {
  console.log(`Express Routing API listening on http://localhost:${config.port}`);
  console.log("Config:", configSummary());
});

// Lesson 116: last-resort handler for unexpected failures.
process.on("unhandledRejection", (err) => {
  console.error("Unhandled rejection:", err);
  server.close(() => process.exit(1));
});
