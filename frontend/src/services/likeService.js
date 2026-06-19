// frontend/src/services/likeService.js
// ============================================
import api from './api';

export const toggleLike = async (placeId) => {
  const { data } = await api.post(`/likes/${placeId}`);
  return data;
};

export const getLikes = async (placeId) => {
  const { data } = await api.get(`/likes/${placeId}`);
  return data;
};