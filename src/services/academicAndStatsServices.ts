import api from './api.js';

export const attendanceService = {
  getAttendance: async (params?: any) => {
    const res = await api.get('/attendance', { params });
    return res.data;
  },
  saveBulkAttendance: async (data: { date: string; subject: string; attendanceList: any[] }) => {
    const res = await api.post('/attendance/bulk', data);
    return res.data;
  },
  getStudentHistory: async (studentId: string) => {
    const res = await api.get(`/attendance/student/${studentId}`);
    return res.data;
  },
};

export const resultService = {
  getResults: async (params?: any) => {
    const res = await api.get('/results', { params });
    return res.data;
  },
  createResult: async (data: any) => {
    const res = await api.post('/results', data);
    return res.data;
  },
  updateResult: async (id: string, data: any) => {
    const res = await api.put(`/results/${id}`, data);
    return res.data;
  },
  deleteResult: async (id: string) => {
    const res = await api.delete(`/results/${id}`);
    return res.data;
  },
  getStudentGPA: async (studentId: string) => {
    const res = await api.get(`/results/student/${studentId}`);
    return res.data;
  },
};

export const dashboardService = {
  getStats: async () => {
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
