const express = require("express");
const router = express.Router();
const { run, submit, getMySubmissions } = require("../controllers/submissionController");
const { protect } = require("../middleware/auth");

// All submission routes require authentication
router.post("/run", protect, run);           // POST /api/submissions/run
router.post("/submit", protect, submit);     // POST /api/submissions/submit
router.get("/my", protect, getMySubmissions); // GET  /api/submissions/my

module.exports = router;
