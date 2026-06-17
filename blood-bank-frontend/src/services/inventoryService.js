import api from './api';

export const fetchInventory = async () => {
  const response = await api.get('/inventory');
  return response.data;
};

export const addInventoryRecord = async (record) => {
  const response = await api.post('/inventory', record);
  return response.data;
};

export const updateInventoryRecord = async (id, record) => {
  const response = await api.put(`/inventory/${id}`, record);
  return response.data;
};

export const deleteInventoryRecord = async (id) => {
  const response = await api.delete(`/inventory/${id}`);
  return response.data;
};
