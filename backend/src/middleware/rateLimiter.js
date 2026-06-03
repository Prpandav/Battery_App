const rateLimit = require('express-rate-limit');

/**
 * Rate limiter for public inquiries to prevent DDoS / database spam.
 * Limits submissions to 5 requests per 15 minutes per IP address.
 */
const inquiryRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 5, // Limit each IP to 5 submissions per windowMs
  message: {
    success: false,
    message: 'Too many requests from this IP. Please try again after 15 minutes.',
  },
  standardHeaders: true, // Return rate limit info in the `RateLimit-*` headers
  legacyHeaders: false, // Disable the `X-RateLimit-*` headers
});

module.exports = { inquiryRateLimiter };
