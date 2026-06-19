// frontend/src/components/tourist/TouristCard.jsx
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, MapPin, Star, Navigation, Eye, Bookmark, Sparkles } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { toggleLike } from '../../services/likeService';
import { toggleFavorite } from '../../services/favoriteService';

const TouristCard = ({ place }) => {
  const { isAuthenticated } = useAuth();
  const [liked, setLiked] = useState(false);
  const [favorited, setFavorited] = useState(false);
  const [likesCount, setLikesCount] = useState(place.likesCount || 0);
  const [isHovered, setIsHovered] = useState(false);

  const handleLike = async (e) => {
    e.preventDefault();
    if (!isAuthenticated) {
      alert('Please login to like places');
      return;
    }
    
    try {
      const result = await toggleLike(place._id);
      setLiked(result.liked);
      setLikesCount(prev => result.liked ? prev + 1 : prev - 1);
    } catch (error) {
      console.error('Error liking place:', error);
    }
  };

  const handleFavorite = async (e) => {
    e.preventDefault();
    if (!isAuthenticated) {
      alert('Please login to favorite places');
      return;
    }
    
    try {
      const result = await toggleFavorite(place._id);
      setFavorited(result.favorited);
    } catch (error) {
      console.error('Error favoriting place:', error);
    }
  };

  return (
    <Link to={`/place/${place._id}`}>
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        whileHover={{ y: -12, scale: 1.02 }}
        onHoverStart={() => setIsHovered(true)}
        onHoverEnd={() => setIsHovered(false)}
        className="relative bg-white rounded-2xl shadow-xl overflow-hidden cursor-pointer group"
      >
        {/* Gradient Border Glow */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-orange-500 via-pink-500 to-purple-500 opacity-0 group-hover:opacity-20 blur-xl transition-opacity"
          animate={isHovered ? { scale: 1.1 } : { scale: 1 }}
        />
        
        {/* Card Content */}
        <div className="relative bg-white rounded-2xl overflow-hidden">
          {/* Image with Zoom Effect */}
          <div className="relative h-64 overflow-hidden">
            <motion.img
              src={place.images[0] || '/images/placeholder.jpg'}
              alt={place.name}
              className="w-full h-full object-cover"
              animate={{
                scale: isHovered ? 1.15 : 1,
                rotate: isHovered ? 2 : 0
              }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            />
            
            {/* Dark Overlay on Hover */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"
              initial={{ opacity: 0 }}
              animate={{ opacity: isHovered ? 1 : 0 }}
              transition={{ duration: 0.3 }}
            />

            {/* Trending Badge */}
            {place.likesCount > 50 && (
              <motion.div
                initial={{ x: -100, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                className="absolute top-4 left-4 bg-gradient-to-r from-orange-500 to-pink-500 text-white px-4 py-2 rounded-full flex items-center space-x-2 shadow-2xl"
              >
                <Sparkles className="w-4 h-4" />
                <span className="font-bold text-sm">Trending</span>
              </motion.div>
            )}

            {/* Favorite Button */}
            <motion.button
              whileHover={{ scale: 1.2, rotate: 10 }}
              whileTap={{ scale: 0.8 }}
              onClick={handleFavorite}
              className="absolute top-4 right-4 z-10"
            >
              <div className={`p-3 rounded-full shadow-2xl backdrop-blur-md transition-all ${
                favorited 
                  ? 'bg-orange-600' 
                  : 'bg-white/90 hover:bg-orange-100'
              }`}>
                <Bookmark className={`w-5 h-5 ${favorited ? 'text-white fill-current' : 'text-gray-700'}`} />
              </div>
            </motion.button>

            {/* Distance Badge - ENHANCED */}
            {place.distance && (
              <motion.div
                initial={{ scale: 0, x: -50 }}
                animate={{ scale: 1, x: 0 }}
                transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                className="absolute bottom-4 left-4 z-10"
              >
                <div className="relative group/distance">
                  {/* Animated Glow */}
                  <motion.div
                    animate={{
                      scale: [1, 1.2, 1],
                      opacity: [0.6, 0.8, 0.6]
                    }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="absolute inset-0 bg-gradient-to-r from-orange-500 to-pink-500 rounded-full blur-lg"
                  />
                  
                  {/* Badge */}
                  <div className="relative bg-white backdrop-blur-md px-4 py-2.5 rounded-full flex items-center space-x-2 shadow-2xl border-2 border-white/80">
                    {/* Icon Container */}
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                      className="bg-gradient-to-r from-orange-500 to-pink-500 p-1.5 rounded-full"
                    >
                      <Navigation className="w-4 h-4 text-white" />
                    </motion.div>
                    
                    {/* Distance Text */}
                    <div className="flex items-baseline space-x-1">
                      <span className="text-base font-black text-gray-900">{place.distance}</span>
                      <span className="text-xs font-bold text-gray-600">km</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* View Details Button (Hover) */}
            <AnimatePresence>
              {isHovered && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                  className="absolute bottom-4 right-4"
                >
                  <div className="bg-white/95 backdrop-blur-sm text-orange-600 px-5 py-2.5 rounded-full flex items-center space-x-2 shadow-2xl font-bold border-2 border-orange-200">
                    <Eye className="w-4 h-4" />
                    <span>View Details</span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Content Section */}
          <div className="p-6">
            {/* Title */}
            <motion.h3 
              className="text-2xl font-bold text-gray-900 mb-3 line-clamp-1 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-orange-600 group-hover:to-pink-600 group-hover:bg-clip-text transition-all duration-300"
            >
              {place.name}
            </motion.h3>
            
            {/* Location */}
            <div className="flex items-center text-gray-600 mb-4">
              <MapPin className="w-5 h-5 mr-2 text-orange-600" />
              <span className="text-sm font-medium">{place.district}, {place.state}</span>
            </div>

            {/* Description */}
            <p className="text-gray-600 text-sm mb-5 line-clamp-2 leading-relaxed">
              {place.description}
            </p>

            {/* Stats Bar */}
            <div className="flex items-center justify-between pt-5 border-t border-gray-200">
              {/* Like Button */}
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={handleLike}
                className="flex items-center space-x-2 group/like"
              >
                <Heart 
                  className={`w-6 h-6 transition-all duration-300 ${
                    liked 
                      ? 'text-red-500 fill-current' 
                      : 'text-gray-400 group-hover/like:text-red-400'
                  }`} 
                />
                <span className="text-sm font-semibold text-gray-700">{likesCount}</span>
              </motion.button>

              {/* Rating */}
              <div className="flex items-center space-x-2">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <Star 
                      key={i}
                      className={`w-5 h-5 ${
                        i < Math.floor(place.averageRating || 0)
                          ? 'text-yellow-500 fill-current'
                          : 'text-gray-300'
                      }`}
                    />
                  ))}
                </div>
                <span className="text-sm font-bold text-gray-900">
                  {place.averageRating?.toFixed(1) || '0.0'}
                </span>
              </div>

              {/* Reviews */}
              <div className="text-sm text-gray-500">
                <span className="font-semibold">{place.commentsCount || 0}</span> reviews
              </div>
            </div>
          </div>
        </div>

        {/* Shine Effect */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-0"
          animate={{
            x: isHovered ? ['0%', '200%'] : '0%',
            opacity: isHovered ? [0, 0.3, 0] : 0
          }}
          transition={{ duration: 1, ease: "easeInOut" }}
          style={{ transform: 'skewX(-20deg)' }}
        />
      </motion.div>
    </Link>
  );
};

export default TouristCard;