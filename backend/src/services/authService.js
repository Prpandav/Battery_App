"use strict";

const Admin = require("../models/Admin");
const { signToken } = require("../utils/jwt");
const { AUTH_LOCK_MAX_ATTEMPTS, AUTH_LOCK_DURATION_MS } = require("../constants");

const sanitizeAdmin = (adminDoc) => {
  const obj = typeof adminDoc.toObject === "function" ? adminDoc.toObject() : { ...adminDoc };
  delete obj.passwordHash;
  delete obj.failedLoginAttempts;
  delete obj.lockUntil;
  return obj;
};

/**
 * Login an admin with brute-force lockout protection and tokenVersion embedding.
 */
const login = async (email, password) => {
  const admin = await Admin.findOne({ email: email.toLowerCase() }).select(
    "+passwordHash +failedLoginAttempts +lockUntil",
  );

  if (!admin || !admin.isActive) {
    throw Object.assign(new Error("Invalid email or password"), { statusCode: 401 });
  }

  if (admin.lockUntil && admin.lockUntil.getTime() > Date.now()) {
    const minutesLeft = Math.ceil((admin.lockUntil.getTime() - Date.now()) / 60000);
    throw Object.assign(
      new Error(`Account temporarily locked. Try again in ${minutesLeft} minute(s).`),
      { statusCode: 423 },
    );
  }

  const isMatch = await admin.comparePassword(password);
  if (!isMatch) {
    const attempts = (admin.failedLoginAttempts || 0) + 1;
    admin.failedLoginAttempts = attempts;
    if (attempts >= AUTH_LOCK_MAX_ATTEMPTS) {
      admin.lockUntil = new Date(Date.now() + AUTH_LOCK_DURATION_MS);
    }
    await admin.save({ validateBeforeSave: false });

    throw Object.assign(new Error("Invalid email or password"), { statusCode: 401 });
  }

  admin.failedLoginAttempts = 0;
  admin.lockUntil = null;
  admin.lastLogin = new Date();
  await admin.save({ validateBeforeSave: false });

  const token = signToken({
    id: admin._id.toString(),
    email: admin.email,
    role: admin.role,
    tv: admin.tokenVersion || 0,
  });

  return { token, admin: sanitizeAdmin(admin) };
};

/**
 * Revoke all active JWTs for an admin by incrementing tokenVersion.
 */
const revokeSession = async (adminId) => {
  await Admin.findByIdAndUpdate(adminId, { $inc: { tokenVersion: 1 } });
};

/**
 * Create the first superadmin — only allowed when no admin exists in DB.
 */
const createFirstAdmin = async ({ name, email, password }) => {
  const existingCount = await Admin.countDocuments();
  if (existingCount > 0) {
    throw Object.assign(new Error("Setup already complete. An admin already exists."), {
      statusCode: 403,
    });
  }

  const passwordHash = await Admin.hashPassword(password);
  const admin = await Admin.create({ name, email, passwordHash, role: "superadmin" });
  return sanitizeAdmin(admin);
};

/**
 * Get admin profile by ID.
 */
const getAdminById = async (id) => {
  const admin = await Admin.findById(id);
  if (!admin) throw Object.assign(new Error("Admin not found"), { statusCode: 404 });
  return sanitizeAdmin(admin);
};

module.exports = { login, revokeSession, createFirstAdmin, getAdminById };
