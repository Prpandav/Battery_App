"use strict";

const { rateLimit } = require("express-rate-limit");

const createLimiter = ({ windowMs, limit, message, skipSuccessfulRequests = false }) =>
  rateLimit({
    windowMs,
    limit,
    standardHeaders: "draft-8",
    legacyHeaders: false,
    skipSuccessfulRequests,
    message: { success: false, message },
  });

/** Global limiter across all /api/* routes (200 req / 15 min per IP) */
const globalLimiter = createLimiter({
  windowMs: 15 * 60 * 1000,
  limit: 200,
  message: "Too many requests. Please try again later.",
});

/** Public inquiry submission limiter (5 submissions / 15 min per IP) */
const inquiryRateLimiter = createLimiter({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  message: "Too many submissions from this IP. Please try again after 15 minutes.",
});

/** Strict login brute-force limiter (10 failed attempts / 15 min per IP) */
const authRateLimiter = createLimiter({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  skipSuccessfulRequests: true,
  message: "Too many login attempts. Please try again after 15 minutes.",
});

/** Strict one-time setup limiter (5 requests / hour per IP) */
const setupRateLimiter = createLimiter({
  windowMs: 60 * 60 * 1000,
  limit: 5,
  message: "Too many setup attempts. Please try again later.",
});

/** Image upload limiter (20 uploads / 15 min per IP) */
const uploadRateLimiter = createLimiter({
  windowMs: 15 * 60 * 1000,
  limit: 20,
  message: "Too many upload requests. Please wait a few minutes.",
});

module.exports = {
  globalLimiter,
  inquiryRateLimiter,
  authRateLimiter,
  setupRateLimiter,
  uploadRateLimiter,
};
