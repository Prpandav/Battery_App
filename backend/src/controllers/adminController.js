const productService = require('../services/productService');
const inquiryService = require('../services/inquiryService');
const { deleteImage } = require('../utils/cloudinary');
const Product = require('../models/Product');
const Inquiry = require('../models/Inquiry');

// ─── Dashboard Stats ───────────────────────────────────────────────────────────

/**
 * GET /api/v1/admin/stats
 * Returns aggregate counts for the dashboard overview cards.
 */
const getDashboardStats = async (req, res, next) => {
  try {
    const [
      totalProducts,
      totalInquiries,
      newInquiries,
      inProgressInquiries,
      resolvedInquiries,
      outOfStockProducts,
    ] = await Promise.all([
      Product.countDocuments(),
      Inquiry.countDocuments(),
      Inquiry.countDocuments({ status: 'new' }),
      Inquiry.countDocuments({ status: 'in-progress' }),
      Inquiry.countDocuments({ status: 'resolved' }),
      Product.countDocuments({ inStock: false }),
    ]);

    // Inquiry breakdown by type
    const inquiryByType = await Inquiry.aggregate([
      { $group: { _id: '$type', count: { $sum: 1 } } },
    ]);

    // Product breakdown by category
    const productByCategory = await Product.aggregate([
      { $group: { _id: '$category', count: { $sum: 1 } } },
    ]);

    res.json({
      success: true,
      data: {
        products: {
          total: totalProducts,
          outOfStock: outOfStockProducts,
          byCategory: productByCategory.reduce((acc, { _id, count }) => {
            acc[_id] = count;
            return acc;
          }, {}),
        },
        inquiries: {
          total: totalInquiries,
          new: newInquiries,
          inProgress: inProgressInquiries,
          resolved: resolvedInquiries,
          byType: inquiryByType.reduce((acc, { _id, count }) => {
            acc[_id] = count;
            return acc;
          }, {}),
        },
      },
      message: 'Dashboard stats fetched successfully',
    });
  } catch (err) {
    next(err);
  }
};

// ─── Inquiry Management ────────────────────────────────────────────────────────

/**
 * GET /api/v1/admin/inquiries
 * Supports query params: type, status, page, limit
 */
const getInquiries = async (req, res, next) => {
  try {
    const { type, status, page, limit } = req.query;
    const result = await inquiryService.getAllInquiries({
      type,
      status,
      page: Number(page) || 1,
      limit: Number(limit) || 20,
    });
    res.json({ success: true, ...result, message: 'Inquiries fetched successfully' });
  } catch (err) {
    next(err);
  }
};

/**
 * GET /api/v1/admin/inquiries/:id
 */
const getInquiry = async (req, res, next) => {
  try {
    const data = await inquiryService.getInquiryById(req.params.id);
    res.json({ success: true, data, message: 'Inquiry fetched successfully' });
  } catch (err) {
    next(err);
  }
};

/**
 * PATCH /api/v1/admin/inquiries/:id/status
 * Body: { status: 'new' | 'in-progress' | 'resolved' }
 */
const updateInquiryStatus = async (req, res, next) => {
  try {
    const { status } = req.body;
    if (!status) {
      return res.status(400).json({ success: false, message: 'status field is required' });
    }
    const data = await inquiryService.updateInquiryStatus(req.params.id, status);
    res.json({ success: true, data, message: 'Inquiry status updated successfully' });
  } catch (err) {
    next(err);
  }
};

// ─── Product Management ────────────────────────────────────────────────────────

/**
 * PUT /api/v1/admin/products/:id
 * Full or partial update — only provided fields are changed via $set
 */
const updateProduct = async (req, res, next) => {
  try {
    const data = await productService.updateProduct(req.params.id, req.body);
    res.json({ success: true, data, message: 'Product updated successfully' });
  } catch (err) {
    next(err);
  }
};

/**
 * DELETE /api/v1/admin/products/:id
 * Deletes the DB document and removes the associated Cloudinary image if present.
 */
const deleteProduct = async (req, res, next) => {
  try {
    const deleted = await productService.deleteProduct(req.params.id);

    // Best-effort Cloudinary cleanup — don't fail the request if this errors
    if (deleted.imageUrl) {
      try {
        // Extract publicId from the Cloudinary URL
        // e.g. https://res.cloudinary.com/<cloud>/image/upload/v123/dev_lithium/products/abc123.jpg
        const urlParts = deleted.imageUrl.split('/');
        const uploadIdx = urlParts.indexOf('upload');
        if (uploadIdx !== -1) {
          // Skip the version segment (v123) if present
          const afterUpload = urlParts.slice(uploadIdx + 1);
          const versionPattern = /^v\d+$/;
          const publicIdParts = versionPattern.test(afterUpload[0])
            ? afterUpload.slice(1)
            : afterUpload;
          const publicId = publicIdParts.join('/').replace(/\.[^/.]+$/, ''); // strip extension
          await deleteImage(publicId);
        }
      } catch (cloudErr) {
        console.warn('[WARN] Cloudinary cleanup failed for deleted product:', cloudErr.message);
      }
    }

    res.json({ success: true, data: null, message: 'Product deleted successfully' });
  } catch (err) {
    next(err);
  }
};

/**
 * PATCH /api/v1/admin/products/:id/stock
 * Toggles the inStock boolean
 */
const toggleProductStock = async (req, res, next) => {
  try {
    const data = await productService.toggleProductStock(req.params.id);
    res.json({
      success: true,
      data,
      message: `Product marked as ${data.inStock ? 'in stock' : 'out of stock'}`,
    });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  getDashboardStats,
  getInquiries,
  getInquiry,
  updateInquiryStatus,
  updateProduct,
  deleteProduct,
  toggleProductStock,
};
