// frontend/src/services/touristService.js
// ============================================
import api from './api';

export const getAllPlaces = async (params) => {
  const { data } = await api.get('/places', { params });
  return data;
};

export const getPlace = async (id) => {
  const { data } = await api.get(`/places/${id}`);
  return data.data;
};

export const createPlace = async (placeData) => {
  const { data } = await api.post('/places', placeData);
  return data.data;
};

export const updatePlace = async (id, placeData) => {
  const { data } = await api.put(`/places/${id}`, placeData);
  return data.data;
};

export const deletePlace = async (id) => {
  const { data } = await api.delete(`/places/${id}`);
  return data;
};
