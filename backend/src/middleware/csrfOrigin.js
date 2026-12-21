"use strict";

const { getEnv } = require("../config/env");

const MUTATING_METHODS = new Set(["POST", "PUT", "PATCH", "DELETE"]);

const extractRequestOrigin = (req) => {
  const originHeader = req.headers.origin;
  if (originHeader && typeof originHeader === "string") {
    return originHeader.replace(/\/+$/, "");
  }

  const refererHeader = req.headers.referer;
  if (refererHeader && typeof refererHeader === "string") {
    try {
      return new URL(refererHeader).origin;
    } catch {
      return null;
    }
  }

  return null;
};

/**
 * Defense-in-depth CSRF protection for cookie-authenticated mutations.
 * Browsers always attach Origin (or Referer) on cross-site POST/PUT/PATCH/DELETE.
 */
const verifyCookieCsrfOrigin = (req, res, next) => {
  if (!MUTATING_METHODS.has(req.method)) return next();
  if (!req.cookies || !req.cookies.adminToken) return next();

  const { ALLOWED_ORIGINS } = getEnv();
  const requestOrigin = extractRequestOrigin(req);

  if (!requestOrigin || !ALLOWED_ORIGINS.includes(requestOrigin)) {
    return res.status(403).json({
      success: false,
      message: "Forbidden: Cross-site request origin rejected",
    });
  }

  return next();
};

module.exports = verifyCookieCsrfOrigin;
