const authService = require('../services/authService');
const { emailRegex } = require('../utils/validators');

/**
 * POST /api/v1/auth/login
 * Public — exchange credentials for JWT
 */
const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ success: false, message: 'Email and password are required' });
    }
    if (!emailRegex.test(email)) {
      return res.status(400).json({ success: false, message: 'Invalid email format' });
    }

    const { token, admin } = await authService.login(email, password);

    res.cookie("adminToken", token, {
      httpOnly: true,
      secure: true, // Must be true when sameSite is 'none'
      sameSite: "none", // Allows cross-site cookie sharing between Vercel and Render
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    res.json({
      success: true,
      data: { admin },
      message: 'Login successful',
    });
  } catch (err) {
    next(err);
  }
};

/**
 * POST /api/v1/auth/logout
 * Public — clear the JWT cookie
 */
const logout = async (req, res, next) => {
  try {
    res.clearCookie('adminToken', {
      httpOnly: true,
      secure: true,
      sameSite: 'none',
    });
    res.json({
      success: true,
      message: 'Logout successful',
    });
  } catch (err) {
    next(err);
  }
};

/**
 * GET /api/v1/auth/me
 * Protected — returns current admin profile from req.admin (set by protect middleware)
 */
const getMe = async (req, res, next) => {
  try {
    // req.admin is already attached by the protect middleware
    const admin = await authService.getAdminById(req.admin._id);
    res.json({ success: true, data: admin, message: 'Profile fetched successfully' });
  } catch (err) {
    next(err);
  }
};

/**
 * POST /api/v1/auth/setup
 * Public (one-time) — creates the very first superadmin account.
 * The authService will reject this if any admin already exists in the DB.
 */
const setup = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ success: false, message: 'Name, email, and password are required' });
    }
    if (!emailRegex.test(email)) {
      return res.status(400).json({ success: false, message: 'Invalid email format' });
    }
    if (password.length < 8) {
      return res.status(400).json({ success: false, message: 'Password must be at least 8 characters' });
    }

    const admin = await authService.createFirstAdmin({ name, email, password });

    res.status(201).json({
      success: true,
      data: admin,
      message: 'Superadmin account created successfully. Please log in.',
    });
  } catch (err) {
    next(err);
  }
};

module.exports = { login, logout, getMe, setup };
