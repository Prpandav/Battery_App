const express = require('express');
const { login, logout, getMe, setup } = require('../controllers/authController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

// Public routes
router.post('/login', login);
router.post('/logout', logout);
router.post('/setup', setup); // one-time first-admin creation

// Protected routes
router.get('/me', protect, getMe);

module.exports = router;
