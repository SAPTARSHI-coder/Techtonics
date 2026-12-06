// ─────────────────────────────────────────────────────────────────────────────
// auth.js (routes) — Maps URLs to auth controller functions
//
// Express Router groups related routes together.
// All these routes are mounted at /api/auth in server.js
// ─────────────────────────────────────────────────────────────────────────────

const express = require("express");
const router = express.Router();
const { register, login, getMe, updateProfile } = require("../controllers/authController");
const { protect } = require("../middleware/auth");

// Public routes (no token needed)
router.post("/register", register);    // POST /api/auth/register
router.post("/login", login);          // POST /api/auth/login

// Protected routes (token required)
router.get("/me", protect, getMe);                        // GET  /api/auth/me
router.put("/update-profile", protect, updateProfile);    // PUT  /api/auth/update-profile

module.exports = router;
