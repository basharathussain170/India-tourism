/*
// ============================================
// backend/src/controllers/likeController.js
// ============================================
const { Like } = require('../models/Like');
const TouristPlace = require('../models/TouristPlace');

exports.toggleLike = async (req, res) => {
  try {
    const existingLike = await Like.findOne({
      user: req.user.id,
      place: req.params.placeId
    });
    
    if (existingLike) {
      await existingLike.deleteOne();
      return res.status(200).json({
        success: true,
        message: 'Like removed',
        liked: false
      });
    }
    
    const like = await Like.create({
      user: req.user.id,
      place: req.params.placeId
    });
    
    res.status(201).json({
      success: true,
      message: 'Place liked',
      liked: true,
      data: like
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

exports.getLikes = async (req, res) => {
  try {
    const likes = await Like.find({ place: req.params.placeId })
      .populate('user', 'name avatar');
    
    res.status(200).json({
      success: true,
      count: likes.length,
      data: likes
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};     

*/


// backend/src/controllers/likeController.js
// ===================================================
const { Like } = require('../models/Like');

exports.toggleLike = async (req, res) => {
  try {
    const existingLike = await Like.findOne({ user: req.user.id, place: req.params.placeId });
    if (existingLike) {
      await existingLike.deleteOne();
      return res.status(200).json({ success: true, message: 'Like removed', liked: false });
    }
    const like = await Like.create({ user: req.user.id, place: req.params.placeId });
    res.status(201).json({ success: true, message: 'Place liked', liked: true, data: like });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

exports.getLikes = async (req, res) => {
  try {
    const likes = await Like.find({ place: req.params.placeId }).populate('user', 'name avatar');
    res.status(200).json({ success: true, count: likes.length, data: likes });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};