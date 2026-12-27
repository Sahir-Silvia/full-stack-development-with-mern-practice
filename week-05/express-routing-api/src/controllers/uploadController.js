// Lessons 118-119: File Uploads — after multer saves the file,
// req.file holds its metadata. We return safe metadata only
// (no absolute server path) and keep an in-memory index for listing.
const { AppError } = require("../utils/AppError");
const { asyncHandler } = require("../utils/asyncHandler");

const uploads = [];

const uploadFile = asyncHandler(async (req, res) => {
  if (!req.file) {
    throw new AppError('No file uploaded. Send one file in the "attachment" field.', 400);
  }
  const record = {
    id: uploads.length + 1,
    originalName: req.file.originalname,
    storedName: req.file.filename,
    mimeType: req.file.mimetype,
    sizeBytes: req.file.size,
    uploadedAt: new Date().toISOString(),
  };
  uploads.push(record);
  res.status(201).json({ success: true, data: record });
});

function listUploads(req, res) {
  res.status(200).json({ success: true, count: uploads.length, data: uploads });
}

module.exports = { uploadFile, listUploads, uploads };
