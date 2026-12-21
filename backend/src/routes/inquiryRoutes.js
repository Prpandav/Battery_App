"use strict";

const express = require("express");
const {
  submitContact,
  submitPartner,
  submitCustomBuild,
} = require("../controllers/inquiryController");
const validate = require("../middleware/validate");
const {
  contactInquirySchema,
  partnerInquirySchema,
  customBuildInquirySchema,
} = require("../utils/validators");

const router = express.Router();

// inquiryRateLimiter is mounted in server.js before this router.
router.post("/contact", validate(contactInquirySchema), submitContact);
router.post("/partner", validate(partnerInquirySchema), submitPartner);
router.post("/custom-build", validate(customBuildInquirySchema), submitCustomBuild);

module.exports = router;
