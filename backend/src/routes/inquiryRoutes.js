const express = require('express');
const { submitContact, submitPartner, submitCustomBuild } = require('../controllers/inquiryController');

const router = express.Router();

router.post('/contact', submitContact);
router.post('/partner', submitPartner);
router.post('/custom-build', submitCustomBuild);

module.exports = router;
