import api from './axiosConfig';

export const workerApi = {
  getNearbyWorkers: (lat, lng, radius = 5) => api.get('/workers/nearby', { params: { lat, lng, radiusKm: radius } }),
  toggleAvailability: () => api.put('/workers/availability'),
  getMyJobs: () => api.get('/workers/jobs'),
  acceptJob: (assignmentId) => api.put(`/workers/jobs/${assignmentId}/accept`),
  rejectJob: (assignmentId, reason) => api.put(`/workers/jobs/${assignmentId}/reject`, null, { params: { reason } }),
  getEarnings: () => api.get('/workers/earnings'),
  getWorkerProfile: (id) => api.get(`/workers/${id}`),
};
