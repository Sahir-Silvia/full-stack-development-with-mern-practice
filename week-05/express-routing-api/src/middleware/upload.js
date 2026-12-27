// Lessons 118-119: File Uploads (Parts 1-2) — multer parses
// multipart/form-data. Part 1: disk storage with a generated, safe
// filename (never the client's raw name = path traversal risk).
// Part 2: limits + file-type filter, errors handled centrally.
const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");
const multer = require("multer");
const { config } = require("../config/env");
const { AppError } = require("../utils/AppError");

const uploadDir = path.join(__dirname, "..", "..", "uploads");
fs.mkdirSync(uploadDir, { recursive: true });

const ALLOWED_TYPES = new Map([
  ["image/png", ".png"],
  ["image/jpeg", ".jpg"],
  ["image/gif", ".gif"],
  ["application/pdf", ".pdf"],
  ["text/plain", ".txt"],
]);

const storage = multer.diskStorage({
  destination: uploadDir,
  filename(req, file, cb) {
    const ext = ALLOWED_TYPES.get(file.mimetype) || "";
    const unique = `${Date.now()}-${crypto.randomBytes(6).toString("hex")}`;
    cb(null, `${unique}${ext}`);
  },
});

function fileFilter(req, file, cb) {
  if (!ALLOWED_TYPES.has(file.mimetype)) {
    return cb(
      new AppError(
        `File type not allowed: ${file.mimetype}. Allowed: ${[...ALLOWED_TYPES.keys()].join(", ")}`,
        415
      )
    );
  }
  return cb(null, true);
}

const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: config.uploadMaxBytes, files: 1 },
});

module.exports = { upload, uploadDir, ALLOWED_TYPES };
