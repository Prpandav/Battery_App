const express = require('express');
const { getProducts, getProduct, getProductById, createProduct, uploadProductImage } = require('../controllers/productController');
const upload = require('../middleware/upload');
const { protect, adminOnly } = require('../middleware/authMiddleware');

const router = express.Router();

// ─── Public routes ─────────────────────────────────────────────────────────────
router.get('/', getProducts);
router.get('/id/:id', getProductById);
router.get('/:slug', getProduct);

// ─── Admin-only routes ─────────────────────────────────────────────────────────
router.post('/upload-image', protect, adminOnly, upload.single('image'), uploadProductImage);
router.post('/', protect, adminOnly, createProduct);

module.exports = router;
