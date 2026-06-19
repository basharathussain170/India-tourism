/*
// backend/src/controllers/userController.js
// ============================================
const User = require('../models/User');
const Comment = require('../models/Comment');
const { Like, Favorite } = require('../models/Like');

exports.getUserProfile = async (req, res) => {
  try {
    const user = await User.findById(req.params.id || req.user.id);
    
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }
    
    // Get user's places if host
    let places = [];
    if (user.role === 'host') {
      places = await TouristPlace.find({ host: user._id });
    }
    
    // Get favorites
    const favorites = await Favorite.find({ user: user._id })
      .populate('place');
    
    // Get liked places
    const likes = await Like.find({ user: user._id })
      .populate('place');
    
    // Get comment history
    const comments = await Comment.find({ user: user._id })
      .populate('place', 'name images')
      .sort({ createdAt: -1 })
      .limit(20);
    
    res.status(200).json({
      success: true,
      data: {
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          role: user.role,
          avatar: user.avatar,
          location: user.location
        },
        places,
        favorites: favorites.map(f => f.place),
        likedPlaces: likes.map(l => l.place),
        comments
      }
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

exports.updateProfile = async (req, res) => {
  try {
    const { name, avatar, location } = req.body;
    
    const user = await User.findByIdAndUpdate(
      req.user.id,
      { name, avatar, location },
      { new: true, runValidators: true }
    );
    
    res.status(200).json({
      success: true,
      data: user
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};
*/


// backend/src/controllers/userController.js
// ===================================================
const User = require('../models/User');
const TouristPlace = require('../models/TouristPlace');
const Comment = require('../models/Comment');
const { Like, Favorite } = require('../models/Like');

exports.getUserProfile = async (req, res) => {
  try {
    const user = await User.findById(req.params.id || req.user.id);
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }
    let places = [];
    if (user.role === 'host') {
      places = await TouristPlace.find({ host: user._id });
    }
    const favorites = await Favorite.find({ user: user._id }).populate('place');
    const likes = await Like.find({ user: user._id }).populate('place');
    const comments = await Comment.find({ user: user._id }).populate('place', 'name images').sort({ createdAt: -1 }).limit(20);
    res.status(200).json({
      success: true,
      data: {
        user: { id: user._id, name: user.name, email: user.email, role: user.role, avatar: user.avatar, location: user.location },
        places,
        favorites: favorites.map(f => f.place),
        likedPlaces: likes.map(l => l.place),
        comments
      }
    });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

exports.updateProfile = async (req, res) => {
  try {
    const { name, avatar, location } = req.body;
    const user = await User.findByIdAndUpdate(req.user.id, { name, avatar, location }, { new: true, runValidators: true });
    res.status(200).json({ success: true, data: user });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

