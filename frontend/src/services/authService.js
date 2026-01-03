import api from './api';

// Register new user
export const register = async (userData) => {
  const response = await api.post('/auth/register', {
    employeeId: userData.employeeId,
    email: userData.email,
    password: userData.password,
    role: userData.role || 'EMPLOYEE'
  });
  return response.data;
};

// Verify email with token
export const verifyEmail = async (token) => {
  const response = await api.get(`/auth/verify-email/${token}`);
  return response.data;
};

// Login user
export const login = async (email, password) => {
  const response = await api.post('/auth/login', { email, password });
  return response.data;
};

export default {
  register,
  verifyEmail,
  login
};
