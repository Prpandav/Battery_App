/**
 * Shared validation utilities for controllers.
 * Import from here instead of duplicating across files.
 */

/** Basic email format validator — rejects obvious junk, not RFC-exhaustive */
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

module.exports = { emailRegex };
