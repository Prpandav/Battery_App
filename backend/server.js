"use strict";

require("dotenv").config();
const express = require("express");
const cors = require("cors");
const morgan = require("morgan");
const helmet = require("helmet");
const cookieParser = require("cookie-parser");
const mongoose = require("mongoose");
const { getEnv, validateEnv } = require("./src/config/env");
const connectDB = require("./src/utils/db");
const mongoSanitize = require("./src/middleware/mongoSanitize");
const verifyCookieCsrfOrigin = require("./src/middleware/csrfOrigin");
const errorHandler = require("./src/middleware/errorHandler");
const { globalLimiter, inquiryRateLimiter } = require("./src/middleware/rateLimiter");
const productRoutes = require("./src/routes/productRoutes");
const inquiryRoutes = require("./src/routes/inquiryRoutes");
const authRoutes = require("./src/routes/authRoutes");
const adminRoutes = require("./src/routes/adminRoutes");

const app = express();

// Trust first proxy hop (required on Render for accurate client IPs in express-rate-limit).
app.set("trust proxy", 1);

// ─── Security headers ─────────────────────────────────────────────────────────
app.use(helmet());

// ─── Request logging (query strings stripped in prod error logs) ──────────────
app.use(morgan(getEnv().IS_PROD ? "combined" : "dev"));

// ─── Global API rate limiter ──────────────────────────────────────────────────
app.use("/api", globalLimiter);

// ─── CORS ─────────────────────────────────────────────────────────────────────
app.use(
  cors({
    origin: (origin, callback) => {
      const { ALLOWED_ORIGINS } = getEnv();
      if (!origin || ALLOWED_ORIGINS.includes(origin)) {
        return callback(null, true);
      }
      const err = new Error("CORS: Origin not allowed");
      err.statusCode = 403;
      return callback(err, false);
    },
    credentials: true,
  }),
);

// ─── Body parsers (tight global JSON cap; image uploads use Multer) ───────────
app.use(express.json({ limit: "100kb" }));
app.use(
  express.urlencoded({ extended: true, limit: "50kb", parameterLimit: 50 }),
);

// ─── Cookies, CSRF origin check & NoSQL sanitization ──────────────────────────
app.use(cookieParser());
app.use(verifyCookieCsrfOrigin);
app.use(mongoSanitize);

// ─── Utility routes ───────────────────────────────────────────────────────────
app.get("/health", (_req, res) => {
  const dbConnected = mongoose.connection.readyState === 1;
  res.status(dbConnected ? 200 : 503).json({
    status: dbConnected ? "ok" : "degraded",
    db: dbConnected ? "connected" : "disconnected",
    timestamp: new Date().toISOString(),
  });
});

app.get("/", (_req, res) => {
  res.json({
    name: "DEV Lithium Battery — API",
    version: "1.0.0",
    status: "running",
  });
});

app.get("/favicon.ico", (_req, res) => res.sendStatus(204));

// ─── API routes ───────────────────────────────────────────────────────────────
app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/admin", adminRoutes);
app.use("/api/v1/products", productRoutes);
app.use("/api/v1", inquiryRateLimiter, inquiryRoutes);

// ─── 404 catch-all ────────────────────────────────────────────────────────────
app.use((_req, res) => {
  res.status(404).json({ success: false, message: "Route not found" });
});

// ─── Global error handler ─────────────────────────────────────────────────────
app.use(errorHandler);

// ─── Start & graceful shutdown ────────────────────────────────────────────────
let server;

const shutdown = async (signal) => {
  console.log(`\nReceived ${signal}. Shutting down gracefully...`);
  if (server) {
    server.close(async () => {
      try {
        await mongoose.disconnect();
      } catch (err) {
        console.error("Error disconnecting MongoDB:", err.message);
      }
      process.exit(0);
    });
    // Force exit if connections hang longer than 10s
    setTimeout(() => process.exit(1), 10_000).unref();
  } else {
    process.exit(0);
  }
};

process.on("SIGTERM", () => shutdown("SIGTERM"));
process.on("SIGINT", () => shutdown("SIGINT"));
process.on("unhandledRejection", (reason) => {
  console.error("[FATAL] Unhandled rejection:", reason instanceof Error ? reason.message : reason);
});
process.on("uncaughtException", (err) => {
  console.error("[FATAL] Uncaught exception:", err.message);
  process.exit(1);
});

const start = async () => {
  try {
    const env = validateEnv();
    await connectDB();
    server = app.listen(env.PORT, () => {
      console.log(`Server running on http://localhost:${env.PORT}`);
      console.log(`Environment : ${env.NODE_ENV}`);
      console.log(`CORS origins: ${env.ALLOWED_ORIGINS.join(", ")}`);
    });
  } catch (err) {
    console.error("Failed to start server:", err.message);
    process.exit(1);
  }
};

if (require.main === module) {
  start();
}

module.exports = app;
