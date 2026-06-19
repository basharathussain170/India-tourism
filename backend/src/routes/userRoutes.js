/*
// backend/src/routes/userRoutes.js
// ============================================
const express = require('express');
const { getUserProfile, updateProfile } = require('../controllers/userController');
const { protect, optionalAuth } = require('../middleware/auth');

const router = express.Router();

router.get('/profile/:id?', protect, getUserProfile);
router.put('/profile', protect, updateProfile);

module.exports = router;
*/

// backend/src/routes/userRoutes.js
// ===================================================
const express = require('express');
const { getUserProfile, updateProfile } = require('../controllers/userController');
const { protect } = require('../middleware/auth');
const router = express.Router();

router.get('/profile/:id?', protect, getUserProfile);
router.put('/profile', protect, updateProfile);

module.exports = router;