import api from './api.js';

export const attendanceService = {
  getAttendance: async (params?: any) => {
    const res = await api.get('/attendance', { params });
    return res.data;
  },
  saveBulkAttendance: async (data: any) => {
    const payload = {
      date: data.date,
      subject: data.subject || data.subject_id,
      attendanceList: data.attendanceList || (data.records ? data.records.map((r: any) => ({
        studentId: r.studentId || r.student_id,
        status: r.status
      })) : [])
    };
    const res = await api.post('/attendance/bulk', payload);
    return res.data;
  },
  saveBatchAttendance: async (data: any) => {
    const payload = {
      date: data.date,
      subject: data.subject || data.subject_id,
      attendanceList: data.attendanceList || (data.records ? data.records.map((r: any) => ({
        studentId: r.studentId || r.student_id,
        status: r.status
      })) : [])
    };
    const res = await api.post('/attendance/bulk', payload);
    return res.data;
  },
  getStudentHistory: async (studentId: string) => {
    const res = await api.get(`/attendance/student/${studentId}`);
    const items = res.data?.data?.records ?? res.data?.data?.attendance ?? (Array.isArray(res.data?.data) ? res.data?.data : []);
    return { ...res.data, data: Array.isArray(items) ? items : [] };
  },
  getStudentAttendance: async (studentId: string) => {
    const res = await api.get(`/attendance/student/${studentId}`);
    const items = res.data?.data?.records ?? res.data?.data?.attendance ?? (Array.isArray(res.data?.data) ? res.data?.data : []);
    return { ...res.data, data: Array.isArray(items) ? items : [] };
  },
};

export default attendanceService;
