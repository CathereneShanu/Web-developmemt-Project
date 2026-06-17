import api from './api';

export const fetchRequests = async () => {
  const response = await api.get('/requests');
  return response.data;
};

export const addRequest = async (request) => {
  const response = await api.post('/requests', request);
  return response.data;
};

export const updateRequestStatus = async (id, status) => {
  const response = await api.put(`/requests/${id}`, { status });
  return response.data;
};

export const deleteRequest = async (id) => {
  const response = await api.delete(`/requests/${id}`);
  return response.data;
};
