// backend/src/controllers/commentController.js
const Comment = require('../models/Comment');
const TouristPlace = require('../models/TouristPlace');

// @desc    Add comment to place
// @route   POST /api/comments
// @access  Private
exports.addComment = async (req, res) => {
  try {
    const { place, text, rating } = req.body;
    
    const placeExists = await TouristPlace.findById(place);
    if (!placeExists) {
      return res.status(404).json({
        success: false,
        message: 'Tourist place not found'
      });
    }
    
    const comment = await Comment.create({
      user: req.user.id,
      place,
      text,
      rating
    });
    
    await comment.populate('user', 'name avatar');
    
    res.status(201).json({
      success: true,
      data: comment
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Get comments for a place
// @route   GET /api/comments/:placeId
// @access  Public
exports.getComments = async (req, res) => {
  try {
    const comments = await Comment.find({ place: req.params.placeId })
      .populate('user', 'name avatar')
      .sort({ createdAt: -1 });
    
    res.status(200).json({
      success: true,
      count: comments.length,
      data: comments
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Like a comment
// @route   POST /api/comments/:id/like
// @access  Private
exports.likeComment = async (req, res) => {
  try {
    const comment = await Comment.findById(req.params.id);
    
    if (!comment) {
      return res.status(404).json({
        success: false,
        message: 'Comment not found'
      });
    }
    
    const alreadyLiked = comment.likes.includes(req.user.id);
    
    if (alreadyLiked) {
      comment.likes = comment.likes.filter(id => id.toString() !== req.user.id);
    } else {
      comment.likes.push(req.user.id);
    }
    
    await comment.save();
    
    res.status(200).json({
      success: true,
      data: comment
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};






 