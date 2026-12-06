// ─────────────────────────────────────────────────────────────────────────────
// submissionController.js — Handle code run and submit
// ─────────────────────────────────────────────────────────────────────────────

const Submission = require("../models/Submission");
const Problem = require("../models/Problem");
const User = require("../models/User");
const { runCode, judgeCode } = require("../services/mockExecutionService");

// ── POST /api/submissions/run ─────────────────────────────────────────────
// "Run Code" — user tests their code with custom input. Not recorded as a submission.
const run = async (req, res) => {
  try {
    const { code, language, customInput = "" } = req.body;

    if (!code || !language) {
      return res.status(400).json({
        error: "code and language are required",
      });
    }

    const result = await runCode(code, language, customInput);

    res.json({
      message: "Code executed",
      ...result,
    });
  } catch (error) {
    console.error("Run code error:", error);
    res.status(500).json({ error: "Execution failed" });
  }
};

// ── POST /api/submissions/submit ──────────────────────────────────────────
// "Submit Code" — officially judged against all test cases, saved to DB
const submit = async (req, res) => {
  try {
    const { code, language, problemId, contestId } = req.body;

    if (!code || !language || !problemId) {
      return res.status(400).json({
        error: "code, language, and problemId are required",
      });
    }

    // Get the problem with all test cases (including hidden ones)
    const problem = await Problem.findById(problemId);
    if (!problem) {
      return res.status(404).json({ error: "Problem not found" });
    }

    // Create a "Pending" submission first
    const submission = await Submission.create({
      user: req.user._id,
      problem: problemId,
      language,
      code,
      type: "submit",
      contest: contestId || null,
      verdict: "Pending",
    });

    // Update problem's total submission count
    await Problem.findByIdAndUpdate(problemId, {
      $inc: { "stats.totalSubmissions": 1 },
    });

    // Run the judge (mock)
    const result = await judgeCode(code, language, problem.testCases, problem);

    // Update the submission with final result
    submission.verdict = result.verdict;
    submission.runtime = result.runtime;
    submission.memory = result.memory;
    submission.testsPassed = result.testsPassed;
    submission.totalTests = result.totalTests;
    submission.errorMessage = result.errorMessage || "";
    await submission.save();

    // If accepted, reward XP and mark problem as solved
    if (result.verdict === "Accepted") {
      // Update problem's accepted count
      await Problem.findByIdAndUpdate(problemId, {
        $inc: { "stats.acceptedSubmissions": 1 },
      });

      // Check if user already solved this problem (avoid double-rewarding)
      const user = await User.findById(req.user._id);
      const alreadySolved = user.solvedProblems.includes(problemId);

      if (!alreadySolved) {
        user.solvedProblems.push(problemId);
        user.xp += problem.xpReward || 50;
        user.updateLevel(); // recalculate level based on new XP
        await user.save();
      }
    }

    res.json({
      message: "Submission evaluated",
      submission: {
        id: submission._id,
        verdict: result.verdict,
        runtime: result.runtime,
        memory: result.memory,
        testsPassed: result.testsPassed,
        totalTests: result.totalTests,
        errorMessage: result.errorMessage,
        details: result.details,
      },
    });
  } catch (error) {
    console.error("Submit error:", error);
    res.status(500).json({ error: "Submission failed" });
  }
};

// ── GET /api/submissions/my ───────────────────────────────────────────────
// Returns the current user's submission history
const getMySubmissions = async (req, res) => {
  try {
    const { page = 1, limit = 20, problemId } = req.query;

    const query = { user: req.user._id };
    if (problemId) query.problem = problemId;

    const submissions = await Submission.find(query)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(parseInt(limit))
      .populate("problem", "title slug difficulty");

    const total = await Submission.countDocuments(query);

    res.json({
      submissions,
      pagination: { total, page: parseInt(page), pages: Math.ceil(total / limit) },
    });
  } catch (error) {
    console.error("Get submissions error:", error);
    res.status(500).json({ error: "Could not fetch submissions" });
  }
};

module.exports = { run, submit, getMySubmissions };
