// users.js (routes) — User profile & analytics
const express = require("express");
const router = express.Router();
const { protect, requireRole } = require("../middleware/auth");
const User = require("../models/User");
const Submission = require("../models/Submission");

// GET /api/users/:id/stats — Public profile + analytics data
router.get("/:id/stats", async (req, res) => {
  try {
    const user = await User.findById(req.params.id)
      .select("-password -resetPasswordToken -resetPasswordExpiry")
      .populate("solvedProblems", "title slug difficulty topics");

    if (!user) return res.status(404).json({ error: "User not found" });

    // Get submission stats
    const totalSubmissions = await Submission.countDocuments({ user: req.params.id });
    const acceptedSubmissions = await Submission.countDocuments({
      user: req.params.id,
      verdict: "Accepted",
    });

    // Get last 365 days of submissions for heatmap
    const oneYearAgo = new Date();
    oneYearAgo.setFullYear(oneYearAgo.getFullYear() - 1);

    const heatmapData = await Submission.aggregate([
      {
        $match: {
          user: user._id,
          type: "submit",
          createdAt: { $gte: oneYearAgo },
        },
      },
      {
        $group: {
          _id: {
            // Group by date (YYYY-MM-DD)
            $dateToString: { format: "%Y-%m-%d", date: "$createdAt" },
          },
          count: { $sum: 1 },
        },
      },
      { $sort: { _id: 1 } },
    ]);

    // Difficulty breakdown
    const solvedByDifficulty = {
      beginner: user.solvedProblems.filter((p) => p.difficulty === "beginner").length,
      easy: user.solvedProblems.filter((p) => p.difficulty === "easy").length,
      medium: user.solvedProblems.filter((p) => p.difficulty === "medium").length,
      hard: user.solvedProblems.filter((p) => p.difficulty === "hard").length,
    };

    res.json({
      user: {
        id: user._id,
        name: user.name,
        avatar: user.avatar,
        bio: user.bio,
        institution: user.institution,
        xp: user.xp,
        level: user.level,
        streak: user.streak,
        badges: user.badges,
        skills: Object.fromEntries(user.skills),
        joinedAt: user.createdAt,
      },
      analytics: {
        totalSubmissions,
        acceptedSubmissions,
        accuracy:
          totalSubmissions > 0
            ? ((acceptedSubmissions / totalSubmissions) * 100).toFixed(1)
            : 0,
        solvedCount: user.solvedProblems.length,
        solvedByDifficulty,
        heatmapData, // [{ _id: "2024-01-15", count: 3 }, ...]
      },
    });
  } catch (err) {
    console.error("User stats error:", err);
    res.status(500).json({ error: "Could not fetch user stats" });
  }
});

module.exports = router;
