import api from './axiosConfig';

export const taskApi = {
  createTask: (taskData) => api.post('/tasks', taskData),
  getTasks: (params) => api.get('/tasks', { params }),
  getTaskById: (id) => api.get(`/tasks/${id}`),
  updateTaskStatus: (id, status) => api.put(`/tasks/${id}/status`, { status }),
  aiAnalyze: (id) => api.post(`/tasks/${id}/ai-analyze`),
  estimatePrice: (data) => axios.post('http://localhost:8001/ai/estimate-price', data),
};
