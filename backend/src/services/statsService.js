"use strict";

const Product = require("../models/Product");
const Inquiry = require("../models/Inquiry");
const { TIMEZONE } = require("../constants");

const formatIstDateKey = (date) =>
  new Intl.DateTimeFormat("en-CA", {
    timeZone: TIMEZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(date);

const formatIstLabel = (date) =>
  new Intl.DateTimeFormat("en-US", {
    timeZone: TIMEZONE,
    weekday: "short",
    month: "short",
    day: "numeric",
  }).format(date);

/**
 * Compute dashboard aggregates using 2 $facet pipelines with consistent Asia/Kolkata date buckets.
 */
const getDashboardStats = async () => {
  const now = new Date();
  const days = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date(now.getTime() - i * 24 * 60 * 60 * 1000);
    days.push({
      date: formatIstDateKey(d),
      label: formatIstLabel(d),
    });
  }

  // Start of 6 days ago at 00:00:00 IST (+05:30)
  const sevenDaysAgoIst = new Date(`${days[0].date}T00:00:00+05:30`);

  const [productAgg, inquiryAgg] = await Promise.all([
    Product.aggregate([
      {
        $facet: {
          totals: [
            {
              $group: {
                _id: null,
                total: { $sum: 1 },
                outOfStock: {
                  $sum: { $cond: [{ $eq: ["$inStock", false] }, 1, 0] },
                },
              },
            },
          ],
          byCategory: [{ $group: { _id: "$category", count: { $sum: 1 } } }],
        },
      },
    ]),
    Inquiry.aggregate([
      {
        $facet: {
          totals: [
            {
              $group: {
                _id: null,
                total: { $sum: 1 },
                new: { $sum: { $cond: [{ $eq: ["$status", "new"] }, 1, 0] } },
                inProgress: {
                  $sum: { $cond: [{ $eq: ["$status", "in-progress"] }, 1, 0] },
                },
                resolved: {
                  $sum: { $cond: [{ $eq: ["$status", "resolved"] }, 1, 0] },
                },
              },
            },
          ],
          byType: [{ $group: { _id: "$type", count: { $sum: 1 } } }],
          timeline: [
            { $match: { createdAt: { $gte: sevenDaysAgoIst } } },
            {
              $group: {
                _id: {
                  $dateToString: {
                    format: "%Y-%m-%d",
                    date: "$createdAt",
                    timezone: TIMEZONE,
                  },
                },
                count: { $sum: 1 },
              },
            },
            { $sort: { _id: 1 } },
          ],
          recentInquiries: [
            { $sort: { createdAt: -1 } },
            { $limit: 5 },
          ],
        },
      },
    ]),
  ]);

  const prodResult = productAgg[0] || {};
  const prodTotals = prodResult.totals?.[0] || { total: 0, outOfStock: 0 };
  const byCategory = (prodResult.byCategory || []).reduce((acc, { _id, count }) => {
    acc[_id] = count;
    return acc;
  }, {});

  const inqResult = inquiryAgg[0] || {};
  const inqTotals = inqResult.totals?.[0] || {
    total: 0,
    new: 0,
    inProgress: 0,
    resolved: 0,
  };
  const byType = (inqResult.byType || []).reduce((acc, { _id, count }) => {
    acc[_id] = count;
    return acc;
  }, {});

  const timelineMap = new Map(
    (inqResult.timeline || []).map((item) => [item._id, item.count]),
  );
  const timeline = days.map(({ date, label }) => ({
    date,
    label,
    count: timelineMap.get(date) || 0,
  }));

  return {
    products: {
      total: prodTotals.total,
      outOfStock: prodTotals.outOfStock,
      byCategory,
    },
    inquiries: {
      total: inqTotals.total,
      new: inqTotals.new,
      inProgress: inqTotals.inProgress,
      resolved: inqTotals.resolved,
      byType,
    },
    timeline,
    recentInquiries: inqResult.recentInquiries || [],
  };
};

module.exports = { getDashboardStats };
