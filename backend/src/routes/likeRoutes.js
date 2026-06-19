/*
// backend/src/routes/likeRoutes.js
// ============================================
const express = require('express');
const { toggleLike, getLikes } = require('../controllers/likeController');
const { protect, optionalAuth } = require('../middleware/auth');

const router = express.Router();

router.post('/:placeId', protect, toggleLike);
router.get('/:placeId', optionalAuth, getLikes);

module.exports = router;
*/

// backend/src/routes/likeRoutes.js
// ===================================================
const express = require('express');
const { toggleLike, getLikes } = require('../controllers/likeController');
const { protect, optionalAuth } = require('../middleware/auth');
const router = express.Router();

router.post('/:placeId', protect, toggleLike);
router.get('/:placeId', optionalAuth, getLikes);

module.exports = router;