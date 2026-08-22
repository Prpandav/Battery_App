const express = require('express');
const { submitContact, submitPartner, submitCustomBuild } = require('../controllers/inquiryController');

const router = express.Router();

// Rate limiting for inquiry routes is applied globally in server.js via:
//   app.use("/api/v1", inquiryRateLimiter, inquiryRoutes)
// Do NOT apply inquiryRateLimiter here again — it would run twice per request.
router.post('/contact', submitContact);
router.post('/partner', submitPartner);
router.post('/custom-build', submitCustomBuild);

module.exports = router;
