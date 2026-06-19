// backend/src/middleware/uploadMiddleware.js
const multer = require('multer');
const path = require('path');
// const fs = require('fs');

// // Create uploads directory if not exists
// const uploadDir = 'uploads/tourist-places';
// if (!fs.existsSync(uploadDir)) {
//   fs.mkdirSync(uploadDir, { recursive: true });
// }

// // Storage configuration
// const storage = multer.diskStorage({
//   destination: function (req, file, cb) {
//     cb(null, uploadDir);
//   },
//   filename: function (req, file, cb) {
//     const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
//     cb(null, 'place-' + uniqueSuffix + path.extname(file.originalname));
//   }
// });



// File filter - only images
// const fileFilter = (req, file, cb) => {
//   const allowedTypes = /jpeg|jpg|png|gif|webp/;
//   const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
//   const mimetype = allowedTypes.test(file.mimetype);

//   if (mimetype && extname) {
//     return cb(null, true);
//   } else {
//     cb(new Error('Only image files are allowed!'));
//   }
// };

const fileFilter = (req, file, cb) => {
  console.log("inside filefilter")
  const allowedTypes = ["image/jpeg", "image/jpg", "image/png", "image/gif","image/avif"];
  if (allowedTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(
      new ErrorResponse(
        "Only image file with extension .jpg, .jpeg, .avif, .png, .gif are allowed",
        400,
      ),
      false,
    );
  }
};

// // Upload configuration
// const upload = multer({
//   storage: storage,
//   limits: {
//     fileSize: 5 * 1024 * 1024, // 5MB max file size
//   },
//   fileFilter: fileFilter
// });
// module.exports = upload;

const myStorage=multer.memoryStorage();
const upload = multer({
  storage: myStorage,
  limits: {
    fileSize: 5 * 1024 * 1024, // 5MB max file size
  },
  fileFilter: fileFilter
});

module.exports = upload;