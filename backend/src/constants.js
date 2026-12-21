"use strict";

const PRODUCT_CATEGORIES = ["ebike", "sprayer", "inverter", "solar", "custom"];
const INQUIRY_TYPES = ["contact", "partner", "custom-build"];
const INQUIRY_STATUSES = ["new", "in-progress", "resolved"];
const ADMIN_ROLES = ["admin", "superadmin"];

const TIMEZONE = "Asia/Kolkata";

const MAX_UPLOAD_BYTES = 10 * 1024 * 1024; // 10 MB per product photo
const ALLOWED_IMAGE_MIME_TYPES = ["image/jpeg", "image/png", "image/webp"];
const ALLOWED_IMAGE_FORMATS = ["jpg", "jpeg", "png", "webp"];

const JWT_ISSUER = "dev-lithium-api";
const JWT_AUDIENCE = "dev-lithium-admin";

const AUTH_LOCK_MAX_ATTEMPTS = 5;
const AUTH_LOCK_DURATION_MS = 15 * 60 * 1000; // 15 minutes

module.exports = {
  PRODUCT_CATEGORIES,
  INQUIRY_TYPES,
  INQUIRY_STATUSES,
  ADMIN_ROLES,
  TIMEZONE,
  MAX_UPLOAD_BYTES,
  ALLOWED_IMAGE_MIME_TYPES,
  ALLOWED_IMAGE_FORMATS,
  JWT_ISSUER,
  JWT_AUDIENCE,
  AUTH_LOCK_MAX_ATTEMPTS,
  AUTH_LOCK_DURATION_MS,
};
