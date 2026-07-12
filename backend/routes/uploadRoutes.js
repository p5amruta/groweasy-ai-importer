const express = require("express");
const multer = require("multer");
const path = require("path");
const fs = require("fs");

const { uploadCSV } = require("../controllers/uploadController");

const router = express.Router();

// Absolute uploads folder
const uploadPath = path.join(__dirname, "../uploads");

// Create uploads folder if it doesn't exist
if (!fs.existsSync(uploadPath)) {
  fs.mkdirSync(uploadPath, { recursive: true });
}

// Multer storage
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadPath);
  },

  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

// Multer middleware
const upload = multer({
  storage,
  fileFilter: (req, file, cb) => {
    if (path.extname(file.originalname).toLowerCase() !== ".csv") {
      return cb(new Error("Only CSV files are allowed."));
    }

    cb(null, true);
  },
});

// Test route
router.get("/test", (req, res) => {
  res.json({
    message: "Upload route working",
  });
});

// Upload route
router.post("/upload", upload.single("file"), uploadCSV);

module.exports = router;