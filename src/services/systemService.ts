import api from './api.js';

export const notificationService = {
  getNotifications: async () => {
    const res = await api.get('/notifications');
    return res.data;
  },
  markAsRead: async (id: string) => {
    const res = await api.put(`/notifications/${id}/read`);
    return res.data;
  },
  markAllAsRead: async () => {
    const res = await api.put('/notifications/read-all');
    return res.data;
  },
  markAllNotifications: async () => {
    const res = await api.put('/notifications/read-all');
    return res.data;
  },
  deleteNotification: async (id: string) => {
    const res = await api.delete(`/notifications/${id}`);
    return res.data;
  },
};

export const reportService = {
  getStudentsReport: async (params?: any) => {
    const res = await api.get('/reports/students', { params });
    return res.data;
  },
  getAttendanceReport: async (params?: any) => {
    const res = await api.get('/reports/attendance', { params });
    return res.data;
  },
  getResultsReport: async (params?: any) => {
    const res = await api.get('/reports/results', { params });
    return res.data;
  },
  getStudentTranscript: async (studentId: string) => {
    const res = await api.get(`/reports/transcript/${studentId}`);
    return res.data;
  },
};

export const userService = {
  getUsers: async () => {
    const res = await api.get('/users');
    const items = res.data?.data?.users ?? res.data?.data ?? res.data?.users ?? [];
    return { ...res.data, data: Array.isArray(items) ? items : [] };
  },
  createUser: async (data: any) => {
    const res = await api.post('/users', data);
    return res.data;
  },
  updateUser: async (id: string, data: any) => {
    const res = await api.put(`/users/${id}`, data);
    return res.data;
  },
  deleteUser: async (id: string) => {
    const res = await api.delete(`/users/${id}`);
    return res.data;
  },
};

export const settingsService = {
  getSettings: async () => {
    const res = await api.get('/settings');
    return res.data;
  },
  updateSettings: async (data: any) => {
    const res = await api.put('/settings', data);
    return res.data;
  },
};

export const uploadService = {
  uploadFile: async (file: File) => {
    const formData = new FormData();
    formData.append('file', file);
    const res = await api.post('/upload', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return res.data;
  },
};

export const systemService = {
  ...notificationService,
  ...reportService,
  ...userService,
  ...settingsService,
  ...uploadService,
  seedDatabase: async () => {
    const res = await api.post('/seed');
    return res.data;
  },
};

export default systemService;
