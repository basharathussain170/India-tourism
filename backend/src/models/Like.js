// backend/src/models/Like.js
const mongoose = require('mongoose');

const likeSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  place: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'TouristPlace',
    required: true
  }
}, {
  timestamps: true
});

// Ensure one like per user per place
likeSchema.index({ user: 1, place: 1 }, { unique: true });

// Update place likes count
likeSchema.post('save', async function() {
  const TouristPlace = mongoose.model('TouristPlace');
  const Like = mongoose.model('Like');
  const likesCount = await Like.countDocuments({ place: this.place });
  await TouristPlace.findByIdAndUpdate(this.place, { likesCount });
});

likeSchema.post('remove', async function() {
  const TouristPlace = mongoose.model('TouristPlace');
  const Like = mongoose.model('Like');
  const likesCount = await Like.countDocuments({ place: this.place });
  await TouristPlace.findByIdAndUpdate(this.place, { likesCount });
});

const Like = mongoose.model('Like', likeSchema);

// backend/src/models/Favorite.js
const favoriteSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  place: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'TouristPlace',
    required: true
  }
}, {
  timestamps: true
});

// Ensure one favorite per user per place
favoriteSchema.index({ user: 1, place: 1 }, { unique: true });

// Update place favorites count
favoriteSchema.post('save', async function() {
  const TouristPlace = mongoose.model('TouristPlace');
  const Favorite = mongoose.model('Favorite');
  const favoritesCount = await Favorite.countDocuments({ place: this.place });
  await TouristPlace.findByIdAndUpdate(this.place, { favoritesCount });
});

favoriteSchema.post('remove', async function() {
  const TouristPlace = mongoose.model('TouristPlace');
  const Favorite = mongoose.model('Favorite');
  const favoritesCount = await Favorite.countDocuments({ place: this.place });
  await TouristPlace.findByIdAndUpdate(this.place, { favoritesCount });
});

const Favorite = mongoose.model('Favorite', favoriteSchema);

module.exports = { Like, Favorite };