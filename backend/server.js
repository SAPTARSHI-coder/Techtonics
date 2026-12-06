// ─────────────────────────────────────────────────────────────────────────────
// server.js — Main entry point for the TECHTONICS backend
//
// This is the first file Node.js runs. It:
//  1. Loads environment variables from .env
//  2. Creates the Express app
//  3. Connects to MongoDB
//  4. Registers all routes (auth, problems, etc.)
//  5. Starts listening on a port
// ─────────────────────────────────────────────────────────────────────────────

// Load .env variables FIRST — before any other imports that might need them
require("dotenv").config();

const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");
const rateLimit = require("express-rate-limit");
const connectDB = require("./src/config/db");

// ── Import Route Files ─────────────────────────────────────────────────────
const authRoutes = require("./src/routes/auth");
const problemRoutes = require("./src/routes/problems");
const submissionRoutes = require("./src/routes/submissions");
const contestRoutes = require("./src/routes/contests");
const userRoutes = require("./src/routes/users");
const adminRoutes = require("./src/routes/admin");

// ── Connect to Database ────────────────────────────────────────────────────
connectDB();

// ── Create Express App ─────────────────────────────────────────────────────
const app = express();

// ── Security Middleware ─────────────────────────────────────────────────────
// helmet() sets secure HTTP headers automatically
app.use(helmet());

// cors() allows our frontend (on a different port) to talk to this API
// In production, replace the origin with your actual deployed frontend URL
app.use(
  cors({
    origin: process.env.FRONTEND_URL || "http://localhost:3000",
    credentials: true,
  })
);

// ── Rate Limiting ───────────────────────────────────────────────────────────
// Prevents abuse: max 100 requests per 15 minutes per IP
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100,
  message: { error: "Too many requests. Please wait 15 minutes and try again." },
});
app.use("/api/", limiter);

// ── Body Parsing ─────────────────────────────────────────────────────────────
// Allows reading JSON from request body (e.g., req.body.email)
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true }));

// ── Logging ───────────────────────────────────────────────────────────────
// morgan logs every request: method, url, status, response time
// "dev" format: GET /api/auth/login 200 5ms
if (process.env.NODE_ENV !== "test") {
  app.use(morgan("dev"));
}

// ── Health Check Route ─────────────────────────────────────────────────────
// Visit http://localhost:5000/api/health to verify the server is running
app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    message: "TECHTONICS API is running 🚀",
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV || "development",
  });
});

// ── API Routes ─────────────────────────────────────────────────────────────
// All routes are prefixed with /api/
app.use("/api/auth", authRoutes);           // POST /api/auth/register, /api/auth/login
app.use("/api/problems", problemRoutes);    // GET /api/problems, POST /api/problems
app.use("/api/submissions", submissionRoutes); // POST /api/submissions/run, /submit
app.use("/api/contests", contestRoutes);    // GET/POST /api/contests
app.use("/api/users", userRoutes);          // GET /api/users/:id/stats
app.use("/api/admin", adminRoutes);         // Admin-only routes

// ── 404 Handler ───────────────────────────────────────────────────────────
// Catches any request to a route that doesn't exist
app.use((req, res) => {
  res.status(404).json({
    error: "Route not found",
    message: `The path ${req.originalUrl} does not exist on this server.`,
  });
});

// ── Global Error Handler ──────────────────────────────────────────────────
// Catches errors thrown by any route or middleware
// Must have exactly 4 parameters: (err, req, res, next)
app.use((err, req, res, next) => {
  console.error("💥 Server Error:", err.stack);

  const statusCode = err.statusCode || 500;
  res.status(statusCode).json({
    error: err.message || "Internal Server Error",
    // Only show stack trace in development mode
    ...(process.env.NODE_ENV === "development" && { stack: err.stack }),
  });
});

// ── Start Server ──────────────────────────────────────────────────────────
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`
  ████████╗███████╗ ██████╗██╗  ██╗████████╗ ██████╗ ███╗   ██╗██╗ ██████╗███████╗
  ╚══██╔══╝██╔════╝██╔════╝██║  ██║╚══██╔══╝██╔═══██╗████╗  ██║██║██╔════╝██╔════╝
     ██║   █████╗  ██║     ███████║   ██║   ██║   ██║██╔██╗ ██║██║██║     ███████╗
     ██║   ██╔══╝  ██║     ██╔══██║   ██║   ██║   ██║██║╚██╗██║██║██║     ╚════██║
     ██║   ███████╗╚██████╗██║  ██║   ██║   ╚██████╔╝██║ ╚████║██║╚██████╗███████║
     ╚═╝   ╚══════╝ ╚═════╝╚═╝  ╚═╝   ╚═╝    ╚═════╝ ╚═╝  ╚═══╝╚═╝ ╚═════╝╚══════╝

  🚀 Server running on http://localhost:${PORT}
  📚 Environment: ${process.env.NODE_ENV || "development"}
  `);
});

module.exports = app;
