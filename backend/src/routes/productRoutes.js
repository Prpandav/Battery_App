const express = require('express');
const { getProducts, getProduct, createProduct } = require('../controllers/productController');

const router = express.Router();

router.get('/', getProducts);
router.get('/:slug', getProduct);
router.post('/', createProduct); // TODO: add admin auth middleware

module.exports = router;
