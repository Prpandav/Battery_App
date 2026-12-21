"use strict";

const DEFAULT_CLIENT_URL = "http://localhost:5173";
const KNOWN_PLACEHOLDER_SECRET = "230bb77f8effa89ba0fdfdb166ae2a84";

const parseOrigins = (rawClientUrl, isProd) => {
  const list = String(rawClientUrl || "")
    .split(",")
    .map((origin) => origin.trim().replace(/\/+$/, ""))
    .filter(Boolean);

  if (list.length === 0 && !isProd) {
    return [DEFAULT_CLIENT_URL];
  }
  if (!isProd && !list.includes(DEFAULT_CLIENT_URL)) {
    list.push(DEFAULT_CLIENT_URL);
  }
  return Array.from(new Set(list));
};

const getEnv = () => {
  const nodeEnv = process.env.NODE_ENV || "development";
  const isProd = nodeEnv === "production";
  const allowedOrigins = parseOrigins(process.env.CLIENT_URL, isProd);

  return {
    NODE_ENV: nodeEnv,
    IS_PROD: isProd,
    PORT: Number(process.env.PORT) || 5000,
    MONGO_URI: process.env.MONGO_URI || "",
    JWT_SECRET: process.env.JWT_SECRET || "",
    JWT_EXPIRES_IN: process.env.JWT_EXPIRES_IN || "7d",
    ALLOW_ADMIN_SETUP: process.env.ALLOW_ADMIN_SETUP === "true",
    CLIENT_URL: allowedOrigins[0] || DEFAULT_CLIENT_URL,
    ALLOWED_ORIGINS: allowedOrigins,
    CLOUDINARY_CLOUD_NAME: process.env.CLOUDINARY_CLOUD_NAME || "",
    CLOUDINARY_API_KEY: process.env.CLOUDINARY_API_KEY || "",
    CLOUDINARY_API_SECRET: process.env.CLOUDINARY_API_SECRET || "",
  };
};

const validateEnv = () => {
  const env = getEnv();
  const missing = [];

  if (!env.MONGO_URI) missing.push("MONGO_URI");
  if (!env.JWT_SECRET) missing.push("JWT_SECRET");
  if (env.IS_PROD && !process.env.CLIENT_URL) missing.push("CLIENT_URL");
  if (!env.CLOUDINARY_CLOUD_NAME) missing.push("CLOUDINARY_CLOUD_NAME");
  if (!env.CLOUDINARY_API_KEY) missing.push("CLOUDINARY_API_KEY");
  if (!env.CLOUDINARY_API_SECRET) missing.push("CLOUDINARY_API_SECRET");

  if (missing.length > 0) {
    throw new Error(`Missing required environment variables: ${missing.join(", ")}`);
  }

  if (env.JWT_SECRET === KNOWN_PLACEHOLDER_SECRET) {
    throw new Error("JWT_SECRET is set to a known placeholder value. Rotate it immediately.");
  }

  if (env.JWT_SECRET.length < 32) {
    throw new Error("JWT_SECRET must be at least 32 characters long.");
  }

  if (env.IS_PROD && env.JWT_SECRET.length < 48) {
    console.warn(
      "[WARN] JWT_SECRET is under 48 characters. Consider rotating to a 64-byte random secret in production.",
    );
  }

  return env;
};

module.exports = { getEnv, validateEnv };
