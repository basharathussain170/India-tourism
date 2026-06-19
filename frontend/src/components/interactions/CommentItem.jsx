// ============================================
// frontend/src/components/interactions/CommentItem.jsx
// ============================================
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, Clock } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { likeComment } from '../../services/commentService';
import RatingStars from './RatingStars';

const CommentItem = ({ comment }) => {
  const { isAuthenticated, user } = useAuth();
  const [likes, setLikes] = useState(comment.likes?.length || 0);
  const [isLiked, setIsLiked] = useState(comment.likes?.includes(user?.id) || false);

  const handleLike = async () => {
    if (!isAuthenticated) {
      alert('Please login to like comments');
      return;
    }

    try {
      await likeComment(comment._id);
      setIsLiked(!isLiked);
      setLikes(prev => isLiked ? prev - 1 : prev + 1);
    } catch (error) {
      console.error('Error liking comment:', error);
    }
  };

  const timeAgo = (date) => {
    const seconds = Math.floor((new Date() - new Date(date)) / 1000);
    const intervals = {
      year: 31536000,
      month: 2592000,
      week: 604800,
      day: 86400,
      hour: 3600,
      minute: 60
    };

    for (const [unit, secondsInUnit] of Object.entries(intervals)) {
      const interval = Math.floor(seconds / secondsInUnit);
      if (interval >= 1) {
        return `${interval} ${unit}${interval > 1 ? 's' : ''} ago`;
      }
    }
    return 'Just now';
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-xl p-6 shadow-md"
    >
      <div className="flex items-start space-x-4">
        <img
          src={comment.user?.avatar || '/images/default-avatar.png'}
          alt={comment.user?.name}
          className="w-12 h-12 rounded-full"
        />
        
        <div className="flex-1">
          <div className="flex items-center justify-between mb-2">
            <div>
              <h4 className="font-semibold text-gray-900">{comment.user?.name}</h4>
              <div className="flex items-center space-x-2 text-sm text-gray-500">
                <Clock className="w-4 h-4" />
                <span>{timeAgo(comment.createdAt)}</span>
              </div>
            </div>
            
            {comment.rating && (
              <RatingStars rating={comment.rating} readonly />
            )}
          </div>

          <p className="text-gray-700 mb-3">{comment.text}</p>

          <button
            onClick={handleLike}
            className="flex items-center space-x-2 text-sm text-gray-600 hover:text-red-500 transition"
          >
            <Heart className={`w-4 h-4 ${isLiked ? 'fill-current text-red-500' : ''}`} />
            <span>{likes} {likes === 1 ? 'like' : 'likes'}</span>
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default CommentItem;