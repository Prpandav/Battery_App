"use strict";

const { verifyToken } = require("../utils/jwt");
const Admin = require("../models/Admin");
const { ADMIN_ROLES } = require("../constants");

/**
 * protect — verifies the httpOnly adminToken JWT cookie.
 * Confirms the admin account is still active and tokenVersion matches (server-side revocation).
 * Attaches the admin document to `req.admin`.
 */
const protect = async (req, res, next) => {
  try {
    const token = req.cookies && req.cookies.adminToken;

    if (!token) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized: No token provided",
      });
    }

    const decoded = verifyToken(token);
    const admin = await Admin.findById(decoded.id);

    if (!admin || !admin.isActive) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized: Account not found or disabled",
      });
    }

    // Revoke stale tokens immediately after logout or credential change
    if (
      typeof decoded.tv !== "number" ||
      decoded.tv !== (admin.tokenVersion || 0)
    ) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized: Session revoked. Please log in again.",
      });
    }

    req.admin = admin;
    next();
  } catch (err) {
    const isTokenError =
      err.name === "JsonWebTokenError" || err.name === "TokenExpiredError";
    return res.status(401).json({
      success: false,
      message: isTokenError
        ? "Unauthorized: Invalid or expired token"
        : "Unauthorized",
    });
  }
};

/**
 * adminOnly — restricts access to admins and superadmins only.
 * Must be used AFTER protect.
 */
const adminOnly = (req, res, next) => {
  if (!req.admin || !ADMIN_ROLES.includes(req.admin.role)) {
    return res.status(403).json({
      success: false,
      message: "Forbidden: Admin access required",
    });
  }
  next();
};

module.exports = { protect, adminOnly };
