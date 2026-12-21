"use strict";

const mongoose = require("mongoose");
const { PRODUCT_CATEGORIES } = require("../constants");

const specSchema = new mongoose.Schema(
  {
    chemistry: { type: String, required: true, trim: true, maxlength: 60 },
    nominalVoltage: { type: String, required: true, trim: true, maxlength: 40 },
    capacity: { type: String, required: true, trim: true, maxlength: 40 },
    energy: { type: String, required: true, trim: true, maxlength: 40 },
    cycleLife: { type: String, required: true, trim: true, maxlength: 60 },
    weight: { type: String, required: true, trim: true, maxlength: 40 },
    dimensions: { type: String, required: true, trim: true, maxlength: 80 },
  },
  { _id: false },
);

const bmsFeatureSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true, maxlength: 100 },
    description: { type: String, default: "", trim: true, maxlength: 300 },
  },
  { _id: false },
);

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 150 },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true, maxlength: 150 },
    tagline: { type: String, required: true, trim: true, maxlength: 200 },
    description: { type: String, required: true, trim: true, maxlength: 3000 },
    category: {
      type: String,
      required: true,
      enum: PRODUCT_CATEGORIES,
    },
    price: { type: Number, min: 0 },
    imageUrl: { type: String, trim: true, maxlength: 500 },
    images: { type: [String], default: [] },
    specs: { type: specSchema, required: true },
    bmsFeatures: { type: [bmsFeatureSchema], default: [] },
    applications: { type: [String], default: [] },
    // Retained for backward compatibility with existing MongoDB documents (no longer populated)
    relatedProducts: [{ type: mongoose.Schema.Types.ObjectId, ref: "Product" }],
    inStock: { type: Boolean, default: true },
    isWholesaleOnly: { type: Boolean, default: false },
    warrantyMonths: { type: Number, default: null, min: 0 },
  },
  { timestamps: true },
);

productSchema.index({ category: 1 });
productSchema.index({ createdAt: -1 });
productSchema.index({ name: "text", tagline: "text", description: "text" });

module.exports = mongoose.model("Product", productSchema);
