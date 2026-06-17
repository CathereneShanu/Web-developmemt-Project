import api from './api';

export const fetchDonors = async (params) => {
  const response = await api.get('/donors', { params });
  return response.data;
};

export const addDonor = async (donor) => {
  const response = await api.post('/donors', donor);
  return response.data;
};

export const updateDonor = async (id, donor) => {
  const response = await api.put(`/donors/${id}`, donor);
  return response.data;
};

export const deleteDonor = async (id) => {
  const response = await api.delete(`/donors/${id}`);
  return response.data;
};
