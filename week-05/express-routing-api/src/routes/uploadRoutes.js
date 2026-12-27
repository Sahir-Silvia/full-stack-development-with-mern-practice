// Lessons 118-119: File Uploads — POST one file as multipart form
// field "attachment"; GET lists uploaded-file metadata.
const express = require("express");
const { upload } = require("../middleware/upload");
const { uploadFile, listUploads } = require("../controllers/uploadController");

const router = express.Router();

router.route("/").get(listUploads).post(upload.single("attachment"), uploadFile);

module.exports = router;
