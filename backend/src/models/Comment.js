// backend/src/models/Comment.js
const mongoose = require('mongoose');

const commentSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  place: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'TouristPlace',
    required: true
  },
  text: {
    type: String,
    required: [true, 'Comment text is required'],
    trim: true,
    maxlength: 1000
  },
  rating: {
    type: Number,
    min: 1,
    max: 5
  },
  likes: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }]
}, {
  timestamps: true
});

// Update place rating and comment count after save
commentSchema.post('save', async function() {
  const TouristPlace = mongoose.model('TouristPlace');
  const Comment = mongoose.model('Comment');
  
  // Update comments count
  const commentsCount = await Comment.countDocuments({ place: this.place });
  
  // Calculate average rating
  const comments = await Comment.find({ place: this.place, rating: { $exists: true } });
  const totalRating = comments.reduce((sum, comment) => sum + (comment.rating || 0), 0);
  const averageRating = comments.length > 0 ? totalRating / comments.length : 0;
  
  await TouristPlace.findByIdAndUpdate(this.place, {
    commentsCount,
    averageRating,
    totalRatings: comments.length
  });
});

module.exports = mongoose.model('Comment', commentSchema);