import api from './api';

// Get my payroll records
export const getMyPayroll = async (filters = {}) => {
  const response = await api.get('/payroll/me', { params: filters });
  return response.data;
};

// Admin: Create payroll for employee
export const createPayroll = async (payrollData) => {
  const response = await api.post('/payroll', payrollData);
  return response.data;
};

// Admin/HR: Get all payroll records
export const getAllPayroll = async (filters = {}) => {
  const response = await api.get('/payroll', { params: filters });
  return response.data;
};

export default {
  getMyPayroll,
  createPayroll,
  getAllPayroll
};
