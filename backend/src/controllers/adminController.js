"use strict";

const productService = require("../services/productService");
const inquiryService = require("../services/inquiryService");
const statsService = require("../services/statsService");
const { cleanupCloudinaryUrls } = require("../utils/cloudinary");

// ─── Dashboard Stats ──────────────────────────────────────────────────────────
const getDashboardStats = async (_req, res, next) => {
  try {
    const data = await statsService.getDashboardStats();
    return res.json({
      success: true,
      data,
      message: "Dashboard stats fetched successfully",
    });
  } catch (err) {
    next(err);
  }
};

// ─── Inquiry Management ───────────────────────────────────────────────────────
const getInquiries = async (req, res, next) => {
  try {
    const { type, status, page, limit } = req.query;
    const result = await inquiryService.getAllInquiries({ type, status, page, limit });
    return res.json({ success: true, ...result, message: "Inquiries fetched successfully" });
  } catch (err) {
    next(err);
  }
};

const getInquiry = async (req, res, next) => {
  try {
    const data = await inquiryService.getInquiryById(req.params.id);
    return res.json({ success: true, data, message: "Inquiry fetched successfully" });
  } catch (err) {
    next(err);
  }
};

const updateInquiryStatus = async (req, res, next) => {
  try {
    const data = await inquiryService.updateInquiryStatus(req.params.id, req.body.status);
    return res.json({
      success: true,
      data,
      message: "Inquiry status updated successfully",
    });
  } catch (err) {
    next(err);
  }
};

const exportInquiriesCSV = async (req, res, next) => {
  try {
    const { type, status } = req.query;
    await inquiryService.streamInquiriesCsv(res, { type, status });
  } catch (err) {
    next(err);
  }
};

// ─── Product Management ───────────────────────────────────────────────────────
const updateProduct = async (req, res, next) => {
  try {
    const { product, removedImageUrls } = await productService.updateProduct(
      req.params.id,
      req.body,
    );
    if (removedImageUrls.length > 0) {
      await cleanupCloudinaryUrls(removedImageUrls);
    }
    return res.json({
      success: true,
      data: product,
      message: "Product updated successfully",
    });
  } catch (err) {
    next(err);
  }
};

const deleteProduct = async (req, res, next) => {
  try {
    const deleted = await productService.deleteProduct(req.params.id);
    await cleanupCloudinaryUrls([deleted.imageUrl, ...(deleted.images || [])]);
    return res.json({
      success: true,
      data: null,
      message: "Product deleted successfully",
    });
  } catch (err) {
    next(err);
  }
};

const toggleProductStock = async (req, res, next) => {
  try {
    const data = await productService.toggleProductStock(req.params.id);
    return res.json({
      success: true,
      data,
      message: `Product marked as ${data.inStock ? "in stock" : "out of stock"}`,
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
  exportInquiriesCSV,
  updateProduct,
  deleteProduct,
  toggleProductStock,
};
