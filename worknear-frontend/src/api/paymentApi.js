import api from './axiosConfig';

export const paymentApi = {
  createOrder: (taskId, method) => api.post('/payments/create-order', { taskId, method }),
  verifyPayment: (data) => api.post('/payments/verify', data),
  getHistory: () => api.get('/payments/history'),
};
