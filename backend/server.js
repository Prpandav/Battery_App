"use strict";

require("dotenv").config();
const express = require("express");
const cors = require("cors");
const morgan = require("morgan");
const helmet = require("helmet");
const { rateLimit } = require("express-rate-limit");
const cookieParser = require("cookie-parser");
const connectDB = require("./src/utils/db");
const mongoSanitize = require("./src/middleware/mongoSanitize");
const errorHandler = require("./src/middleware/errorHandler");
const { inquiryRateLimiter } = require("./src/middleware/rateLimiter");
const productRoutes = require("./src/routes/productRoutes");
const inquiryRoutes = require("./src/routes/inquiryRoutes");
const authRoutes = require("./src/routes/authRoutes");
const adminRoutes = require("./src/routes/adminRoutes");

// ─── Config ───────────────────────────────────────────────────────────────────
const PORT = process.env.PORT || 5000;
const CLIENT_URL = process.env.CLIENT_URL || "http://localhost:5173";
const IS_PROD = process.env.NODE_ENV === "production";

// ─── App ──────────────────────────────────────────────────────────────────────
const app = express();

// Trust the first proxy hop (required on Render / any cloud reverse proxy).
// Without this, express-rate-limit cannot read the real client IP from
// X-Forwarded-For and throws ERR_ERL_UNEXPECTED_X_FORWARDED_FOR.
app.set("trust proxy", 1);

// ─── Security headers ─────────────────────────────────────────────────────────
app.use(helmet());

// ─── Request logging ──────────────────────────────────────────────────────────
// 'combined' (Apache format) is standard for production log aggregators.
// 'dev' is colorised and concise — only used locally.
app.use(morgan(IS_PROD ? "combined" : "dev"));

// ─── Global API rate limiter ──────────────────────────────────────────────────
// 200 requests per 15 min per IP across all /api/* routes.
const globalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 200,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many requests. Please try again later.",
  },
});
app.use("/api", globalLimiter);

// ─── CORS ─────────────────────────────────────────────────────────────────────
const allowedOrigins = IS_PROD
  ? [CLIENT_URL]
  : [CLIENT_URL, "http://localhost:5173"];

app.use(
  cors({
    origin: (origin, callback) => {
      // Allow server-to-server requests (no Origin header) and listed origins.
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }
      callback(new Error(`CORS: origin "${origin}" is not allowed`), false);
    },
    credentials: true,
  }),
);

// ─── Body parsers ─────────────────────────────────────────────────────────────
app.use(express.json({ limit: "10mb" }));
app.use(
  express.urlencoded({ extended: true, limit: "100kb", parameterLimit: 100 }),
);

// ─── Cookie & sanitisation ────────────────────────────────────────────────────
app.use(cookieParser());
app.use(mongoSanitize); // prevent NoSQL injection via req.body / req.query

// ─── Utility routes ───────────────────────────────────────────────────────────

// Health check — used by Render's uptime monitoring and external ping services.
app.get("/health", (_req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// Root info route — prevents 404 noise from browsers / crawlers hitting the API URL.
app.get("/", (_req, res) => {
  res.json({
    name: "DEV Lithium Battery — API",
    version: "1.0.0",
    status: "running",
    docs: "/api/v1",
  });
});

// Silence browser favicon requests on the API domain.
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

// ─── Start ────────────────────────────────────────────────────────────────────
const start = async () => {
  try {
    await connectDB();
    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
      console.log(`Environment : ${process.env.NODE_ENV || "development"}`);
      console.log(`CORS origin : ${allowedOrigins.join(", ")}`);
    });
  } catch (err) {
    console.error("Failed to start server:", err.message);
    process.exit(1);
  }
};

start();
