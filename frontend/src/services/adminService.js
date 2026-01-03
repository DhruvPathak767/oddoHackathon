import api from './api';

// Get admin dashboard summary
export const getDashboardSummary = async () => {
  const response = await api.get('/admin/dashboard/summary');
  return response.data;
};

// Get all employees (admin)
export const getAdminEmployees = async (filters = {}) => {
  const response = await api.get('/admin/employees', { params: filters });
  return response.data;
};

// Get employee profile (admin)
export const getAdminEmployeeProfile = async (id) => {
  const response = await api.get(`/admin/employees/${id}`);
  return response.data;
};

// Update employee details (admin)
export const updateEmployeeDetails = async (id, data) => {
  const response = await api.put(`/admin/employees/${id}`, data);
  return response.data;
};

// Change employee status (admin)
export const changeEmployeeStatus = async (id, status) => {
  const response = await api.patch(`/admin/employees/${id}/status`, { status });
  return response.data;
};

// Change employee role (admin)
export const changeEmployeeRole = async (id, role) => {
  const response = await api.patch(`/admin/employees/${id}/role`, { role });
  return response.data;
};

// Reset employee password (admin)
export const resetEmployeePassword = async (id) => {
  const response = await api.post(`/admin/employees/${id}/reset-password`);
  return response.data;
};

// Get all attendance (admin)
export const getAdminAttendance = async (filters = {}) => {
  const response = await api.get('/admin/attendance', { params: filters });
  return response.data;
};

// Update attendance (admin)
export const updateAttendance = async (attendanceId, data) => {
  const response = await api.patch(`/admin/attendance/${attendanceId}`, data);
  return response.data;
};

// Create leave type (admin)
export const createLeaveType = async (leaveTypeData) => {
  const response = await api.post('/admin/leave-types', leaveTypeData);
  return response.data;
};

// Get leave types (admin)
export const getLeaveTypes = async () => {
  const response = await api.get('/admin/leave-types');
  return response.data;
};

// Assign leave balance (admin)
export const assignLeaveBalance = async (balanceData) => {
  const response = await api.post('/admin/leave-balance', balanceData);
  return response.data;
};

// Get employee leave balance (admin)
export const getEmployeeBalance = async (employeeId) => {
  const response = await api.get(`/admin/leave-balance/${employeeId}`);
  return response.data;
};

// Get all leaves (admin)
export const getAdminLeaves = async (filters = {}) => {
  const response = await api.get('/admin/leaves', { params: filters });
  return response.data;
};

export default {
  getDashboardSummary,
  getAdminEmployees,
  getAdminEmployeeProfile,
  updateEmployeeDetails,
  changeEmployeeStatus,
  changeEmployeeRole,
  resetEmployeePassword,
  getAdminAttendance,
  updateAttendance,
  createLeaveType,
  getLeaveTypes,
  assignLeaveBalance,
  getEmployeeBalance,
  getAdminLeaves
};
