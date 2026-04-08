const express = require("express");
const upload = require("../middlewares/upload.middleware");
const authMiddleware = require("../middlewares/auth.middleware");
const { uploadFile } = require("../controllers/upload.controller");

const router = express.Router();

router.post("/upload", authMiddleware, upload.single("image"), uploadFile);

module.exports = router;