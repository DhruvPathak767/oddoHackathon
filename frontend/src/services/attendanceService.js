import api from './api';

// Check-in attendance
export const checkIn = async (data = {}) => {
  const response = await api.post('/attendance/check-in', data);
  return response.data;
};

// Check-out attendance
export const checkOut = async (location = null) => {
  const response = await api.post('/attendance/check-out', { location });
  return response.data;
};

// Get my attendance records
export const getMyAttendance = async (filters = {}) => {
  const response = await api.get('/attendance/me', { params: filters });
  return response.data;
};

// Admin/HR: Get all attendance records
export const getAllAttendance = async (filters = {}) => {
  const response = await api.get('/attendance', { params: filters });
  return response.data;
};

export default {
  checkIn,
  checkOut,
  getMyAttendance,
  getAllAttendance
};
