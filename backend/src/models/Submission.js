// ─────────────────────────────────────────────────────────────────────────────
// Submission.js — MongoDB Schema for a code submission
//
// Every time a user clicks "Run" or "Submit", a document is created here.
// This lets us track history, calculate accuracy, and show the heatmap.
// ─────────────────────────────────────────────────────────────────────────────

const mongoose = require("mongoose");

const SubmissionSchema = new mongoose.Schema(
  {
    // Who submitted this code
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    // Which problem was submitted
    problem: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Problem",
      required: true,
    },

    // ── Code & Language ───────────────────────────────────────────────────
    language: {
      type: String,
      enum: ["c", "cpp", "python", "java", "javascript"],
      required: true,
    },

    code: {
      type: String,
      required: true,
    },

    // ── Result ────────────────────────────────────────────────────────────
    // The "verdict" is the final result of judging the code
    verdict: {
      type: String,
      enum: [
        "Accepted",           // All test cases passed ✅
        "Wrong Answer",       // Output doesn't match expected
        "Time Limit Exceeded",// Code took too long
        "Compilation Error",  // Code doesn't compile
        "Runtime Error",      // Code crashed during execution
        "Pending",            // Currently being judged
      ],
      default: "Pending",
    },

    // Performance metrics from the judge
    runtime: { type: Number, default: 0 },   // in milliseconds
    memory: { type: Number, default: 0 },    // in kilobytes

    // Test case results
    testsPassed: { type: Number, default: 0 },
    totalTests: { type: Number, default: 0 },

    // Console output when user clicks "Run" (not "Submit")
    output: { type: String, default: "" },

    // Error message if compilation or runtime error
    errorMessage: { type: String, default: "" },

    // Was this a "Run" (testing) or "Submit" (official)?
    type: {
      type: String,
      enum: ["run", "submit"],
      default: "submit",
    },

    // If this was part of a contest
    contest: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Contest",
      default: null,
    },
  },
  {
    timestamps: true, // createdAt = submission time
  }
);

// ── Index for fast queries ────────────────────────────────────────────────
// We'll frequently query: "all submissions by this user for this problem"
SubmissionSchema.index({ user: 1, problem: 1 });
// And: "all submissions by this user" (for heatmap/history)
SubmissionSchema.index({ user: 1, createdAt: -1 });

module.exports = mongoose.model("Submission", SubmissionSchema);
