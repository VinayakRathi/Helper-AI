import api from './axiosConfig';

export const authApi = {
  login: (credentials) => api.post('/auth/login', credentials),
  registerCustomer: (data) => api.post('/auth/register/customer', data),
  registerWorker: (data) => api.post('/auth/register/worker', data),
  getMe: () => api.get('/auth/me'),
};
