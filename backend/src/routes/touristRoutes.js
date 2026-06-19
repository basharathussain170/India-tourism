
// /*
// // backend/src/routes/touristRoutes.js
// // ============================================
// const express = require('express');
// const {
//   getAllPlaces,
//   getPlace,
//   createPlace,
//   updatePlace,
//   deletePlace
// } = require('../controllers/touristController');
// const { protect, authorize, optionalAuth } = require('../middleware/auth');

// const router = express.Router();

// router.get('/', optionalAuth, getAllPlaces);
// router.get('/:id', getPlace);
// router.post('/', protect, authorize('host'), createPlace);
// router.put('/:id', protect, authorize('host'), updatePlace);
// router.delete('/:id', protect, authorize('host'), deletePlace);

// module.exports = router;
// */

// // backend/src/routes/touristRoutes.js
// // ===================================================
// const express = require('express');
// const { getAllPlaces, getPlace, createPlace, updatePlace, deletePlace } = require('../controllers/touristController');
// const { protect, authorize, optionalAuth } = require('../middleware/auth');
// const router = express.Router();

// router.get('/', optionalAuth, getAllPlaces);
// router.get('/:id', getPlace);
// router.post('/', protect, authorize('host'), createPlace);
// router.put('/:id', protect, authorize('host'), updatePlace);
// router.delete('/:id', protect, authorize('host'), deletePlace);

// module.exports = router;


// backend/src/routes/touristRoutes.js
const express = require('express');
const {
  getAllPlaces,
  getPlace,
  createPlace,
  updatePlace,
  deletePlace
} = require('../controllers/touristController');
const { protect, authorize, optionalAuth } = require('../middleware/auth');
const upload = require('../middleware/uploadMiddleware');

const router = express.Router();

router.get('/', optionalAuth, getAllPlaces);
router.get('/:id', getPlace);

// Create place with file upload
router.post('/', protect, authorize('host'), upload.array('images', 10), createPlace);

// Update place with file upload
router.put('/:id', protect, authorize('host'), upload.array('images', 10), updatePlace);

router.delete('/:id', protect, authorize('host'), deletePlace);

// New route: Upload single image
router.post('/upload-image', protect, upload.single('image'), (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'No file uploaded'
      });
    }

    const imageUrl = `${req.protocol}://${req.get('host')}/uploads/tourist-places/${req.file.filename}`;
    
    res.status(200).json({
      success: true,
      imageUrl: imageUrl
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

module.exports = router;