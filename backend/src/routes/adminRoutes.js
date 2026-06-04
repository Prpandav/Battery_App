const express = require('express');
const { protect, adminOnly } = require('../middleware/authMiddleware');
const {
  getDashboardStats,
  getInquiries,
  getInquiry,
  updateInquiryStatus,
  updateProduct,
  deleteProduct,
  toggleProductStock,
  exportInquiriesCSV,
} = require('../controllers/adminController');

const router = express.Router();

// All routes in this file require a valid JWT + admin role
router.use(protect, adminOnly);

// ─── Dashboard ─────────────────────────────────────────────────────────────────
router.get('/stats', getDashboardStats);

// ─── Inquiry Management ────────────────────────────────────────────────────────
router.get('/inquiries', getInquiries);
router.get('/inquiries/export', exportInquiriesCSV);
router.get('/inquiries/:id', getInquiry);

router.patch('/inquiries/:id/status', updateInquiryStatus);

// ─── Product Management ────────────────────────────────────────────────────────
// (POST / and POST /upload-image are already on productRoutes with auth)
router.put('/products/:id', updateProduct);
router.delete('/products/:id', deleteProduct);
router.patch('/products/:id/stock', toggleProductStock);

module.exports = router;
