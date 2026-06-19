// frontend/src/services/favoriteService.js
// ============================================
import api from './api';

export const toggleFavorite = async (placeId) => {
  const { data } = await api.post(`/favorites/${placeId}`);
  return data;
};

export const getUserFavorites = async () => {
  const { data } = await api.get('/favorites');
  return data.data;
};