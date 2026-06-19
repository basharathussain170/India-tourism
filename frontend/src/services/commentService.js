// frontend/src/services/commentService.js
// ============================================
import api from './api';

export const addComment = async (commentData) => {
  const { data } = await api.post('/comments', commentData);
  return data.data;
};

export const getComments = async (placeId) => {
  const { data } = await api.get(`/comments/${placeId}`);
  return data.data;
};

export const likeComment = async (commentId) => {
  const { data } = await api.post(`/comments/${commentId}/like`);
  return data;
};