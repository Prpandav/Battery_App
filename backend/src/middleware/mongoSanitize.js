"use strict";

const MAX_DEPTH = 10;
const BLOCKED_KEYS = new Set(["__proto__", "constructor", "prototype"]);

/**
 * Lightweight Express 5 NoSQL injection & prototype-pollution sanitizer.
 * Uses Object.keys, drops '$' / '.' / prototype keys, and caps recursion depth.
 */
const sanitizeObject = (val, depth = 0) => {
  if (depth > MAX_DEPTH || !val || typeof val !== "object") {
    return val;
  }

  if (Array.isArray(val)) {
    return val.map((item) => sanitizeObject(item, depth + 1));
  }

  const clean = {};
  for (const key of Object.keys(val)) {
    if (key.startsWith("$") || key.includes(".") || BLOCKED_KEYS.has(key)) {
      continue;
    }
    clean[key] = sanitizeObject(val[key], depth + 1);
  }
  return clean;
};

const mongoSanitize = (req, _res, next) => {
  if (req.body && typeof req.body === "object") {
    req.body = sanitizeObject(req.body);
  }

  // Express 5 defines req.query as an immutable getter; override safely on the instance.
  if (req.query && typeof req.query === "object") {
    const cleanQuery = sanitizeObject(req.query);
    Object.defineProperty(req, "query", {
      value: cleanQuery,
      writable: true,
      configurable: true,
      enumerable: true,
    });
  }

  next();
};

module.exports = mongoSanitize;
