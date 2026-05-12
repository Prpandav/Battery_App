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
  if (!product) throw new Error('Product not found');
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

module.exports = { getAllProducts, getProductBySlug, createProduct };
