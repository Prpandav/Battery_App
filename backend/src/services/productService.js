"use strict";

const Product = require("../models/Product");
const { clampPagination, escapeRegex } = require("../utils/validators");

const ALLOWED_PRODUCT_FIELDS = [
  "name",
  "slug",
  "tagline",
  "description",
  "category",
  "price",
  "imageUrl",
  "images",
  "specs",
  "bmsFeatures",
  "applications",
  "inStock",
  "isWholesaleOnly",
  "warrantyMonths",
];

const pickProductFields = (input = {}) => {
  const picked = {};
  for (const field of ALLOWED_PRODUCT_FIELDS) {
    if (Object.prototype.hasOwnProperty.call(input, field) && input[field] !== undefined) {
      picked[field] = input[field];
    }
  }
  return picked;
};

/**
 * Get paginated products with optional category filter and escaped search regex.
 */
const getAllProducts = async ({ category, search, page, limit }) => {
  const query = {};

  if (category && category !== "all") {
    query.category = category;
  }

  if (search && typeof search === "string" && search.trim()) {
    const safePattern = escapeRegex(search.trim().slice(0, 100));
    query.$or = [
      { name: { $regex: safePattern, $options: "i" } },
      { description: { $regex: safePattern, $options: "i" } },
      { tagline: { $regex: safePattern, $options: "i" } },
    ];
  }

  const { page: safePage, limit: safeLimit } = clampPagination(page, limit, 20, 100);
  const skip = (safePage - 1) * safeLimit;

  const [data, total] = await Promise.all([
    Product.find(query).sort({ createdAt: -1 }).skip(skip).limit(safeLimit).lean(),
    Product.countDocuments(query),
  ]);

  return {
    data,
    total,
    page: safePage,
    limit: safeLimit,
    totalPages: Math.ceil(total / safeLimit),
  };
};

/**
 * Get a single product by slug (no unused relatedProducts populate).
 */
const getProductBySlug = async (slug) => {
  const product = await Product.findOne({ slug: String(slug).toLowerCase() }).lean();
  if (!product) throw Object.assign(new Error("Product not found"), { statusCode: 404 });
  return product;
};

/**
 * Get a single product by ID (no unused relatedProducts populate).
 */
const getProductById = async (id) => {
  const product = await Product.findById(id).lean();
  if (!product) throw Object.assign(new Error("Product not found"), { statusCode: 404 });
  return product;
};

/**
 * Create a new product using explicit field allowlisting.
 */
const createProduct = async (productData) => {
  const cleanData = pickProductFields(productData);
  const product = new Product(cleanData);
  await product.save();
  return product.toObject();
};

/**
 * Update an existing product with explicit field allowlisting.
 * Returns { product, removedImageUrls } so the controller can clean up orphaned Cloudinary assets.
 */
const updateProduct = async (id, updateData) => {
  const cleanData = pickProductFields(updateData);
  const existing = await Product.findById(id).lean();
  if (!existing) throw Object.assign(new Error("Product not found"), { statusCode: 404 });

  const oldUrls = [existing.imageUrl, ...(existing.images || [])].filter(Boolean);

  const product = await Product.findByIdAndUpdate(
    id,
    { $set: cleanData },
    { new: true, runValidators: true },
  ).lean();

  const newUrlSet = new Set([product.imageUrl, ...(product.images || [])].filter(Boolean));
  const removedImageUrls = [...new Set(oldUrls.filter((url) => !newUrlSet.has(url)))];

  return { product, removedImageUrls };
};

/**
 * Delete a product by ID. Returns deleted document for Cloudinary cleanup.
 */
const deleteProduct = async (id) => {
  const product = await Product.findByIdAndDelete(id).lean();
  if (!product) throw Object.assign(new Error("Product not found"), { statusCode: 404 });
  return product;
};

/**
 * Atomically toggle the inStock boolean (prevents concurrent read-modify-write races).
 */
const toggleProductStock = async (id) => {
  const product = await Product.findByIdAndUpdate(
    id,
    [{ $set: { inStock: { $not: "$inStock" } } }],
    { new: true },
  ).lean();
  if (!product) throw Object.assign(new Error("Product not found"), { statusCode: 404 });
  return product;
};

module.exports = {
  getAllProducts,
  getProductBySlug,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
  toggleProductStock,
};
