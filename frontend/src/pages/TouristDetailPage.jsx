// frontend/src/pages/TouristDetailPage.jsx
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MapPin, Star, Heart, Bookmark, Edit, Trash2, Navigation } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { getPlace, deletePlace } from '../services/touristService';
import { toggleLike } from '../services/likeService';
import { toggleFavorite } from '../services/favoriteService';
import ImageCarousel from '../components/tourist/ImageCarousel';
import CommentSection from '../components/interactions/CommentSection';
import Loader from '../components/common/Loader';

const TouristDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, isAuthenticated, isHost } = useAuth();
  const [place, setPlace] = useState(null);
  const [loading, setLoading] = useState(true);
  const [liked, setLiked] = useState(false);
  const [favorited, setFavorited] = useState(false);
  const [distance, setDistance] = useState(null);

  useEffect(() => {
    fetchPlace();
    getUserLocation();
  }, [id]);

  const fetchPlace = async () => {
    try {
      setLoading(true);
      const data = await getPlace(id);
      setPlace(data);
    } catch (error) {
      console.error('Error fetching place:', error);
    } finally {
      setLoading(false);
    }
  };

  // Calculate distance from user location
  const getUserLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const userLat = position.coords.latitude;
          const userLng = position.coords.longitude;
          
          // Calculate distance after place is loaded
          if (place && place.location) {
            const calculatedDistance = calculateDistance(
              userLat,
              userLng,
              place.location.lat,
              place.location.lng
            );
            setDistance(Math.round(calculatedDistance));
          }
        },
        (error) => {
          console.log('Location permission denied:', error);
          setDistance(null);
        }
      );
    }
  };

  // Calculate distance between two coordinates (Haversine formula)
  const calculateDistance = (lat1, lon1, lat2, lon2) => {
    const R = 6371; // Earth's radius in km
    const dLat = toRad(lat2 - lat1);
    const dLon = toRad(lon2 - lon1);
    
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) *
      Math.sin(dLon / 2) * Math.sin(dLon / 2);
    
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  };

  const toRad = (degrees) => {
    return degrees * (Math.PI / 180);
  };

  // Re-calculate distance when place loads
  useEffect(() => {
    if (place && place.location) {
      getUserLocation();
    }
  }, [place]);

  const handleLike = async () => {
    if (!isAuthenticated) {
      alert('Please login to like');
      return;
    }
    try {
      const result = await toggleLike(id);
      setLiked(result.liked);
      setPlace(prev => ({
        ...prev,
        likesCount: result.liked ? prev.likesCount + 1 : prev.likesCount - 1
      }));
    } catch (error) {
      console.error('Error:', error);
    }
  };

  const handleFavorite = async () => {
    if (!isAuthenticated) {
      alert('Please login to favorite');
      return;
    }
    try {
      const result = await toggleFavorite(id);
      setFavorited(result.favorited);
    } catch (error) {
      console.error('Error:', error);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete this place?')) return;
    
    try {
      await deletePlace(id);
      navigate('/profile');
    } catch (error) {
      console.error('Error deleting place:', error);
      alert('Failed to delete place');
    }
  };

  if (loading) return <Loader />;
  if (!place) return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Place not found</h2>
        <button onClick={() => navigate('/')} className="text-orange-600 hover:underline">
          Go back home
        </button>
      </div>
    </div>
  );

  const isOwner = user?.id === place.host?._id;

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-6xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl shadow-xl overflow-hidden"
        >
          {/* Image Carousel */}
          <ImageCarousel images={place.images} />

          {/* Content */}
          <div className="p-8">
            <div className="flex justify-between items-start mb-6">
              <div>
                <h1 className="text-4xl font-bold text-gray-900 mb-2">{place.name}</h1>
                <div className="flex items-center text-gray-600 mb-4">
                  <MapPin className="w-5 h-5 mr-2" />
                  <span className="text-lg">{place.district}, {place.state}</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex space-x-3">
                {isOwner && isHost && (
                  <>
                    <motion.button
                      onClick={() => navigate(`/edit-place/${id}`)}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
                    >
                      <Edit className="w-4 h-4" />
                      <span>Edit</span>
                    </motion.button>
                    <motion.button
                      onClick={handleDelete}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="flex items-center space-x-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
                    >
                      <Trash2 className="w-4 h-4" />
                      <span>Delete</span>
                    </motion.button>
                  </>
                )}
                
                <motion.button
                  onClick={handleLike}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition ${
                    liked ? 'bg-red-100 text-red-600' : 'bg-gray-100 text-gray-600'
                  }`}
                >
                  <Heart className={liked ? 'fill-current' : ''} />
                  <span>{place.likesCount}</span>
                </motion.button>

                <motion.button
                  onClick={handleFavorite}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition ${
                    favorited ? 'bg-orange-100 text-orange-600' : 'bg-gray-100 text-gray-600'
                  }`}
                >
                  <Bookmark className={favorited ? 'fill-current' : ''} />
                </motion.button>
              </div>
            </div>

            {/* Stats - ENHANCED WITH DISTANCE */}
            <div className="grid grid-cols-3 gap-4 mb-8 p-6 bg-gradient-to-r from-orange-50 via-pink-50 to-purple-50 rounded-xl">
              {/* Rating */}
              <motion.div 
                whileHover={{ scale: 1.05, y: -5 }}
                className="text-center bg-white rounded-xl p-4 shadow-md"
              >
                <motion.div 
                  className="flex items-center justify-center mb-2"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                >
                  <div className="bg-gradient-to-r from-yellow-400 to-yellow-500 p-3 rounded-full">
                    <Star className="w-6 h-6 text-white fill-current" />
                  </div>
                </motion.div>
                <p className="text-3xl font-black text-gray-900 mb-1">
                  {place.averageRating?.toFixed(1) || '0.0'}
                </p>
                <p className="text-sm text-gray-600 font-semibold">Rating</p>
              </motion.div>

              {/* Likes */}
              <motion.div 
                whileHover={{ scale: 1.05, y: -5 }}
                className="text-center bg-white rounded-xl p-4 shadow-md"
              >
                <motion.div 
                  className="flex items-center justify-center mb-2"
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <div className="bg-gradient-to-r from-red-400 to-red-500 p-3 rounded-full">
                    <Heart className="w-6 h-6 text-white fill-current" />
                  </div>
                </motion.div>
                <p className="text-3xl font-black text-gray-900 mb-1">
                  {place.likesCount || 0}
                </p>
                <p className="text-sm text-gray-600 font-semibold">Likes</p>
              </motion.div>

              {/* Distance - FIXED */}
              <motion.div 
                whileHover={{ scale: 1.05, y: -5 }}
                className="text-center bg-white rounded-xl p-4 shadow-md"
              >
                <motion.div 
                  className="flex items-center justify-center mb-2"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                >
                  <div className="bg-gradient-to-r from-orange-500 to-pink-500 p-3 rounded-full">
                    <Navigation className="w-6 h-6 text-white" />
                  </div>
                </motion.div>
                <p className="text-3xl font-black text-gray-900 mb-1">
                  {distance !== null ? distance : '...'}
                </p>
                <p className="text-sm text-gray-600 font-semibold">
                  {distance !== null ? 'km away' : 'Calculating...'}
                </p>
              </motion.div>
            </div>

            {/* Description */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold mb-4">About This Place</h2>
              <p className="text-gray-700 text-lg leading-relaxed whitespace-pre-line">
                {place.description}
              </p>
            </div>

            {/* Host Info */}
            <div className="mb-8 p-6 bg-gray-50 rounded-xl">
              <h3 className="text-xl font-bold mb-4">Hosted By</h3>
              <div className="flex items-center space-x-4">
                <img
                  src={place.host?.avatar || '/images/default-avatar.png'}
                  alt={place.host?.name}
                  className="w-16 h-16 rounded-full"
                />
                <div>
                  <p className="font-semibold text-gray-900">{place.host?.name}</p>
                  <p className="text-sm text-gray-600">{place.host?.email}</p>
                </div>
              </div>
            </div>

            {/* Comments Section */}
            <CommentSection placeId={id} />
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default TouristDetailPage;