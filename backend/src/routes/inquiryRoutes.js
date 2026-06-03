const express = require('express');
const { submitContact, submitPartner, submitCustomBuild } = require('../controllers/inquiryController');
const { inquiryRateLimiter } = require('../middleware/rateLimiter');

const router = express.Router();

router.post('/contact', inquiryRateLimiter, submitContact);
router.post('/partner', inquiryRateLimiter, submitPartner);
router.post('/custom-build', inquiryRateLimiter, submitCustomBuild);

module.exports = router;
