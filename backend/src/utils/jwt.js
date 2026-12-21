"use strict";

const jwt = require("jsonwebtoken");
const { getEnv } = require("../config/env");
const { JWT_ISSUER, JWT_AUDIENCE } = require("../constants");

/**
 * Sign a JWT token with pinned algorithm, issuer, and audience.
 * Includes tokenVersion (`tv`) for server-side logout/revocation.
 */
const signToken = (payload) => {
  const { JWT_SECRET, JWT_EXPIRES_IN } = getEnv();
  if (!JWT_SECRET) {
    throw new Error("JWT_SECRET is not configured");
  }
  return jwt.sign(payload, JWT_SECRET, {
    algorithm: "HS256",
    expiresIn: JWT_EXPIRES_IN,
    issuer: JWT_ISSUER,
    audience: JWT_AUDIENCE,
  });
};

/**
 * Verify and decode a JWT token with strict algorithm, issuer, and audience checks.
 */
const verifyToken = (token) => {
  const { JWT_SECRET } = getEnv();
  if (!JWT_SECRET) {
    throw new Error("JWT_SECRET is not configured");
  }
  return jwt.verify(token, JWT_SECRET, {
    algorithms: ["HS256"],
    issuer: JWT_ISSUER,
    audience: JWT_AUDIENCE,
  });
};

module.exports = { signToken, verifyToken };
