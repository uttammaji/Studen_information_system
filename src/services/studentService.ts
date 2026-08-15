import api from './api.js';

export const studentService = {
  getStudents: async (params?: any) => {
    const res = await api.get('/students', { params });
    return res.data;
  },
  getStudentById: async (id: string) => {
    const res = await api.get(`/students/${id}`);
    const student = res.data?.data?.student ?? res.data?.student ?? res.data?.data;
    return { ...res.data, data: student };
  },
  createStudent: async (data: any) => {
    const res = await api.post('/students', data);
    return res.data;
  },
  updateStudent: async (id: string, data: any) => {
    const res = await api.put(`/students/${id}`, data);
    return res.data;
  },
  deleteStudent: async (id: string) => {
    const res = await api.delete(`/students/${id}`);
    return res.data;
  },
  importCSV: async (studentsData: any[]) => {
    const res = await api.post('/students/import-csv', { studentsData });
    return res.data;
  },
  exportStudentsCSV: async (params?: any) => {
    const res = await api.get('/students', { params: { ...params, limit: 1000 } });
    const students = res.data.success && res.data.data.students ? res.data.data.students : [];

    const headers = ['ID', 'First Name', 'Last Name', 'Email', 'Phone', 'Department', 'Course', 'Semester', 'Status'];
    const rows = students.map((s: any) => [
      s.student_id,
      `"${(s.first_name || '').replace(/"/g, '""')}"`,
      `"${(s.last_name || '').replace(/"/g, '""')}"`,
      s.email,
      s.phone,
      s.department,
      s.course,
      s.semester,
      s.status
    ]);

    const csvContent = [headers.join(','), ...rows.map((e: any[]) => e.join(','))].join('\n');
    return new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  },
};

export default studentService;
