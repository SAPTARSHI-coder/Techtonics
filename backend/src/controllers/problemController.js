// ─────────────────────────────────────────────────────────────────────────────
// problemController.js — CRUD for coding problems
// ─────────────────────────────────────────────────────────────────────────────

const Problem = require("../models/Problem");

// ── GET /api/problems ─────────────────────────────────────────────────────
// Returns paginated list of published problems
// Supports query params: ?difficulty=easy&topic=arrays&search=sum&page=1&limit=20
const getProblems = async (req, res) => {
  try {
    const {
      difficulty,
      topic,
      search,
      page = 1,
      limit = 20,
      sortBy = "createdAt",
    } = req.query;

    // Build a MongoDB query object dynamically
    const query = { isPublished: true };

    if (difficulty) query.difficulty = difficulty;
    if (topic) query.topics = { $in: [topic] }; // problem has this topic

    if (search) {
      // $regex = pattern matching (like SQL LIKE '%search%')
      // $options: "i" = case-insensitive
      query.title = { $regex: search, $options: "i" };
    }

    // Count total matching docs (for pagination UI)
    const total = await Problem.countDocuments(query);

    // Fetch problems with pagination
    // .skip() = how many to skip (for page 2: skip 20)
    // .limit() = how many to return
    const problems = await Problem.find(query)
      .select("title slug difficulty topics stats xpReward createdAt") // only needed fields
      .sort({ [sortBy]: -1 })
      .skip((page - 1) * limit)
      .limit(parseInt(limit))
      .populate("createdBy", "name");

    res.json({
      problems,
      pagination: {
        total,
        page: parseInt(page),
        pages: Math.ceil(total / limit),
        limit: parseInt(limit),
      },
    });
  } catch (error) {
    console.error("Get problems error:", error);
    res.status(500).json({ error: "Could not fetch problems" });
  }
};

// ── GET /api/problems/:slug ───────────────────────────────────────────────
// Returns a single problem by its slug (e.g. "two-sum")
const getProblem = async (req, res) => {
  try {
    const problem = await Problem.findOne({
      slug: req.params.slug,
      isPublished: true,
    }).populate("createdBy", "name");

    if (!problem) {
      return res.status(404).json({ error: "Problem not found" });
    }

    // Hide hidden test cases — only show public ones to users
    const sanitizedProblem = problem.toObject();
    sanitizedProblem.testCases = problem.testCases.filter((tc) => tc.isPublic);

    res.json({ problem: sanitizedProblem });
  } catch (error) {
    console.error("Get problem error:", error);
    res.status(500).json({ error: "Could not fetch problem" });
  }
};

// ── POST /api/problems — Create problem (instructor/admin only) ───────────
const createProblem = async (req, res) => {
  try {
    const problem = await Problem.create({
      ...req.body,
      createdBy: req.user._id,
    });

    res.status(201).json({
      message: "Problem created successfully",
      problem,
    });
  } catch (error) {
    if (error.name === "ValidationError") {
      const messages = Object.values(error.errors).map((e) => e.message);
      return res.status(400).json({ error: "Validation failed", messages });
    }
    console.error("Create problem error:", error);
    res.status(500).json({ error: "Could not create problem" });
  }
};

// ── PUT /api/problems/:id — Update problem ───────────────────────────────
const updateProblem = async (req, res) => {
  try {
    const problem = await Problem.findByIdAndUpdate(
      req.params.id,
      { $set: req.body },
      { new: true, runValidators: true }
    );

    if (!problem) {
      return res.status(404).json({ error: "Problem not found" });
    }

    res.json({ message: "Problem updated", problem });
  } catch (error) {
    console.error("Update problem error:", error);
    res.status(500).json({ error: "Could not update problem" });
  }
};

// ── DELETE /api/problems/:id ──────────────────────────────────────────────
const deleteProblem = async (req, res) => {
  try {
    const problem = await Problem.findByIdAndDelete(req.params.id);

    if (!problem) {
      return res.status(404).json({ error: "Problem not found" });
    }

    res.json({ message: "Problem deleted successfully" });
  } catch (error) {
    console.error("Delete problem error:", error);
    res.status(500).json({ error: "Could not delete problem" });
  }
};

module.exports = {
  getProblems,
  getProblem,
  createProblem,
  updateProblem,
  deleteProblem,
};
