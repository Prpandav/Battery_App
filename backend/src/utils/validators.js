"use strict";

const { z } = require("zod");
const {
  PRODUCT_CATEGORIES,
  INQUIRY_TYPES,
  INQUIRY_STATUSES,
} = require("../constants");

/** Basic email format validator — single source of truth across models & schemas */
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const objectIdRegex = /^[a-fA-F0-9]{24}$/;
const slugRegex = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

/** Escape user input before building a MongoDB $regex */
const escapeRegex = (str) => String(str).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/** Clamp pagination query params safely */
const clampPagination = (page, limit, defaultLimit = 20, maxLimit = 100) => {
  const parsedPage = Number.parseInt(page, 10);
  const parsedLimit = Number.parseInt(limit, 10);

  return {
    page: Number.isFinite(parsedPage) && parsedPage >= 1 ? parsedPage : 1,
    limit:
      Number.isFinite(parsedLimit) && parsedLimit >= 1
        ? Math.min(parsedLimit, maxLimit)
        : defaultLimit,
  };
};

/** Neutralize spreadsheet formula injection + RFC 4180 CSV escaping */
const neutralizeCsvCell = (val) => {
  if (val === undefined || val === null) return '""';
  let str = String(val).replace(/\0/g, "");
  if (/^[=+\-@\t\r]/.test(str)) {
    str = `'${str}`;
  }
  return `"${str.replace(/"/g, '""')}"`;
};

/** Validate HTTPS image URL (allows relative empty string when omitted) */
const safeImageUrl = z
  .string()
  .trim()
  .max(500)
  .refine((val) => {
    if (!val) return true;
    try {
      const parsed = new URL(val);
      return parsed.protocol === "https:";
    } catch {
      return false;
    }
  }, "Image URL must be a valid https:// URL");

// ─── Reusable Field Schemas ───────────────────────────────────────────────────
const emailSchema = z
  .string()
  .trim()
  .min(3, "Email is required")
  .max(254, "Email is too long")
  .regex(emailRegex, "Invalid email format")
  .transform((val) => val.toLowerCase());

const shortText = (max = 120) => z.string().trim().min(1).max(max);
const optionalText = (max = 120) => z.string().trim().max(max).optional().default("");

// ─── Auth Schemas ─────────────────────────────────────────────────────────────
const loginSchema = z.object({
  email: emailSchema,
  password: z.string().min(1, "Password is required").max(72, "Password is too long"),
});

const setupAdminSchema = z.object({
  name: shortText(100),
  email: emailSchema,
  password: z
    .string()
    .min(12, "Password must be at least 12 characters")
    .max(72, "Password must not exceed 72 bytes"),
});

// ─── Product Schemas ──────────────────────────────────────────────────────────
const productSpecSchema = z.object({
  chemistry: shortText(60),
  nominalVoltage: shortText(40),
  capacity: shortText(40),
  energy: shortText(40),
  cycleLife: shortText(60),
  weight: shortText(40),
  dimensions: shortText(80),
});

const bmsFeatureSchema = z.object({
  title: shortText(100),
  description: z.string().trim().max(300).default(""),
});

const productFieldsBase = {
  name: shortText(150),
  slug: z
    .string()
    .trim()
    .toLowerCase()
    .min(2)
    .max(150)
    .regex(slugRegex, "Slug may only contain lowercase letters, numbers, and hyphens"),
  tagline: shortText(200),
  description: shortText(3000),
  category: z.enum(PRODUCT_CATEGORIES),
  price: z.number().finite().min(0).max(10_000_000).optional(),
  imageUrl: safeImageUrl,
  images: z.array(safeImageUrl).max(12),
  specs: productSpecSchema,
  bmsFeatures: z.array(bmsFeatureSchema).max(20),
  applications: z.array(shortText(100)).max(20),
  inStock: z.boolean(),
  isWholesaleOnly: z.boolean(),
  warrantyMonths: z.number().int().min(0).max(240).nullable(),
};

const createProductSchema = z.object({
  ...productFieldsBase,
  imageUrl: safeImageUrl.optional().default(""),
  images: z.array(safeImageUrl).max(12).optional().default([]),
  bmsFeatures: z.array(bmsFeatureSchema).max(20).optional().default([]),
  applications: z.array(shortText(100)).max(20).optional().default([]),
  inStock: z.boolean().optional().default(true),
  isWholesaleOnly: z.boolean().optional().default(false),
  warrantyMonths: z.number().int().min(0).max(240).nullable().optional().default(null),
});

const updateProductSchema = z
  .object(productFieldsBase)
  .partial()
  .refine(
    (data) => Object.keys(data).length > 0,
    "At least one field must be provided for update",
  );

const productQuerySchema = z.object({
  category: z.string().trim().max(40).optional(),
  search: z.string().trim().max(100).optional(),
  page: z.string().optional(),
  limit: z.string().optional(),
});

// ─── Inquiry Schemas ──────────────────────────────────────────────────────────
const contactInquirySchema = z.object({
  name: shortText(120),
  email: emailSchema,
  phone: optionalText(30),
  subject: shortText(150),
  message: shortText(2000),
});

const partnerInquirySchema = z.object({
  companyName: shortText(150),
  contactName: shortText(120),
  email: emailSchema,
  phone: shortText(30),
  annualVolume: optionalText(60),
  productInterest: optionalText(400),
  message: optionalText(2000),
});

const customBuildInquirySchema = z.object({
  name: shortText(120),
  email: emailSchema,
  phone: optionalText(30),
  voltage: shortText(40),
  capacity: shortText(40),
  chemistry: optionalText(60),
  application: shortText(120),
  quantity: optionalText(60),
  additionalRequirements: optionalText(2000),
});

const inquiryQuerySchema = z.object({
  type: z.enum(INQUIRY_TYPES).optional().or(z.literal("")),
  status: z.enum(INQUIRY_STATUSES).optional().or(z.literal("")),
  page: z.string().optional(),
  limit: z.string().optional(),
});

const inquiryStatusSchema = z.object({
  status: z.enum(INQUIRY_STATUSES),
});

const objectIdParamSchema = z.object({
  id: z.string().regex(objectIdRegex, "Invalid ID format"),
});

const slugParamSchema = z.object({
  slug: z.string().trim().min(1).max(160),
});

module.exports = {
  emailRegex,
  escapeRegex,
  clampPagination,
  neutralizeCsvCell,
  loginSchema,
  setupAdminSchema,
  createProductSchema,
  updateProductSchema,
  productQuerySchema,
  contactInquirySchema,
  partnerInquirySchema,
  customBuildInquirySchema,
  inquiryQuerySchema,
  inquiryStatusSchema,
  objectIdParamSchema,
  slugParamSchema,
};
