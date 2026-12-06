// contests.js (routes) — placeholder structure for you to build out
const express = require("express");
const router = express.Router();
const { protect, requireRole } = require("../middleware/auth");
const Contest = require("../models/Contest");

// GET /api/contests — List all published contests
router.get("/", async (req, res) => {
  try {
    const contests = await Contest.find({ isPublished: true })
      .sort({ startTime: -1 })
      .select("title description startTime endTime type participants")
      .populate("createdBy", "name");
    res.json({ contests });
  } catch (err) {
    res.status(500).json({ error: "Could not fetch contests" });
  }
});

// GET /api/contests/:id — Get single contest with leaderboard
router.get("/:id", async (req, res) => {
  try {
    const contest = await Contest.findById(req.params.id)
      .populate("problems.problem", "title slug difficulty")
      .populate("participants.user", "name avatar xp");
    if (!contest) return res.status(404).json({ error: "Contest not found" });
    res.json({ contest });
  } catch (err) {
    res.status(500).json({ error: "Could not fetch contest" });
  }
});

// POST /api/contests — Create contest (instructor/admin)
router.post("/", protect, requireRole("instructor", "admin"), async (req, res) => {
  try {
    const contest = await Contest.create({ ...req.body, createdBy: req.user._id });
    res.status(201).json({ message: "Contest created", contest });
  } catch (err) {
    res.status(500).json({ error: "Could not create contest" });
  }
});

// POST /api/contests/:id/register — Register for a contest
router.post("/:id/register", protect, async (req, res) => {
  try {
    const contest = await Contest.findById(req.params.id);
    if (!contest) return res.status(404).json({ error: "Contest not found" });

    const alreadyRegistered = contest.participants.some(
      (p) => p.user.toString() === req.user._id.toString()
    );

    if (alreadyRegistered) {
      return res.status(400).json({ error: "Already registered for this contest" });
    }

    contest.participants.push({ user: req.user._id });
    await contest.save();
    res.json({ message: "Registered for contest successfully!" });
  } catch (err) {
    res.status(500).json({ error: "Could not register for contest" });
  }
});

module.exports = router;
