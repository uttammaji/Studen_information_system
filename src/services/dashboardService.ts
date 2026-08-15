import api from './api.js';

export const dashboardService = {
  getStats: async () => {
    const res = await api.get('/dashboard/stats');
    return res.data;
  },
  getSummary: async () => {
    const res = await api.get('/dashboard/stats');
    return res.data;
  },
  getAttendanceTrend: async () => {
    const res = await api.get('/dashboard/attendance-trend');
    return res.data;
  },
  getResultsSummary: async () => {
    const res = await api.get('/dashboard/results-summary');
    return res.data;
  },
};

export default dashboardService;
