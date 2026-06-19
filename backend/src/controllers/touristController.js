// backend/src/controllers/touristController.js
const TouristPlace = require("../models/TouristPlace");
const { getDataURL, uploadImage } = require("../utils/cloudinary.util.js");
const { calculateDistance } = require("../utils/distanceCalculator");

exports.getAllPlaces = async (req, res) => {
  try {
    const {
      state,
      district,
      search,
      sort,
      lat,
      lng,
      limit = 20,
      page = 1,
    } = req.query;

    let query = {};

    // Filter by state
    if (state) query.state = state;

    // Filter by district
    if (district) query.district = district;

    // Search by name, state, or district
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: "i" } },
        { state: { $regex: search, $options: "i" } },
        { district: { $regex: search, $options: "i" } },
      ];
    }

    // Build query
    let places = await TouristPlace.find(query)
      .populate("host", "name avatar")
      .skip((page - 1) * limit)
      .limit(parseInt(limit));

    // Calculate distance if user location provided
    if (lat && lng) {
      places = places.map((place) => {
        const distance = calculateDistance(
          parseFloat(lat),
          parseFloat(lng),
          place.location.lat,
          place.location.lng,
        );
        return {
          ...place.toObject(),
          distance: Math.round(distance),
        };
      });
    }

    // Sort results
    if (sort === "distance" && lat && lng) {
      places.sort((a, b) => a.distance - b.distance);
    } else if (sort === "rating") {
      places.sort((a, b) => b.averageRating - a.averageRating);
    } else if (sort === "popularity") {
      places.sort((a, b) => b.likesCount - a.likesCount);
    } else if (sort === "newest") {
      places.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    }

    const total = await TouristPlace.countDocuments(query);

    res.status(200).json({
      success: true,
      count: places.length,
      total,
      page: parseInt(page),
      pages: Math.ceil(total / limit),
      data: places,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Get single tourist place
// @route   GET /api/places/:id
// @access  Public
exports.getPlace = async (req, res) => {
  try {
    const place = await TouristPlace.findById(req.params.id)
      .populate("host", "name email avatar")
      .populate({
        path: "comments",
        populate: { path: "user", select: "name avatar" },
        options: { sort: { createdAt: -1 } },
      });

    if (!place) {
      return res.status(404).json({
        success: false,
        message: "Tourist place not found",
      });
    }

    res.status(200).json({
      success: true,
      data: place,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};


exports.createPlace = async (req, res) => {
  try {
    req.body.host = req.user.id;

    console.log("inside the creatplace")
    console.log("req.body",req.body)
    // Handle uploaded files
    console.log("req.file",req?.file)
    console.log("req.files.length",req?.file?.length)
    if (req?.files && req.files.length > 0) {
      console.log("inside the  req.files")
      let imageUrl = [];
      for (const file of req?.files) {
        let dataURL = getDataURL(file.buffer, file.mimetype);
        console.log("data url",dataURL)

        let uploadedImage = await uploadImage(dataURL);

        if (uploadedImage) {
          imageUrl.push(uploadedImage.secure_url);
        }
      }
      console.log("image url",imageUrl)

      // const uploadedImages = req.files.map((file) => {
      //   return `${req.protocol}://${req.get("host")}/uploads/tourist-places/${file.filename}`;
      // });

      // // Combine uploaded images with URL images
      // const existingImages = req.body.images ? JSON.parse(req.body.images) : [];
      // req.body.images = [...uploadedImages, ...existingImages];

      const existingImages = req.body.images ? JSON.parse(req.body.images) : [];
      req.body.images = [...imageUrl, ...existingImages];
    }

    console.log("not excuting blog")
    const place = await TouristPlace.create(req.body);

    res.status(201).json({
      success: true,
      data: place,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Update tourist place
// @route   PUT /api/places/:id
// @access  Private (Host only - own places)
exports.updatePlace = async (req, res) => {
  try {
    let place = await TouristPlace.findById(req.params.id);

    if (!place) {
      return res.status(404).json({
        success: false,
        message: "Tourist place not found",
      });
    }

    // Check ownership
    if (place.host.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: "You can only edit your own places",
      });
    }

    place = await TouristPlace.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    res.status(200).json({
      success: true,
      data: place,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Delete tourist place
// @route   DELETE /api/places/:id
// @access  Private (Host only - own places)
exports.deletePlace = async (req, res) => {
  try {
    const place = await TouristPlace.findById(req.params.id);

    if (!place) {
      return res.status(404).json({
        success: false,
        message: "Tourist place not found",
      });
    }

    // Check ownership
    if (place.host.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: "You can only delete your own places",
      });
    }

    await place.deleteOne();

    res.status(200).json({
      success: true,
      message: "Tourist place deleted successfully",
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};
