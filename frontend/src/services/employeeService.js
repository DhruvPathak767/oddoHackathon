import api from './api';

// Get current user's profile
export const getMyProfile = async () => {
  const response = await api.get('/employees/me');
  return response.data;
};

// Update current user's profile
export const updateMyProfile = async (profileData) => {
  const response = await api.put('/employees/me', profileData);
  return response.data;
};

// Admin/HR: Create new employee
export const createEmployee = async (employeeData) => {
  const response = await api.post('/employees', employeeData);
  return response.data;
};

// Admin/HR: Get all employees
export const getAllEmployees = async (filters = {}) => {
  const response = await api.get('/employees', { params: filters });
  return response.data;
};

// Admin/HR: Get employee by ID
export const getEmployeeById = async (id) => {
  const response = await api.get(`/employees/${id}`);
  return response.data;
};

// Admin/HR: Update employee
export const updateEmployee = async (id, employeeData) => {
  const response = await api.put(`/employees/${id}`, employeeData);
  return response.data;
};

export default {
  getMyProfile,
  updateMyProfile,
  createEmployee,
  getAllEmployees,
  getEmployeeById,
  updateEmployee
};
