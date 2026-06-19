// backend/src/models/TouristPlace.js
const mongoose = require('mongoose');

const touristPlaceSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Place name is required'],
    trim: true
  },
  state: {
    type: String,
    required: [true, 'State is required']
  },
  district: {
    type: String,
    required: [true, 'District is required']
  },
  location: {
    lat: {
      type: Number,
      required: true
    },
    lng: {
      type: Number,
      required: true
    }
  },
  images: [{
    type: String,
    required: true
  }],
  description: {
    type: String,
    required: [true, 'Description is required'],
    minlength: 50
  },
  host: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  averageRating: {
    type: Number,
    default: 0,
    min: 0,
    max: 5
  },
  totalRatings: {
    type: Number,
    default: 0
  },
  likesCount: {
    type: Number,
    default: 0
  },
  commentsCount: {
    type: Number,
    default: 0
  },
  favoritesCount: {
    type: Number,
    default: 0
  }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Virtual for comments
touristPlaceSchema.virtual('comments', {
  ref: 'Comment',
  localField: '_id',
  foreignField: 'place'
});

// Index for location-based queries
touristPlaceSchema.index({ location: '2dsphere' });
touristPlaceSchema.index({ state: 1, district: 1 });

module.exports = mongoose.model('TouristPlace', touristPlaceSchema);