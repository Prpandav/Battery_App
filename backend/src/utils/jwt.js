const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET;
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || '7d';

if (!JWT_SECRET || JWT_SECRET === "230bb77f8effa89ba0fdfdb166ae2a84") {
  console.error(
    "CRITICAL ERROR: JWT_SECRET is not configured or is set to the default placeholder!",
  );
  process.exit(1);
}

/**
 * Sign a JWT token with the given payload
 * @param {object} payload - Data to encode (e.g. { id, email, role })
 * @returns {string} Signed JWT string
 */
const signToken = (payload) => {
  if (!JWT_SECRET) throw new Error('JWT_SECRET is not configured');
  return jwt.sign(payload, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });
};

/**
 * Verify and decode a JWT token
 * @param {string} token - JWT string
 * @returns {object} Decoded payload
 * @throws {Error} If token is invalid or expired
 */
const verifyToken = (token) => {
  if (!JWT_SECRET) throw new Error('JWT_SECRET is not configured');
  return jwt.verify(token, JWT_SECRET);
};

module.exports = { signToken, verifyToken };
