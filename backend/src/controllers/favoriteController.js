/*
// backend/src/controllers/favoriteController.js
// ============================================
const { Favorite } = require('../models/Like');

exports.toggleFavorite = async (req, res) => {
  try {
    const existingFavorite = await Favorite.findOne({
      user: req.user.id,
      place: req.params.placeId
    });
    
    if (existingFavorite) {
      await existingFavorite.deleteOne();
      return res.status(200).json({
        success: true,
        message: 'Removed from favorites',
        favorited: false
      });
    }
    
    const favorite = await Favorite.create({
      user: req.user.id,
      place: req.params.placeId
    });
    
    res.status(201).json({
      success: true,
      message: 'Added to favorites',
      favorited: true,
      data: favorite
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

exports.getUserFavorites = async (req, res) => {
  try {
    const favorites = await Favorite.find({ user: req.user.id })
      .populate({
        path: 'place',
        populate: { path: 'host', select: 'name avatar' }
      })
      .sort({ createdAt: -1 });
    
    res.status(200).json({
      success: true,
      count: favorites.length,
      data: favorites.map(fav => fav.place)
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};
*/

// backend/src/controllers/favoriteController.js
// ===================================================
const { Favorite } = require('../models/Like');

exports.toggleFavorite = async (req, res) => {
  try {
    const existingFavorite = await Favorite.findOne({ user: req.user.id, place: req.params.placeId });
    if (existingFavorite) {
      await existingFavorite.deleteOne();
      return res.status(200).json({ success: true, message: 'Removed from favorites', favorited: false });
    }
    const favorite = await Favorite.create({ user: req.user.id, place: req.params.placeId });
    res.status(201).json({ success: true, message: 'Added to favorites', favorited: true, data: favorite });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

exports.getUserFavorites = async (req, res) => {
  try {
    const favorites = await Favorite.find({ user: req.user.id }).populate({ path: 'place', populate: { path: 'host', select: 'name avatar' } }).sort({ createdAt: -1 });
    res.status(200).json({ success: true, count: favorites.length, data: favorites.map(fav => fav.place) });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};