/*
// backend/src/routes/commentRoutes.js
// ============================================
const express = require('express');
const { addComment, getComments, likeComment } = require('../controllers/commentController');
const { protect, optionalAuth } = require('../middleware/auth');

const router = express.Router();

router.post('/', protect, addComment);
router.get('/:placeId', optionalAuth, getComments);
router.post('/:id/like', protect, likeComment);

module.exports = router;
*/

// backend/src/routes/commentRoutes.js
// ===================================================
const express = require('express');
const { addComment, getComments, likeComment } = require('../controllers/commentController');
const { protect, optionalAuth } = require('../middleware/auth');
const router = express.Router();

router.post('/', protect, addComment);
router.get('/:placeId', optionalAuth, getComments);
router.post('/:id/like', protect, likeComment);

module.exports = router;