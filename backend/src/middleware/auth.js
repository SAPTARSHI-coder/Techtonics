// ─────────────────────────────────────────────────────────────────────────────
// auth.js (middleware) — JWT Authentication & Role-Based Guards
//
// "Middleware" in Express is a function that runs BETWEEN receiving a request
// and sending a response. We use it to check: "is this user logged in?"
// before allowing access to protected routes.
//
// Flow:
//   Request → protect() → route handler → Response
//             ↓ (if not authenticated)
//             401 Unauthorized response
// ─────────────────────────────────────────────────────────────────────────────

const jwt = require("jsonwebtoken");
const User = require("../models/User");

// ── protect ──────────────────────────────────────────────────────────────
// Use this on any route that requires login.
// Example: router.get("/dashboard", protect, getDashboard)
//
// It reads the token from the Authorization header:
//   Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
const protect = async (req, res, next) => {
  let token;

  // Check if the Authorization header exists and starts with "Bearer"
  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer ")
  ) {
    // Extract just the token part (remove "Bearer ")
    token = req.headers.authorization.split(" ")[1];
  }

  // If no token found, reject the request
  if (!token) {
    return res.status(401).json({
      error: "Not authenticated",
      message: "Please log in to access this resource.",
    });
  }

  try {
    // jwt.verify() decodes the token and checks the signature
    // If the token was tampered with or expired, it throws an error
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    // decoded = { id: "64abc...", role: "student", iat: ..., exp: ... }

    // Fetch the user from DB using the ID stored in the token
    // We exclude password from the result with .select("-password")
    const user = await User.findById(decoded.id).select("-password");

    if (!user) {
      return res.status(401).json({
        error: "User not found",
        message: "The account associated with this token no longer exists.",
      });
    }

    // Attach the user to the request object so route handlers can access it
    // Usage in route: req.user.name, req.user.role, req.user.xp
    req.user = user;

    // Call next() to continue to the actual route handler
    next();
  } catch (error) {
    // jwt.verify() throws different errors:
    if (error.name === "TokenExpiredError") {
      return res.status(401).json({
        error: "Token expired",
        message: "Your session has expired. Please log in again.",
      });
    }

    return res.status(401).json({
      error: "Invalid token",
      message: "Authentication failed. Please log in again.",
    });
  }
};

// ── requireRole ───────────────────────────────────────────────────────────
// Factory function: returns a middleware that checks the user's role.
// Usage: router.delete("/problem/:id", protect, requireRole("admin"), deleteProblem)
//
// You can pass multiple roles: requireRole("admin", "instructor")
const requireRole = (...roles) => {
  return (req, res, next) => {
    // req.user is set by the protect middleware above
    if (!req.user) {
      return res.status(401).json({ error: "Not authenticated" });
    }

    // Check if the user's role is in the allowed roles array
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
        error: "Access denied",
        message: `This action requires one of these roles: ${roles.join(", ")}. Your role: ${req.user.role}`,
      });
    }

    next();
  };
};

// ── generateToken ─────────────────────────────────────────────────────────
// Creates a JWT token for a user. Called after successful login/register.
// The token expires after 30 days — user must log in again after that.
const generateToken = (user) => {
  return jwt.sign(
    {
      id: user._id,      // User's MongoDB ID
      role: user.role,   // "student", "instructor", or "admin"
    },
    process.env.JWT_SECRET,
    { expiresIn: "30d" }
  );
};

module.exports = { protect, requireRole, generateToken };
