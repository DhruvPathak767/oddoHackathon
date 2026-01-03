import api from './api';

// Apply for leave
export const applyLeave = async (leaveData) => {
  const response = await api.post('/leaves', leaveData);
  return response.data;
};

// Get my leave applications
export const getMyLeaves = async (filters = {}) => {
  const response = await api.get('/leaves/me', { params: filters });
  return response.data;
};

// Admin/HR: Get all leave applications
export const getAllLeaves = async (filters = {}) => {
  const response = await api.get('/leaves', { params: filters });
  return response.data;
};

// Admin/HR: Approve leave
export const approveLeave = async (id, remarks = '') => {
  const response = await api.put(`/leaves/${id}/approve`, { remarks });
  return response.data;
};

// Admin/HR: Reject leave
export const rejectLeave = async (id, remarks = '') => {
  const response = await api.put(`/leaves/${id}/reject`, { remarks });
  return response.data;
};

export default {
  applyLeave,
  getMyLeaves,
  getAllLeaves,
  approveLeave,
  rejectLeave
};
