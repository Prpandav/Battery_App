"use strict";

const express = require("express");
const {
  getProducts,
  getProduct,
  getProductById,
  createProduct,
  uploadProductImage,
} = require("../controllers/productController");
const { upload, validateImageMagicBytes } = require("../middleware/upload");
const { protect, adminOnly } = require("../middleware/authMiddleware");
const { uploadRateLimiter } = require("../middleware/rateLimiter");
const validate = require("../middleware/validate");
const {
  productQuerySchema,
  objectIdParamSchema,
  slugParamSchema,
  createProductSchema,
} = require("../utils/validators");

const router = express.Router();

// ─── Public routes ────────────────────────────────────────────────────────────
router.get("/", validate(productQuerySchema, "query"), getProducts);
router.get("/id/:id", validate(objectIdParamSchema, "params"), getProductById);
router.get("/:slug", validate(slugParamSchema, "params"), getProduct);

// ─── Admin-only routes (kept on /products for frontend compatibility) ─────────
router.post(
  "/upload-image",
  protect,
  adminOnly,
  uploadRateLimiter,
  upload.single("image"),
  validateImageMagicBytes,
  uploadProductImage,
);
router.post(
  "/",
  protect,
  adminOnly,
  validate(createProductSchema),
  createProduct,
);

module.exports = router;
