const express = require("express");
const router = express.Router();
const {
  register,
  login,
  logout,
  getCurrentUser
} = require("../controllers/authController");
const authenticate = require("../middlewares/authMiddleware");

// Public routes
router.post("/register", register);
router.post("/login", login);

// Protected routes
router.post("/logout", authenticate, logout);
router.get("/current", authenticate, getCurrentUser);

module.exports = router;