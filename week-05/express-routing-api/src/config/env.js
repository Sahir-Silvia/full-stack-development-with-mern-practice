// Lesson 117: Environment Variables — configuration comes from the
// environment (a local .env file in development, real env vars in
// production), never hard-coded secrets in source. .env is git-ignored;
// .env.example documents the names without real values.
require("dotenv").config({ quiet: true });

function parsePositiveInt(name, fallback) {
  const raw = process.env[name];
  if (raw === undefined || raw === "") return fallback;
  const value = Number(raw);
  if (!Number.isInteger(value) || value <= 0) {
    throw new Error(`${name} must be a positive integer, got "${raw}"`);
  }
  return value;
}

const nodeEnv = process.env.NODE_ENV || "development";
if (!["development", "test", "production"].includes(nodeEnv)) {
  throw new Error(`NODE_ENV must be development, test or production, got "${nodeEnv}"`);
}

const config = Object.freeze({
  nodeEnv,
  isProduction: nodeEnv === "production",
  port: parsePositiveInt("PORT", 3000),
  // Comma-separated allow-list for CORS (Lesson 122); no wildcard default.
  corsOrigins: (process.env.CORS_ORIGINS || "http://localhost:3000")
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean),
  uploadMaxBytes: parsePositiveInt("UPLOAD_MAX_BYTES", 1024 * 1024), // 1 MB
  jsonBodyLimit: process.env.JSON_BODY_LIMIT || "10kb",
});

// Safe summary for logs: names/values of non-secret settings only.
function configSummary() {
  return {
    nodeEnv: config.nodeEnv,
    port: config.port,
    corsOrigins: config.corsOrigins,
    uploadMaxBytes: config.uploadMaxBytes,
    jsonBodyLimit: config.jsonBodyLimit,
  };
}

module.exports = { config, configSummary };
