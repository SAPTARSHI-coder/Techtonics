// ─────────────────────────────────────────────────────────────────────────────
// User.js — MongoDB Schema for a user account
//
// A "schema" defines the shape of data stored in the database.
// Think of it like a form with specific fields, each with rules.
//
// Mongoose converts this schema into a MongoDB "collection" (like a table in SQL).
// ─────────────────────────────────────────────────────────────────────────────

const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const UserSchema = new mongoose.Schema(
  {
    // ── Basic Info ─────────────────────────────────────────────────────────
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,          // removes extra spaces
      minlength: [2, "Name must be at least 2 characters"],
      maxlength: [50, "Name cannot exceed 50 characters"],
    },

    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,        // no two users can have the same email
      lowercase: true,     // always store as lowercase
      trim: true,
      match: [/^\S+@\S+\.\S+$/, "Please provide a valid email"],
    },

    password: {
      type: String,
      required: [true, "Password is required"],
      minlength: [6, "Password must be at least 6 characters"],
      select: false,       // NEVER return password in queries by default
    },

    // ── Access Control ─────────────────────────────────────────────────────
    role: {
      type: String,
      enum: ["student", "instructor", "admin"],  // only these values allowed
      default: "student",
    },

    // ── Profile ────────────────────────────────────────────────────────────
    avatar: {
      type: String,
      default: "",         // URL to profile picture
    },

    bio: {
      type: String,
      maxlength: [300, "Bio cannot exceed 300 characters"],
      default: "",
    },

    institution: {
      type: String,
      default: "",
    },

    // ── Gamification ───────────────────────────────────────────────────────
    xp: {
      type: Number,
      default: 0,          // experience points — increases as user solves problems
    },

    level: {
      type: Number,
      default: 1,          // calculated from XP: level = Math.floor(xp / 500) + 1
    },

    streak: {
      current: { type: Number, default: 0 },   // days in a row
      longest: { type: Number, default: 0 },   // best streak ever
      lastActiveDate: { type: Date, default: null },
    },

    badges: [
      {
        name: String,
        icon: String,
        earnedAt: { type: Date, default: Date.now },
        description: String,
      },
    ],

    // ── Progress Tracking ─────────────────────────────────────────────────
    solvedProblems: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Problem",    // "ref" links to another collection
      },
    ],

    // Skills are stored as a map: { "arrays": 80, "recursion": 45, ... }
    skills: {
      type: Map,
      of: Number,          // each skill value is a number (0-100)
      default: {},
    },

    // ── Settings ──────────────────────────────────────────────────────────
    settings: {
      beginnerMode: { type: Boolean, default: true },   // Fear-Free Mode
      theme: { type: String, default: "dark" },
      preferredLanguage: {
        type: String,
        enum: ["c", "cpp", "python", "java", "javascript"],
        default: "python",
      },
    },

    // ── Auth ──────────────────────────────────────────────────────────────
    isEmailVerified: { type: Boolean, default: false },
    resetPasswordToken: String,
    resetPasswordExpiry: Date,
  },
  {
    // timestamps: true automatically adds createdAt and updatedAt fields
    timestamps: true,
  }
);

// ── Middleware: Hash password before saving ───────────────────────────────
// This runs automatically before .save() is called on a User document
UserSchema.pre("save", async function (next) {
  // "this" refers to the user document being saved
  // Only re-hash if the password field was changed (or it's a new user)
  if (!this.isModified("password")) return next();

  // bcrypt is a one-way hashing algorithm — you can't reverse it
  // The "10" is the "salt rounds" — higher = slower but safer
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

// ── Instance Method: Compare password ────────────────────────────────────
// Usage: const isMatch = await user.comparePassword("userEnteredPassword")
UserSchema.methods.comparePassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

// ── Instance Method: Calculate Level from XP ─────────────────────────────
UserSchema.methods.updateLevel = function () {
  this.level = Math.floor(this.xp / 500) + 1;
};

module.exports = mongoose.model("User", UserSchema);
