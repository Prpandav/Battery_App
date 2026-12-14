const mongoose = require('mongoose');

const specSchema = new mongoose.Schema({
  chemistry: { type: String, required: true },
  nominalVoltage: { type: String, required: true },
  capacity: { type: String, required: true },
  energy: { type: String, required: true },
  cycleLife: { type: String, required: true },
  weight: { type: String, required: true },
  dimensions: { type: String, required: true },
}, { _id: false });

const bmsFeatureSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
}, { _id: false });

const productSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  slug: { type: String, required: true, unique: true, lowercase: true },
  tagline: { type: String, required: true },
  description: { type: String, required: true },
  category: {
    type: String,
    required: true,
    enum: ['ebike', 'sprayer', 'inverter', 'solar', 'custom'],
  },
  price: { type: Number },
  imageUrl: { type: String },
  images: { type: [String], default: [] },
  specs: { type: specSchema, required: true },
  bmsFeatures: { type: [bmsFeatureSchema], default: [] },
  applications: { type: [String], default: [] },
  relatedProducts: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Product' }],
  inStock: { type: Boolean, default: true },
  isWholesaleOnly: { type: Boolean, default: false },
  warrantyMonths: { type: Number, default: null },
}, { timestamps: true });

productSchema.index({ category: 1 });
productSchema.index({ name: 'text', tagline: 'text', description: 'text' });

module.exports = mongoose.model('Product', productSchema);
