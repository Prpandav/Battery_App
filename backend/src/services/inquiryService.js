const Inquiry = require('../models/Inquiry');

/**
 * Submit any type of inquiry
 */
const submitInquiry = async ({ type, name, email, phone, ...rest }) => {
  const inquiry = new Inquiry({ type, name, email, phone, data: rest });
  await inquiry.save();
  return inquiry.toObject();
};

/**
 * Get all inquiries (admin)
 */
const getAllInquiries = async ({ type, status, page = 1, limit = 20 }) => {
  const query = {};
  if (type) query.type = type;
  if (status) query.status = status;

  const skip = (page - 1) * limit;
  const [data, total] = await Promise.all([
    Inquiry.find(query).sort({ createdAt: -1 }).skip(skip).limit(limit).lean(),
    Inquiry.countDocuments(query),
  ]);

  return { data, total, page, limit, totalPages: Math.ceil(total / limit) };
};

module.exports = { submitInquiry, getAllInquiries };
