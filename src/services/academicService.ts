import api from './api.js';

export const departmentService = {
  getDepartments: async () => {
    const res = await api.get('/departments');
    const items = res.data?.data?.departments ?? res.data?.data ?? res.data?.departments ?? [];
    return { ...res.data, data: Array.isArray(items) ? items : [] };
  },
  createDepartment: async (data: any) => {
    const res = await api.post('/departments', data);
    return res.data;
  },
  updateDepartment: async (id: string, data: any) => {
    const res = await api.put(`/departments/${id}`, data);
    return res.data;
  },
  deleteDepartment: async (id: string) => {
    const res = await api.delete(`/departments/${id}`);
    return res.data;
  },
};

export const courseService = {
  getCourses: async () => {
    const res = await api.get('/courses');
    const items = res.data?.data?.courses ?? res.data?.data ?? res.data?.courses ?? [];
    return { ...res.data, data: Array.isArray(items) ? items : [] };
  },
  createCourse: async (data: any) => {
    const res = await api.post('/courses', data);
    return res.data;
  },
  updateCourse: async (id: string, data: any) => {
    const res = await api.put(`/courses/${id}`, data);
    return res.data;
  },
  deleteCourse: async (id: string) => {
    const res = await api.delete(`/courses/${id}`);
    return res.data;
  },
};

export const subjectService = {
  getSubjects: async () => {
    const res = await api.get('/subjects');
    const items = res.data?.data?.subjects ?? res.data?.data ?? res.data?.subjects ?? [];
    return { ...res.data, data: Array.isArray(items) ? items : [] };
  },
  createSubject: async (data: any) => {
    const res = await api.post('/subjects', data);
    return res.data;
  },
  updateSubject: async (id: string, data: any) => {
    const res = await api.put(`/subjects/${id}`, data);
    return res.data;
  },
  deleteSubject: async (id: string) => {
    const res = await api.delete(`/subjects/${id}`);
    return res.data;
  },
};

export const examService = {
  getExams: async () => {
    const res = await api.get('/exams');
    const items = res.data?.data?.exams ?? res.data?.data ?? res.data?.exams ?? [];
    return { ...res.data, data: Array.isArray(items) ? items : [] };
  },
  createExam: async (data: any) => {
    const res = await api.post('/exams', data);
    return res.data;
  },
  updateExam: async (id: string, data: any) => {
    const res = await api.put(`/exams/${id}`, data);
    return res.data;
  },
  deleteExam: async (id: string) => {
    const res = await api.delete(`/exams/${id}`);
    return res.data;
  },
};

export const academicService = {
  ...departmentService,
  ...courseService,
  ...subjectService,
  ...examService,
};

export default academicService;
