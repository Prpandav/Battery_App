const mongoose = require('mongoose');
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const inquirySchema = new mongoose.Schema({
  type: {
    type: String,
    required: true,
    enum: ['contact', 'partner', 'custom-build'],
  },
  name: { type: String, required: true },
  email: {
    type: String,
    required: [true, 'Email is required'],
    lowercase: true,
    trim: true,
    validate: {
      validator: (v) => emailRegex.test(v),
      message: (props) => `${props.value} is not a valid email address!`,
    },
  },
  phone: { type: String },
  data: { type: mongoose.Schema.Types.Mixed, required: true }, // flexible per type
  status: {
    type: String,
    enum: ['new', 'in-progress', 'resolved'],
    default: 'new',
  },
}, { timestamps: true });

inquirySchema.index({ type: 1, status: 1 });
inquirySchema.index({ email: 1 });

module.exports = mongoose.model('Inquiry', inquirySchema);
