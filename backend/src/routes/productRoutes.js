const express = require('express');
const { getProducts, getProduct, createProduct, uploadProductImage } = require('../controllers/productController');
const upload = require('../middleware/upload');

const router = express.Router();

router.get('/', getProducts);
router.post('/upload-image', upload.single('image'), uploadProductImage); // TODO: add admin auth middleware
router.get('/:slug', getProduct);
router.post('/', createProduct); // TODO: add admin auth middleware

module.exports = router;
