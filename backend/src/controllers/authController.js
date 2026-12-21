"use strict";

const authService = require("../services/authService");
const { getEnv } = require("../config/env");
const { verifyToken } = require("../utils/jwt");

const getCookieOptions = () => {
  const { IS_PROD } = getEnv();
  return {
    httpOnly: true,
    secure: IS_PROD,
    sameSite: IS_PROD ? "none" : "lax",
  };
};

/**
 * POST /api/v1/auth/login
 */
const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const { token, admin } = await authService.login(email, password);

    res.cookie("adminToken", token, {
      ...getCookieOptions(),
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    return res.json({
      success: true,
      data: { admin },
      message: "Login successful",
    });
  } catch (err) {
    next(err);
  }
};

/**
 * POST /api/v1/auth/logout
 * Clears cookie AND revokes active JWT server-side via tokenVersion increment.
 */
const logout = async (req, res, next) => {
  try {
    const token = req.cookies && req.cookies.adminToken;
    if (token) {
      try {
        const decoded = verifyToken(token);
        if (decoded && decoded.id) {
          await authService.revokeSession(decoded.id);
        }
      } catch {
        // Ignore expired/invalid token on logout — still clear cookie cleanly.
      }
    }

    res.clearCookie("adminToken", getCookieOptions());
    return res.json({
      success: true,
      data: null,
      message: "Logout successful",
    });
  } catch (err) {
    next(err);
  }
};

/**
 * GET /api/v1/auth/me
 */
const getMe = async (req, res, next) => {
  try {
    const admin = await authService.getAdminById(req.admin._id);
    return res.json({
      success: true,
      data: admin,
      message: "Profile fetched successfully",
    });
  } catch (err) {
    next(err);
  }
};

/**
 * POST /api/v1/auth/setup
 * Disabled unless ALLOW_ADMIN_SETUP=true is explicitly set.
 */
const setup = async (req, res, next) => {
  try {
    if (!getEnv().ALLOW_ADMIN_SETUP) {
      return res.status(403).json({
        success: false,
        message: "Admin setup endpoint is disabled.",
      });
    }

    const { name, email, password } = req.body;
    const admin = await authService.createFirstAdmin({ name, email, password });

    return res.status(201).json({
      success: true,
      data: admin,
      message: "Superadmin account created successfully. Please log in.",
    });
  } catch (err) {
    next(err);
  }
};

module.exports = { login, logout, getMe, setup };
