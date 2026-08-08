const { verifyToken } = require('../utils/jwt');
const Admin = require('../models/Admin');

/**
 * protect — verifies the Bearer JWT in the Authorization header.
 * Attaches the decoded admin document to `req.admin`.
 * Must be used BEFORE adminOnly.
 */
const protect = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    let token;

    if (req.cookies && req.cookies.adminToken) {
      token = req.cookies.adminToken;
    } else if (authHeader && authHeader.startsWith('Bearer ')) {
      token = authHeader.split(' ')[1];
    }

    if (!token) {
      return res.status(401).json({
        success: false,
        message: 'Unauthorized: No token provided',
      });
    }

    const decoded = verifyToken(token);

    // Fetch the admin from DB to ensure they're still active
    const admin = await Admin.findById(decoded.id).select('+isActive');
    if (!admin || !admin.isActive) {
      return res.status(401).json({
        success: false,
        message: 'Unauthorized: Account not found or disabled',
      });
    }

    req.admin = admin;
    next();
  } catch (err) {
    // jwt.verify throws JsonWebTokenError / TokenExpiredError
    const isTokenError =
      err.name === 'JsonWebTokenError' || err.name === 'TokenExpiredError';
    return res.status(401).json({
      success: false,
      message: isTokenError ? 'Unauthorized: Invalid or expired token' : 'Unauthorized',
    });
  }
};

/**
 * adminOnly — restricts access to admins and superadmins only.
 * Must be used AFTER protect (requires req.admin to be set).
 */
const adminOnly = (req, res, next) => {
  if (!req.admin || !['admin', 'superadmin'].includes(req.admin.role)) {
    return res.status(403).json({
      success: false,
      message: 'Forbidden: Admin access required',
    });
  }
  next();
};

module.exports = { protect, adminOnly };
