const inquiryService = require('../services/inquiryService');
const { emailRegex } = require('../utils/validators');

/**
 * POST /api/v1/contact
 */
const submitContact = async (req, res, next) => {
  try {
    const { name, email, phone, subject, message } = req.body;
    if (!name || !email || !subject || !message) {
      return res.status(400).json({ success: false, message: 'Required fields missing' });
    }
    if (!emailRegex.test(email)) {
      return res.status(400).json({ success: false, message: 'Invalid email format' });
    }
    await inquiryService.submitInquiry({ type: 'contact', name, email, phone, subject, message });
    res.status(201).json({ success: true, data: null, message: 'Message sent successfully' });
  } catch (err) {
    next(err);
  }
};

/**
 * POST /api/v1/partner
 */
const submitPartner = async (req, res, next) => {
  try {
    const { companyName, contactName, email, phone, annualVolume, productInterest, message } = req.body;
    if (!companyName || !contactName || !email || !phone) {
      return res.status(400).json({ success: false, message: 'Required fields missing' });
    }
    if (!emailRegex.test(email)) {
      return res.status(400).json({ success: false, message: 'Invalid email format' });
    }
    await inquiryService.submitInquiry({
      type: 'partner',
      name: contactName,
      email,
      phone,
      companyName,
      annualVolume,
      productInterest,
      message,
    });
    res.status(201).json({ success: true, data: null, message: 'Application submitted successfully' });
  } catch (err) {
    next(err);
  }
};

/**
 * POST /api/v1/custom-build
 */
const submitCustomBuild = async (req, res, next) => {
  try {
    const { name, email, phone, voltage, capacity, chemistry, application, quantity, additionalRequirements } = req.body;
    if (!name || !email || !voltage || !capacity || !application) {
      return res.status(400).json({ success: false, message: 'Required fields missing' });
    }
    if (!emailRegex.test(email)) {
      return res.status(400).json({ success: false, message: 'Invalid email format' });
    }
    await inquiryService.submitInquiry({
      type: 'custom-build',
      name,
      email,
      phone,
      voltage,
      capacity,
      chemistry,
      application,
      quantity,
      additionalRequirements,
    });
    res.status(201).json({ success: true, data: null, message: 'Specification submitted successfully' });
  } catch (err) {
    next(err);
  }
};

module.exports = { submitContact, submitPartner, submitCustomBuild };
