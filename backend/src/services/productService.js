const Product = require('../models/Product');

/**
 * Get all products with optional category filter and search
 */
const getAllProducts = async ({ category, search, page = 1, limit = 20 }) => {
  const query = {};

  if (category && category !== 'all') query.category = category;

  if (search) {
    query.$or = [
      { name: { $regex: search, $options: 'i' } },
      { description: { $regex: search, $options: 'i' } },
      { tagline: { $regex: search, $options: 'i' } },
    ];
  }

  const skip = (page - 1) * limit;
  const [data, total] = await Promise.all([
    Product.find(query).skip(skip).limit(limit).lean(),
    Product.countDocuments(query),
  ]);

  return { data, total, page, limit, totalPages: Math.ceil(total / limit) };
};

/**
 * Get a single product by slug
 */
const getProductBySlug = async (slug) => {
  const product = await Product.findOne({ slug }).populate('relatedProducts', 'name slug tagline').lean();
  if (!product) throw Object.assign(new Error('Product not found'), { statusCode: 404 });
  return product;
};

/**
 * Create a new product
 */
const createProduct = async (productData) => {
  const product = new Product(productData);
  await product.save();
  return product.toObject();
};

/**
 * Update an existing product by ID
 * @param {string} id - MongoDB ObjectId
 * @param {object} updateData - Fields to update
 */
const updateProduct = async (id, updateData) => {
  const product = await Product.findByIdAndUpdate(
    id,
    { $set: updateData },
    { new: true, runValidators: true },
  ).lean();
  if (!product) throw Object.assign(new Error('Product not found'), { statusCode: 404 });
  return product;
};

/**
 * Delete a product by ID.
 * Returns the deleted document so the caller can clean up Cloudinary if needed.
 * @param {string} id - MongoDB ObjectId
 */
const deleteProduct = async (id) => {
  const product = await Product.findByIdAndDelete(id).lean();
  if (!product) throw Object.assign(new Error('Product not found'), { statusCode: 404 });
  return product;
};

/**
 * Toggle the inStock status of a product
 * @param {string} id - MongoDB ObjectId
 */
const toggleProductStock = async (id) => {
  const product = await Product.findById(id);
  if (!product) throw Object.assign(new Error('Product not found'), { statusCode: 404 });
  product.inStock = !product.inStock;
  await product.save();
  return product.toObject();
};

/**
 * Get a single product by ID
 */
const getProductById = async (id) => {
  const product = await Product.findById(id).populate('relatedProducts', 'name slug tagline').lean();
  if (!product) throw Object.assign(new Error('Product not found'), { statusCode: 404 });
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
