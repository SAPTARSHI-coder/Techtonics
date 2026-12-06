// ─────────────────────────────────────────────────────────────────────────────
// Problem.js — MongoDB Schema for a coding problem
//
// Each document in this collection represents one coding problem on the platform.
// It stores everything: the description, test cases, hints, editorial, etc.
// ─────────────────────────────────────────────────────────────────────────────

const mongoose = require("mongoose");

// ── Sub-schema: A single test case ───────────────────────────────────────
// We define this separately for clarity (nested schemas are common in Mongoose)
const TestCaseSchema = new mongoose.Schema({
  input: { type: String, required: true },
  expectedOutput: { type: String, required: true },
  isPublic: { type: Boolean, default: false }, // public cases shown to user
  explanation: { type: String, default: "" },
});

// ── Sub-schema: Starter code for each language ────────────────────────────
const StarterCodeSchema = new mongoose.Schema({
  c: { type: String, default: "// Write your C solution here\n#include <stdio.h>\n\nint main() {\n    // your code\n    return 0;\n}" },
  cpp: { type: String, default: "// Write your C++ solution here\n#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    // your code\n    return 0;\n}" },
  python: { type: String, default: "# Write your Python solution here\n\ndef solution():\n    pass\n" },
  java: { type: String, default: "// Write your Java solution here\npublic class Solution {\n    public static void main(String[] args) {\n        // your code\n    }\n}" },
  javascript: { type: String, default: "// Write your JavaScript solution here\n\nfunction solution() {\n    // your code\n}\n" },
});

const ProblemSchema = new mongoose.Schema(
  {
    // ── Identity ──────────────────────────────────────────────────────────
    title: {
      type: String,
      required: [true, "Problem title is required"],
      trim: true,
      maxlength: [200, "Title cannot exceed 200 characters"],
    },

    // slug = URL-friendly version of the title e.g. "two-sum"
    // Used in URLs like /problems/two-sum
    slug: {
      type: String,
      unique: true,
      lowercase: true,
      trim: true,
    },

    // ── Content ───────────────────────────────────────────────────────────
    // Markdown-formatted description
    description: {
      type: String,
      required: [true, "Problem description is required"],
    },

    // Constraints shown below the problem (e.g., "1 ≤ n ≤ 1000")
    constraints: {
      type: String,
      default: "",
    },

    // ── Classification ────────────────────────────────────────────────────
    difficulty: {
      type: String,
      enum: ["beginner", "easy", "medium", "hard"],
      required: true,
    },

    // Topics this problem covers e.g. ["arrays", "loops", "sorting"]
    topics: [{ type: String }],

    // ── Examples ─────────────────────────────────────────────────────────
    // These are shown in the problem statement (always visible)
    examples: [
      {
        input: String,
        output: String,
        explanation: String,
      },
    ],

    // ── Test Cases ────────────────────────────────────────────────────────
    // Used to judge submitted code (hidden from users)
    testCases: [TestCaseSchema],

    // ── Beginner Support ─────────────────────────────────────────────────
    // Progressive hints: hint[0] is the softest, hint[-1] is the most direct
    hints: [{ type: String }],

    // Detailed editorial explaining the full solution approach
    editorial: {
      type: String,
      default: "",
    },

    // Step-by-step walkthrough for Fear-Free / Beginner Mode
    walkthrough: [
      {
        step: Number,
        title: String,
        content: String,
        codeSnippet: String,
      },
    ],

    // ── Starter Code ─────────────────────────────────────────────────────
    starterCode: { type: StarterCodeSchema, default: () => ({}) },

    // ── Meta ──────────────────────────────────────────────────────────────
    isPublished: { type: Boolean, default: false },
    isPremium: { type: Boolean, default: false },

    // Who created this problem (instructor or admin)
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    // ── Stats (updated when submissions come in) ──────────────────────────
    stats: {
      totalSubmissions: { type: Number, default: 0 },
      acceptedSubmissions: { type: Number, default: 0 },
      // Acceptance rate = (acceptedSubmissions / totalSubmissions) * 100
    },

    // XP reward for solving this problem
    xpReward: { type: Number, default: 50 },
  },
  {
    timestamps: true,
  }
);

// ── Auto-generate slug from title before saving ───────────────────────────
ProblemSchema.pre("save", function (next) {
  if (this.isModified("title") && !this.slug) {
    // "Two Sum" → "two-sum"
    this.slug = this.title
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, "")  // remove special chars
      .replace(/\s+/g, "-")           // spaces → hyphens
      .trim();
  }
  next();
});

// ── Virtual: acceptance rate ──────────────────────────────────────────────
// A "virtual" is computed on-the-fly, not stored in the DB
ProblemSchema.virtual("acceptanceRate").get(function () {
  if (this.stats.totalSubmissions === 0) return 0;
  return (
    (this.stats.acceptedSubmissions / this.stats.totalSubmissions) * 100
  ).toFixed(1);
});

module.exports = mongoose.model("Problem", ProblemSchema);
