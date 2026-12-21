"use strict";

const express = require("express");
const { login, logout, getMe, setup } = require("../controllers/authController");
const { protect } = require("../middleware/authMiddleware");
const { authRateLimiter, setupRateLimiter } = require("../middleware/rateLimiter");
const validate = require("../middleware/validate");
const { loginSchema, setupAdminSchema } = require("../utils/validators");

const router = express.Router();

// Public auth routes (strictly rate limited)
router.post("/login", authRateLimiter, validate(loginSchema), login);
router.post("/logout", logout);
router.post("/setup", setupRateLimiter, validate(setupAdminSchema), setup);

// Protected routes
router.get("/me", protect, getMe);

module.exports = router;
