/*
// backend/src/routes/favoriteRoutes.js
// ============================================
const express = require('express');
const { toggleFavorite, getUserFavorites } = require('../controllers/favoriteController');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.post('/:placeId', protect, toggleFavorite);
router.get('/', protect, getUserFavorites);

module.exports = router;
*/

// backend/src/routes/favoriteRoutes.js
// ===================================================
const express = require('express');
const { toggleFavorite, getUserFavorites } = require('../controllers/favoriteController');
const { protect } = require('../middleware/auth');
const router = express.Router();

router.post('/:placeId', protect, toggleFavorite);
router.get('/', protect, getUserFavorites);

module.exports = router;