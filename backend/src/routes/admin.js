// admin.js (routes) — Admin-only management endpoints
const express = require("express");
const router = express.Router();
const { protect, requireRole } = require("../middleware/auth");
const User = require("../models/User");
const Problem = require("../models/Problem");
const Submission = require("../models/Submission");

// ALL admin routes require auth + admin role
router.use(protect, requireRole("admin"));

// GET /api/admin/users — List all users
router.get("/users", async (req, res) => {
  try {
    const { page = 1, limit = 20, role, search } = req.query;
    const query = {};
    if (role) query.role = role;
    if (search) query.name = { $regex: search, $options: "i" };

    const users = await User.find(query)
      .select("-password")
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(parseInt(limit));

    const total = await User.countDocuments(query);

    res.json({ users, total });
  } catch (err) {
    res.status(500).json({ error: "Could not fetch users" });
  }
});

// PUT /api/admin/users/:id/role — Change a user's role
router.put("/users/:id/role", async (req, res) => {
  try {
    const { role } = req.body;
    if (!["student", "instructor", "admin"].includes(role)) {
      return res.status(400).json({ error: "Invalid role" });
    }

    const user = await User.findByIdAndUpdate(
      req.params.id,
      { role },
      { new: true }
    ).select("-password");

    if (!user) return res.status(404).json({ error: "User not found" });

    res.json({ message: `User promoted to ${role}`, user });
  } catch (err) {
    res.status(500).json({ error: "Could not update role" });
  }
});

// GET /api/admin/stats — Platform overview stats
router.get("/stats", async (req, res) => {
  try {
    const [totalUsers, totalProblems, totalSubmissions, totalAccepted] =
      await Promise.all([
        User.countDocuments(),
        Problem.countDocuments({ isPublished: true }),
        Submission.countDocuments({ type: "submit" }),
        Submission.countDocuments({ verdict: "Accepted" }),
      ]);

    res.json({
      totalUsers,
      totalProblems,
      totalSubmissions,
      totalAccepted,
      acceptanceRate:
        totalSubmissions > 0
          ? ((totalAccepted / totalSubmissions) * 100).toFixed(1)
          : 0,
    });
  } catch (err) {
    res.status(500).json({ error: "Could not fetch platform stats" });
  }
});

module.exports = router;
