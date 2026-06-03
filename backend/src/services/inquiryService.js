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

/**
 * Get a single inquiry by ID (admin)
 * @param {string} id - MongoDB ObjectId
 */
const getInquiryById = async (id) => {
  const inquiry = await Inquiry.findById(id).lean();
  if (!inquiry) throw Object.assign(new Error('Inquiry not found'), { statusCode: 404 });
  return inquiry;
};

/**
 * Update the status of an inquiry (admin)
 * @param {string} id - MongoDB ObjectId
 * @param {string} status - 'new' | 'in-progress' | 'resolved'
 */
const updateInquiryStatus = async (id, status) => {
  const allowed = ['new', 'in-progress', 'resolved'];
  if (!allowed.includes(status)) {
    throw Object.assign(
      new Error(`Invalid status. Must be one of: ${allowed.join(', ')}`),
      { statusCode: 400 },
    );
  }
  const inquiry = await Inquiry.findByIdAndUpdate(
    id,
    { $set: { status } },
    { new: true, runValidators: true },
  ).lean();
  if (!inquiry) throw Object.assign(new Error('Inquiry not found'), { statusCode: 404 });
  return inquiry;
};

module.exports = { submitInquiry, getAllInquiries, getInquiryById, updateInquiryStatus };
