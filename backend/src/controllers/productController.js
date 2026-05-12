const productService = require('../services/productService');

/**
 * GET /api/v1/products
 */
const getProducts = async (req, res, next) => {
  try {
    const { category, search, page, limit } = req.query;
    const result = await productService.getAllProducts({
      category,
      search,
      page: Number(page) || 1,
      limit: Number(limit) || 20,
    });
    res.json({ success: true, ...result, message: 'Products fetched successfully' });
  } catch (err) {
    next(err);
  }
};

/**
 * GET /api/v1/products/:slug
 */
const getProduct = async (req, res, next) => {
  try {
    const data = await productService.getProductBySlug(req.params.slug);
    res.json({ success: true, data, message: 'Product fetched successfully' });
  } catch (err) {
    next(err);
  }
};

/**
 * POST /api/v1/products (admin)
 */
const createProduct = async (req, res, next) => {
  try {
    const data = await productService.createProduct(req.body);
    res.status(201).json({ success: true, data, message: 'Product created successfully' });
  } catch (err) {
    next(err);
  }
};

module.exports = { getProducts, getProduct, createProduct };
