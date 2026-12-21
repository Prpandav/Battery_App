"use strict";

const Inquiry = require("../models/Inquiry");
const { INQUIRY_STATUSES } = require("../constants");
const { clampPagination, neutralizeCsvCell } = require("../utils/validators");

/**
 * Shared filter builder for inquiry listing and CSV export.
 */
const buildInquiryFilter = ({ type, status } = {}) => {
  const query = {};
  if (type) query.type = type;
  if (status) query.status = status;
  return query;
};

/**
 * Submit any type of public inquiry (payload validated via Zod before calling).
 */
const submitInquiry = async ({ type, name, email, phone, ...rest }) => {
  const inquiry = new Inquiry({ type, name, email, phone, data: rest });
  await inquiry.save();
  return inquiry.toObject();
};

/**
 * Get paginated inquiries (admin).
 */
const getAllInquiries = async ({ type, status, page, limit }) => {
  const query = buildInquiryFilter({ type, status });
  const { page: safePage, limit: safeLimit } = clampPagination(page, limit, 20, 100);
  const skip = (safePage - 1) * safeLimit;

  const [data, total] = await Promise.all([
    Inquiry.find(query).sort({ createdAt: -1 }).skip(skip).limit(safeLimit).lean(),
    Inquiry.countDocuments(query),
  ]);

  return {
    data,
    total,
    page: safePage,
    limit: safeLimit,
    totalPages: Math.ceil(total / safeLimit),
  };
};

/**
 * Stream filtered inquiries as RFC 4180 CSV with formula-injection protection.
 */
const streamInquiriesCsv = async (res, filters = {}) => {
  const query = buildInquiryFilter(filters);
  const cursor = Inquiry.find(query).sort({ createdAt: -1 }).lean().cursor();

  res.setHeader("Content-Type", "text/csv; charset=utf-8");
  res.setHeader("Content-Disposition", 'attachment; filename="inquiries-export.csv"');
  res.write("ID,Date,Type,Status,Name,Email,Phone,Custom Details\n");

  for await (const inq of cursor) {
    const id = inq._id.toString();
    const date = inq.createdAt ? new Date(inq.createdAt).toISOString() : "";
    let dataDetails = "";
    if (inq.data && typeof inq.data === "object") {
      dataDetails = Object.entries(inq.data)
        .map(([k, v]) => {
          const label = k
            .replace(/([A-Z])/g, " $1")
            .replace(/^./, (c) => c.toUpperCase())
            .trim();
          const rawVal = String(v ?? "").replace(/\0/g, "");
          const safeVal = /^[=+\-@\t\r]/.test(rawVal) ? `'${rawVal}` : rawVal;
          return `${label}: ${safeVal}`;
        })
        .join("\n");
    }

    const row = [
      neutralizeCsvCell(id),
      neutralizeCsvCell(date),
      neutralizeCsvCell(inq.type || ""),
      neutralizeCsvCell(inq.status || ""),
      neutralizeCsvCell(inq.name || ""),
      neutralizeCsvCell(inq.email || ""),
      neutralizeCsvCell(inq.phone || ""),
      neutralizeCsvCell(dataDetails),
    ].join(",");

    res.write(`${row}\n`);
  }

  res.end();
};

/**
 * Get a single inquiry by ID (admin).
 */
const getInquiryById = async (id) => {
  const inquiry = await Inquiry.findById(id).lean();
  if (!inquiry) throw Object.assign(new Error("Inquiry not found"), { statusCode: 404 });
  return inquiry;
};

/**
 * Update the status of an inquiry (admin).
 */
const updateInquiryStatus = async (id, status) => {
  if (!INQUIRY_STATUSES.includes(status)) {
    throw Object.assign(
      new Error(`Invalid status. Must be one of: ${INQUIRY_STATUSES.join(", ")}`),
      { statusCode: 400 },
    );
  }
  const inquiry = await Inquiry.findByIdAndUpdate(
    id,
    { $set: { status } },
    { new: true, runValidators: true },
  ).lean();
  if (!inquiry) throw Object.assign(new Error("Inquiry not found"), { statusCode: 404 });
  return inquiry;
};

module.exports = {
  submitInquiry,
  getAllInquiries,
  streamInquiriesCsv,
  getInquiryById,
  updateInquiryStatus,
};
