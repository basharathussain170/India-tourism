// frontend/src/components/interactions/CommentSection.jsx
// ============================================
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Send } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { addComment, getComments } from '../../services/commentService';
import CommentItem from './CommentItem';
import RatingStars from './RatingStars';

const CommentSection = ({ placeId }) => {
  const { isAuthenticated } = useAuth();
  const [comments, setComments] = useState([]);
  const [commentText, setCommentText] = useState('');
  const [rating, setRating] = useState(0);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchComments();
  }, [placeId]);

  const fetchComments = async () => {
    try {
      const data = await getComments(placeId);
      setComments(data);
    } catch (error) {
      console.error('Error fetching comments:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!isAuthenticated) {
      alert('Please login to comment');
      return;
    }

    if (!commentText.trim()) {
      alert('Please enter a comment');
      return;
    }

    try {
      setLoading(true);
      const newComment = await addComment({
        place: placeId,
        text: commentText,
        rating: rating || undefined
      });
      
      setComments([newComment, ...comments]);
      setCommentText('');
      setRating(0);
    } catch (error) {
      console.error('Error adding comment:', error);
      alert('Failed to add comment');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mt-8">
      <h3 className="text-2xl font-bold mb-6">Reviews & Comments</h3>

      {/* Add Comment Form */}
      {isAuthenticated ? (
        <motion.form
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          onSubmit={handleSubmit}
          className="bg-white rounded-xl p-6 shadow-lg mb-6"
        >
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Your Rating (Optional)
            </label>
            <RatingStars rating={rating} onRate={setRating} />
          </div>

          <div className="relative">
            <textarea
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              placeholder="Share your experience..."
              className="w-full p-4 pr-12 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 resize-none"
              rows="4"
            />
            <button
              type="submit"
              disabled={loading}
              className="absolute bottom-4 right-4 bg-orange-600 text-white p-2 rounded-lg hover:bg-orange-700 disabled:opacity-50 transition"
            >
              <Send className="w-5 h-5" />
            </button>
          </div>
        </motion.form>
      ) : (
        <div className="bg-gray-100 rounded-xl p-6 mb-6 text-center">
          <p className="text-gray-600">Please login to leave a review</p>
        </div>
      )}

      {/* Comments List */}
      <div className="space-y-4">
        {comments.map((comment) => (
          <CommentItem key={comment._id} comment={comment} />
        ))}
        
        {comments.length === 0 && (
          <p className="text-center text-gray-500 py-8">No reviews yet. Be the first to review!</p>
        )}
      </div>
    </div>
  );
};

export default CommentSection;