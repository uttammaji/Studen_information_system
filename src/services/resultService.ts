import api from './api.js';

export const resultService = {
  getResults: async (params?: any) => {
    const res = await api.get('/results', { params });
    return res.data;
  },
  createResult: async (data: any) => {
    const res = await api.post('/results', data);
    return res.data;
  },
  saveBatchResults: async (data: any) => {
    if (Array.isArray(data)) {
      const promises = data.map((item) => api.post('/results', item));
      const responses = await Promise.all(promises);
      return { success: true, count: responses.length, message: 'Results saved successfully.' };
    }

    const { exam_id, subject_id, records } = data || {};
    if (Array.isArray(records)) {
      const promises = records.map((rec: any) =>
        api.post('/results', {
          studentId: rec.student_id || rec.studentId,
          subject: subject_id,
          exam: exam_id,
          marks: rec.marksObtained ?? rec.marks,
          maxMarks: rec.totalMarks ?? rec.maxMarks ?? 100,
          remarks: rec.remarks,
          published: true,
        })
      );
      await Promise.all(promises);
      return { success: true, count: records.length, message: 'Results saved successfully.' };
    }

    return { success: false, message: 'Invalid payload for batch results' };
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
  getStudentResults: async (studentId: string) => {
    const res = await api.get(`/results/student/${studentId}`);
    const items = res.data?.data?.results ?? (Array.isArray(res.data?.data) ? res.data?.data : []);
    return { ...res.data, data: Array.isArray(items) ? items : [] };
  },
};

export default resultService;
