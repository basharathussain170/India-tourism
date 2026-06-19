// ============================================
// frontend/src/pages/ProfilePage.jsx
// ============================================
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { MapPin, Heart, Bookmark, MessageSquare, Plus } from 'lucide-react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import TouristCard from '../components/tourist/TouristCard';
import Loader from '../components/common/Loader';

const ProfilePage = () => {
  const { user, isHost } = useAuth();
  const [activeTab, setActiveTab] = useState(isHost ? 'myPlaces' : 'favorites');
  const [profileData, setProfileData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProfileData();
  }, []);

  const fetchProfileData = async () => {
    try {
      setLoading(true);
      const { data } = await api.get('/users/profile');
      setProfileData(data.data);
    } catch (error) {
      console.error('Error fetching profile:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <Loader />;

  const tabs = isHost
    ? [
        { id: 'myPlaces', label: 'My Places', icon: MapPin },
        { id: 'favorites', label: 'Favorites', icon: Heart },
        { id: 'liked', label: 'Liked Places', icon: Bookmark },
        { id: 'comments', label: 'My Reviews', icon: MessageSquare }
      ]
    : [
        { id: 'favorites', label: 'Favorites', icon: Heart },
        { id: 'liked', label: 'Liked Places', icon: Bookmark },
        { id: 'comments', label: 'My Reviews', icon: MessageSquare }
      ];

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4">
        {/* Profile Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl shadow-lg p-8 mb-8"
        >
          <div className="flex items-center space-x-6">
            <img
              src={user?.avatar || '/images/default-avatar.png'}
              alt={user?.name}
              className="w-24 h-24 rounded-full border-4 border-orange-200"
            />
            <div className="flex-1">
              <h1 className="text-3xl font-bold text-gray-900">{user?.name}</h1>
              <p className="text-gray-600 mb-2">{user?.email}</p>
              <span className={`inline-block px-4 py-1 rounded-full text-sm font-medium ${
                isHost ? 'bg-orange-100 text-orange-700' : 'bg-blue-100 text-blue-700'
              }`}>
                {isHost ? 'Host' : 'Tourist'}
              </span>
            </div>
            {isHost && (
              <Link
                to="/add-place"
                className="flex items-center space-x-2 px-6 py-3 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition"
              >
                <Plus className="w-5 h-5" />
                <span>Add New Place</span>
              </Link>
            )}
          </div>
        </motion.div>

        {/* Tabs */}
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          <div className="border-b">
            <div className="flex overflow-x-auto">
              {tabs.map(tab => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center space-x-2 px-6 py-4 font-medium transition ${
                      activeTab === tab.id
                        ? 'text-orange-600 border-b-2 border-orange-600'
                        : 'text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span>{tab.label}</span>
                    <span className="bg-gray-200 px-2 py-1 rounded-full text-xs">
                      {tab.id === 'myPlaces' && profileData?.places?.length || 0}
                      {tab.id === 'favorites' && profileData?.favorites?.length || 0}
                      {tab.id === 'liked' && profileData?.likedPlaces?.length || 0}
                      {tab.id === 'comments' && profileData?.comments?.length || 0}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Tab Content */}
          <div className="p-8">
            {activeTab === 'myPlaces' && isHost && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {profileData?.places?.length > 0 ? (
                  profileData.places.map(place => (
                    <TouristCard key={place._id} place={place} />
                  ))
                ) : (
                  <div className="col-span-full text-center py-12">
                    <p className="text-gray-500 mb-4">You haven't added any places yet</p>
                    <Link
                      to="/add-place"
                      className="inline-flex items-center space-x-2 px-6 py-3 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition"
                    >
                      <Plus className="w-5 h-5" />
                      <span>Add Your First Place</span>
                    </Link>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'favorites' && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {profileData?.favorites?.length > 0 ? (
                  profileData.favorites.map(place => (
                    <TouristCard key={place._id} place={place} />
                  ))
                ) : (
                  <div className="col-span-full text-center py-12 text-gray-500">
                    No favorite places yet
                  </div>
                )}
              </div>
            )}

            {activeTab === 'liked' && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {profileData?.likedPlaces?.length > 0 ? (
                  profileData.likedPlaces.map(place => (
                    <TouristCard key={place._id} place={place} />
                  ))
                ) : (
                  <div className="col-span-full text-center py-12 text-gray-500">
                    No liked places yet
                  </div>
                )}
              </div>
            )}

            {activeTab === 'comments' && (
              <div className="space-y-4">
                {profileData?.comments?.length > 0 ? (
                  profileData.comments.map(comment => (
                    <div key={comment._id} className="bg-gray-50 rounded-xl p-6">
                      <div className="flex items-start space-x-4">
                        {comment.place?.images?.[0] && (
                          <img
                            src={comment.place.images[0]}
                            alt={comment.place.name}
                            className="w-20 h-20 rounded-lg object-cover"
                          />
                        )}
                        <div className="flex-1">
                          <Link
                            to={`/place/${comment.place._id}`}
                            className="font-semibold text-gray-900 hover:text-orange-600"
                          >
                            {comment.place?.name}
                          </Link>
                          <p className="text-gray-700 mt-2">{comment.text}</p>
                          {comment.rating && (
                            <div className="flex items-center space-x-1 mt-2">
                              {[...Array(5)].map((_, i) => (
                                <span key={i} className={i < comment.rating ? 'text-yellow-500' : 'text-gray-300'}>★</span>
                              ))}
                            </div>
                          )}
                          <p className="text-sm text-gray-500 mt-2">
                            {new Date(comment.createdAt).toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-12 text-gray-500">
                    No reviews yet
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;