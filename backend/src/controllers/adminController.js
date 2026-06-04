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

    // 7-day timeline aggregation
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 6); // Includes today and previous 6 days
    sevenDaysAgo.setHours(0, 0, 0, 0);

    const timelineData = await Inquiry.aggregate([
      {
        $match: {
          createdAt: { $gte: sevenDaysAgo },
        },
      },
      {
        $group: {
          _id: {
            $dateToString: { format: '%Y-%m-%d', date: '$createdAt' },
          },
          count: { $sum: 1 },
        },
      },
      { $sort: { _id: 1 } },
    ]);

    // Generate consecutive 7 days to fill potential holes
    const timeline = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const dateStr = d.toISOString().split('T')[0];
      const match = timelineData.find((t) => t._id === dateStr);
      timeline.push({
        date: dateStr,
        label: d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' }),
        count: match ? match.count : 0,
      });
    }

    // Fetch the 5 most recent inquiries
    const recentInquiries = await Inquiry.find()
      .sort({ createdAt: -1 })
      .limit(5)
      .lean();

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
        timeline,
        recentInquiries,
      },
      message: 'Dashboard stats fetched successfully',
    });
  } catch (err) {
    next(err);
  }
};

/**
 * GET /api/v1/admin/inquiries/export
 * Exports filtered inquiries as a CSV document
 */
const exportInquiriesCSV = async (req, res, next) => {
  try {
    const { type, status } = req.query;
    const query = {};
    if (type) query.type = type;
    if (status) query.status = status;

    const inquiries = await Inquiry.find(query).sort({ createdAt: -1 }).lean();

    // CSV Header row
    let csvContent = 'ID,Date,Type,Status,Name,Email,Phone,Custom Details\n';

    // Helper to sanitize CSV field
    const escapeCSV = (val) => {
      if (val === undefined || val === null) return '""';
      const strVal = String(val);
      return `"${strVal.replace(/"/g, '""')}"`;
    };

    inquiries.forEach((inq) => {
      const id = inq._id.toString();
      const date = inq.createdAt ? new Date(inq.createdAt).toISOString() : '';
      const typeStr = inq.type || '';
      const statusStr = inq.status || '';
      const name = inq.name || '';
      const email = inq.email || '';
      const phone = inq.phone || '';

      // Format custom fields nicely as key-value lines
      let dataDetails = '';
      if (inq.data) {
        dataDetails = Object.entries(inq.data)
          .map(([k, v]) => `${k.replace(/([A-Z])/g, ' $1').trim()}: ${v}`)
          .join('\n');
      }

      csvContent += `${escapeCSV(id)},${escapeCSV(date)},${escapeCSV(typeStr)},${escapeCSV(statusStr)},${escapeCSV(name)},${escapeCSV(email)},${escapeCSV(phone)},${escapeCSV(dataDetails)}\n`;
    });

    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', 'attachment; filename=inquiries-export.csv');
    return res.status(200).send(csvContent);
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
  exportInquiriesCSV,
};
