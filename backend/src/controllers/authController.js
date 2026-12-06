// ─────────────────────────────────────────────────────────────────────────────
// authController.js — Register, Login, Get Profile
//
// Controllers hold the actual business logic for each route.
// The router just maps URLs to controllers — the controller does the work.
// ─────────────────────────────────────────────────────────────────────────────

const User = require("../models/User");
const { generateToken } = require("../middleware/auth");

// ── POST /api/auth/register ───────────────────────────────────────────────
// Creates a new user account
const register = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    // Validate required fields
    if (!name || !email || !password) {
      return res.status(400).json({
        error: "Missing fields",
        message: "Name, email, and password are required.",
      });
    }

    // Check if this email is already registered
    const existingUser = await User.findOne({ email: email.toLowerCase() });
    if (existingUser) {
      return res.status(400).json({
        error: "Email already registered",
        message: "An account with this email already exists. Try logging in.",
      });
    }

    // Create new user — password gets hashed in the User model's pre-save hook
    const user = await User.create({
      name,
      email,
      password,
      // Only allow "student" self-registration. Instructors are promoted by admin.
      role: role === "instructor" ? "student" : role || "student",
    });

    // Generate JWT token for immediate login after registration
    const token = generateToken(user);

    res.status(201).json({
      message: "Account created successfully! Welcome to TECHTONICS 🎉",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        xp: user.xp,
        level: user.level,
        streak: user.streak,
        settings: user.settings,
      },
    });
  } catch (error) {
    // Handle Mongoose validation errors
    if (error.name === "ValidationError") {
      const messages = Object.values(error.errors).map((e) => e.message);
      return res.status(400).json({ error: "Validation failed", messages });
    }
    console.error("Register error:", error);
    res.status(500).json({ error: "Server error during registration" });
  }
};

// ── POST /api/auth/login ──────────────────────────────────────────────────
// Authenticates an existing user and returns a token
const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        error: "Missing credentials",
        message: "Email and password are required.",
      });
    }

    // Find user — include password field (it's hidden by default via select:false)
    const user = await User.findOne({ email: email.toLowerCase() }).select("+password");

    if (!user) {
      // Security: use the same generic message whether email or password is wrong
      return res.status(401).json({
        error: "Invalid credentials",
        message: "Incorrect email or password.",
      });
    }

    // Compare entered password against the stored hashed password
    const isPasswordCorrect = await user.comparePassword(password);

    if (!isPasswordCorrect) {
      return res.status(401).json({
        error: "Invalid credentials",
        message: "Incorrect email or password.",
      });
    }

    // Update last active date and update streak
    const today = new Date();
    today.setHours(0, 0, 0, 0); // midnight today
    const lastActive = user.streak.lastActiveDate
      ? new Date(user.streak.lastActiveDate)
      : null;

    if (lastActive) {
      const yesterday = new Date(today);
      yesterday.setDate(yesterday.getDate() - 1);

      if (lastActive.toDateString() === yesterday.toDateString()) {
        // Logged in yesterday → continue streak
        user.streak.current += 1;
        if (user.streak.current > user.streak.longest) {
          user.streak.longest = user.streak.current;
        }
      } else if (lastActive.toDateString() !== today.toDateString()) {
        // Missed a day → reset streak
        user.streak.current = 1;
      }
    } else {
      // First login ever
      user.streak.current = 1;
    }

    user.streak.lastActiveDate = today;
    await user.save();

    const token = generateToken(user);

    res.json({
      message: "Login successful! Welcome back 👋",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        xp: user.xp,
        level: user.level,
        streak: user.streak,
        badges: user.badges,
        settings: user.settings,
        solvedCount: user.solvedProblems.length,
      },
    });
  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({ error: "Server error during login" });
  }
};

// ── GET /api/auth/me ──────────────────────────────────────────────────────
// Returns the currently logged-in user's profile (requires auth token)
const getMe = async (req, res) => {
  try {
    // req.user is set by the protect middleware
    const user = await User.findById(req.user._id)
      .select("-password")
      .populate("solvedProblems", "title slug difficulty");

    res.json({ user });
  } catch (error) {
    console.error("GetMe error:", error);
    res.status(500).json({ error: "Could not fetch user profile" });
  }
};

// ── PUT /api/auth/update-profile ──────────────────────────────────────────
// Updates name, bio, institution, settings
const updateProfile = async (req, res) => {
  try {
    const allowedUpdates = ["name", "bio", "institution", "settings", "avatar"];
    const updates = {};

    // Only allow specific fields to be updated
    allowedUpdates.forEach((field) => {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    });

    const user = await User.findByIdAndUpdate(
      req.user._id,
      { $set: updates },
      { new: true, runValidators: true } // return updated doc, run schema validators
    ).select("-password");

    res.json({ message: "Profile updated successfully", user });
  } catch (error) {
    console.error("Update profile error:", error);
    res.status(500).json({ error: "Could not update profile" });
  }
};

module.exports = { register, login, getMe, updateProfile };
