// ─────────────────────────────────────────────────────────────────────────────
// Contest.js — MongoDB Schema for a timed coding contest
// ─────────────────────────────────────────────────────────────────────────────

const mongoose = require("mongoose");

const ContestSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Contest title is required"],
      trim: true,
    },

    description: { type: String, default: "" },

    // ── Timing ────────────────────────────────────────────────────────────
    startTime: { type: Date, required: true },
    endTime: { type: Date, required: true },

    // ── Problems ─────────────────────────────────────────────────────────
    // Each problem in the contest has a point value
    problems: [
      {
        problem: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "Problem",
        },
        points: { type: Number, default: 100 },
        order: { type: Number, default: 0 }, // display order
      },
    ],

    // ── Participants & Leaderboard ────────────────────────────────────────
    participants: [
      {
        user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
        joinedAt: { type: Date, default: Date.now },
        // Score accumulated during the contest
        score: { type: Number, default: 0 },
        // Penalty time in minutes (for ICPC-style scoring)
        penalty: { type: Number, default: 0 },
        // Which problems they solved
        solvedProblems: [
          {
            problem: { type: mongoose.Schema.Types.ObjectId, ref: "Problem" },
            solvedAt: Date,
            attempts: { type: Number, default: 1 },
          },
        ],
      },
    ],

    // ── Meta ─────────────────────────────────────────────────────────────
    isPublished: { type: Boolean, default: false },
    isRegistrationOpen: { type: Boolean, default: true },

    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    // Contest type: "beginner" contests have easier problems
    type: {
      type: String,
      enum: ["beginner", "regular", "advanced"],
      default: "regular",
    },

    // Rules displayed on the contest page
    rules: { type: String, default: "" },
  },
  {
    timestamps: true,
  }
);

// ── Virtual: Is the contest currently active? ─────────────────────────────
ContestSchema.virtual("isLive").get(function () {
  const now = new Date();
  return this.startTime <= now && now <= this.endTime;
});

// ── Virtual: Is the contest over? ────────────────────────────────────────
ContestSchema.virtual("isOver").get(function () {
  return new Date() > this.endTime;
});

module.exports = mongoose.model("Contest", ContestSchema);
