"use strict";

const mongoose = require("mongoose");
const { INQUIRY_TYPES, INQUIRY_STATUSES } = require("../constants");
const { emailRegex } = require("../utils/validators");

const inquirySchema = new mongoose.Schema(
  {
    type: {
      type: String,
      required: true,
      enum: INQUIRY_TYPES,
    },
    name: {
      type: String,
      required: true,
      trim: true,
      maxlength: 120,
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      lowercase: true,
      trim: true,
      maxlength: 254,
      validate: {
        validator: (v) => emailRegex.test(v),
        message: (props) => `${props.value} is not a valid email address!`,
      },
    },
    phone: {
      type: String,
      trim: true,
      maxlength: 30,
    },
    data: {
      type: mongoose.Schema.Types.Mixed,
      required: true,
    },
    status: {
      type: String,
      enum: INQUIRY_STATUSES,
      default: "new",
    },
  },
  { timestamps: true },
);

inquirySchema.index({ type: 1, status: 1 });
inquirySchema.index({ createdAt: -1 });
inquirySchema.index({ type: 1, status: 1, createdAt: -1 });
inquirySchema.index({ email: 1 });

module.exports = mongoose.model("Inquiry", inquirySchema);
