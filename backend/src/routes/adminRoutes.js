"use strict";

const express = require("express");
const { protect, adminOnly } = require("../middleware/authMiddleware");
const validate = require("../middleware/validate");
const {
  inquiryQuerySchema,
  inquiryStatusSchema,
  objectIdParamSchema,
  updateProductSchema,
} = require("../utils/validators");
const {
  getDashboardStats,
  getInquiries,
  getInquiry,
  updateInquiryStatus,
  updateProduct,
  deleteProduct,
  toggleProductStock,
  exportInquiriesCSV,
} = require("../controllers/adminController");

const router = express.Router();

// All routes in this file require a valid admin JWT cookie + admin role
router.use(protect, adminOnly);

// ─── Dashboard ────────────────────────────────────────────────────────────────
router.get("/stats", getDashboardStats);

// ─── Inquiry Management ───────────────────────────────────────────────────────
router.get("/inquiries", validate(inquiryQuerySchema, "query"), getInquiries);
router.get(
  "/inquiries/export",
  validate(inquiryQuerySchema, "query"),
  exportInquiriesCSV,
);
router.get("/inquiries/:id", validate(objectIdParamSchema, "params"), getInquiry);
router.patch(
  "/inquiries/:id/status",
  validate(objectIdParamSchema, "params"),
  validate(inquiryStatusSchema),
  updateInquiryStatus,
);

// ─── Product Management ───────────────────────────────────────────────────────
router.put(
  "/products/:id",
  validate(objectIdParamSchema, "params"),
  validate(updateProductSchema),
  updateProduct,
);
router.delete(
  "/products/:id",
  validate(objectIdParamSchema, "params"),
  deleteProduct,
);
router.patch(
  "/products/:id/stock",
  validate(objectIdParamSchema, "params"),
  toggleProductStock,
);

module.exports = router;
