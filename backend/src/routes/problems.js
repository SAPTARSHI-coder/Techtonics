const express = require("express");
const router = express.Router();
const {
  getProblems,
  getProblem,
  createProblem,
  updateProblem,
  deleteProblem,
} = require("../controllers/problemController");
const { protect, requireRole } = require("../middleware/auth");

// Public routes
router.get("/", getProblems);          // GET  /api/problems
router.get("/:slug", getProblem);      // GET  /api/problems/two-sum

// Protected + role-restricted routes
router.post(
  "/",
  protect,
  requireRole("instructor", "admin"),
  createProblem
); // POST /api/problems

router.put(
  "/:id",
  protect,
  requireRole("instructor", "admin"),
  updateProblem
); // PUT /api/problems/:id

router.delete(
  "/:id",
  protect,
  requireRole("admin"),
  deleteProblem
); // DELETE /api/problems/:id

module.exports = router;
