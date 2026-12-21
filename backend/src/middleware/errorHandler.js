"use strict";

const multer = require("multer");
const { getEnv } = require("../config/env");
const { MAX_UPLOAD_BYTES } = require("../constants");

/**
 * Global error handling middleware.
 * Strips query strings from logs to avoid leaking search terms or parameters.
 */
const errorHandler = (err, req, res, _next) => {
  const { IS_PROD } = getEnv();
  const safePath = (req.originalUrl || req.url || "").split("?")[0];
  console.error(`[ERROR] ${req.method} ${safePath}:`, err.message);

  // Multer upload errors
  if (err instanceof multer.MulterError) {
    const status = err.code === "LIMIT_FILE_SIZE" ? 413 : 400;
    const maxMb = Math.round(MAX_UPLOAD_BYTES / (1024 * 1024));
    const message =
      err.code === "LIMIT_FILE_SIZE"
        ? `Image file is too large. Maximum allowed size is ${maxMb} MB.`
        : err.message;
    return res.status(status).json({ success: false, message });
  }

  // Malformed JSON body
  if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
    return res.status(400).json({ success: false, message: "Malformed JSON payload" });
  }

  // Mongoose validation error
  if (err.name === "ValidationError") {
    return res.status(400).json({
      success: false,
      message: Object.values(err.errors || {})
        .map((e) => e.message)
        .join(", "),
    });
  }

  // Mongoose duplicate key
  if (err.code === 11000) {
    const field = Object.keys(err.keyValue || {})[0] || "value";
    return res.status(409).json({
      success: false,
      message: `${field} already exists`,
    });
  }

  // Mongoose cast error (bad ObjectId)
  if (err.name === "CastError") {
    return res.status(400).json({ success: false, message: "Invalid ID format" });
  }

  // JWT errors (safety net)
  if (err.name === "JsonWebTokenError" || err.name === "TokenExpiredError") {
    return res.status(401).json({
      success: false,
      message: "Unauthorized: Invalid or expired token",
    });
  }

  // Application / CORS errors carrying an explicit HTTP statusCode
  if (err.statusCode) {
    return res.status(err.statusCode).json({ success: false, message: err.message });
  }

  // Default 500
  return res.status(500).json({
    success: false,
    message: IS_PROD ? "Internal server error" : err.message,
  });
};

module.exports = errorHandler;
