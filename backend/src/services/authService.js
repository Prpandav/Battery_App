const Admin = require('../models/Admin');
const { signToken } = require('../utils/jwt');

/**
 * Login an admin — validates credentials and returns a signed JWT
 * @param {string} email
 * @param {string} password
 * @returns {{ token: string, admin: object }}
 */
const login = async (email, password) => {
  // Must explicitly select passwordHash since it's hidden by default
  const admin = await Admin.findOne({ email: email.toLowerCase() }).select('+passwordHash +isActive');

  if (!admin || !admin.isActive) {
    throw Object.assign(new Error('Invalid email or password'), { statusCode: 401 });
  }

  const isMatch = await admin.comparePassword(password);
  if (!isMatch) {
    throw Object.assign(new Error('Invalid email or password'), { statusCode: 401 });
  }

  // Update lastLogin timestamp
  admin.lastLogin = new Date();
  await admin.save({ validateBeforeSave: false });

  const token = signToken({ id: admin._id, email: admin.email, role: admin.role });

  // Return safe admin object (no passwordHash)
  const adminObj = admin.toObject();
  delete adminObj.passwordHash;

  return { token, admin: adminObj };
};

/**
 * Create the first (super)admin — only allowed when no admin exists
 * @param {{ name, email, password }} data
 * @returns {object} Created admin
 */
const createFirstAdmin = async ({ name, email, password }) => {
  const existingCount = await Admin.countDocuments();
  if (existingCount > 0) {
    throw Object.assign(new Error('Setup already complete. An admin already exists.'), {
      statusCode: 403,
    });
  }

  const passwordHash = await Admin.hashPassword(password);
  const admin = await Admin.create({ name, email, passwordHash, role: 'superadmin' });

  const adminObj = admin.toObject();
  delete adminObj.passwordHash;
  return adminObj;
};

/**
 * Get admin by ID (safe — no passwordHash)
 * @param {string} id
 * @returns {object} Admin document
 */
const getAdminById = async (id) => {
  const admin = await Admin.findById(id);
  if (!admin) throw Object.assign(new Error('Admin not found'), { statusCode: 404 });
  return admin.toObject();
};

module.exports = { login, createFirstAdmin, getAdminById };
