import axios from 'axios';
import api from './axiosConfig';

export const taskApi = {
  createTask: (taskData) => api.post('/tasks', taskData),
  getTasks: (params) => api.get('/tasks', { params }),
  getTaskById: (id) => api.get(`/tasks/${id}`),
  updateTaskStatus: (id, status) => api.put(`/tasks/${id}/status`, { status }),
  aiAnalyze: (id) => api.post(`/tasks/${id}/ai-analyze`),
  estimatePrice: (data) => axios.post(`${import.meta.env.VITE_AI_URL}/ai/estimate-price`, data),
};
