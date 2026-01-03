import api from './api';

// Admin/HR: Get attendance report
export const getAttendanceReport = async (filters = {}) => {
  const response = await api.get('/reports/attendance', { params: filters });
  return response.data;
};

// Admin/HR: Get leave report
export const getLeaveReport = async (filters = {}) => {
  const response = await api.get('/reports/leaves', { params: filters });
  return response.data;
};

// Admin: Get payroll report
export const getPayrollReport = async (filters = {}) => {
  const response = await api.get('/reports/payroll', { params: filters });
  return response.data;
};

export default {
  getAttendanceReport,
  getLeaveReport,
  getPayrollReport
};
