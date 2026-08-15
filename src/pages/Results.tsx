import React, { useState, useEffect } from 'react';
import { Award, Save, CheckCircle2, AlertCircle } from 'lucide-react';
import { academicService } from '../services/academicService.js';
import { studentService } from '../services/studentService.js';
import { resultService } from '../services/resultService.js';
import { Department, Course, Subject, Student, Exam } from '../types.js';
import ResultTable from '../components/ResultTable.js';
import Button from '../components/Button.js';

const Results: React.FC = () => {
  const [departments, setDepartments] = useState<Department[]>([]);
  const [courses, setCourses] = useState<Course[]>([]);
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [exams, setExams] = useState<Exam[]>([]);
  const [students, setStudents] = useState<Student[]>([]);

  // Selection
  const [selectedDept, setSelectedDept] = useState<string>('');
  const [selectedCourse, setSelectedCourse] = useState<string>('');
  const [selectedSubject, setSelectedSubject] = useState<string>('');
  const [selectedExam, setSelectedExam] = useState<string>('');

  const [resultsState, setResultsState] = useState<Record<string, any>>({});
  const [loading, setLoading] = useState<boolean>(false);
  const [saving, setSaving] = useState<boolean>(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  useEffect(() => {
    const loadAcademicOptions = async () => {
      try {
        const [dRes, cRes, sRes, eRes] = await Promise.all([
          academicService.getDepartments(),
          academicService.getCourses(),
          academicService.getSubjects(),
          academicService.getExams(),
        ]);
        if (dRes.success) setDepartments(Array.isArray(dRes.data) ? dRes.data : dRes.data?.departments || []);
        if (cRes.success) setCourses(Array.isArray(cRes.data) ? cRes.data : cRes.data?.courses || []);
        if (sRes.success) setSubjects(Array.isArray(sRes.data) ? sRes.data : sRes.data?.subjects || []);
        if (eRes.success) setExams(Array.isArray(eRes.data) ? eRes.data : eRes.data?.exams || []);
      } catch (err) {
        console.error('Failed to load academic data', err);
      }
    };
    loadAcademicOptions();
  }, []);

  const handleFetchStudents = async () => {
    if (!selectedDept || !selectedCourse || !selectedSubject || !selectedExam) {
      setMessage({
        type: 'error',
        text: 'Please select Department, Course, Subject, and Exam before loading roster.',
      });
      return;
    }

    setLoading(true);
    setMessage(null);
    try {
      const res = await studentService.getStudents({
        department: selectedDept,
        course: selectedCourse,
        limit: 100,
      });

      if (res.success) {
        setStudents(res.data.students);
        const initialState: Record<string, any> = {};
        res.data.students.forEach((st: Student) => {
          initialState[st._id] = {
            studentId: st._id,
            marksObtained: 0,
            totalMarks: 100,
            grade: 'F',
            remarks: '',
          };
        });
        setResultsState(initialState);
      }
    } catch (err) {
      setMessage({ type: 'error', text: 'Error fetching students.' });
    } finally {
      setLoading(false);
    }
  };

  const handleResultChange = (studentId: string, field: string, value: any) => {
    setResultsState((prev) => ({
      ...prev,
      [studentId]: {
        ...prev[studentId],
        [field]: value,
      },
    }));
  };

  const handleSaveResults = async () => {
    if (!selectedExam || !selectedSubject) return;
    setSaving(true);
    setMessage(null);

    const records = Object.values(resultsState).map((r: any) => ({
      student_id: r.studentId,
      marksObtained: r.marksObtained,
      totalMarks: r.totalMarks,
      remarks: r.remarks,
    }));

    try {
      const res = await resultService.saveBatchResults({
        exam_id: selectedExam,
        subject_id: selectedSubject,
        records,
      });

      if (res.success) {
        setMessage({
          type: 'success',
          text: `Marks & grades updated successfully for ${records.length} students!`,
        });
      } else {
        setMessage({ type: 'error', text: res.message || 'Failed to save results.' });
      }
    } catch (err: any) {
      setMessage({ type: 'error', text: err.message || 'Error saving examination results.' });
    } finally {
      setSaving(false);
    }
  };

  const filteredCourses = selectedDept
    ? courses.filter((c) => c.department === selectedDept)
    : courses;

  const filteredSubjects = selectedCourse
    ? subjects.filter((s) => s.course === selectedCourse)
    : subjects;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900 tracking-tight">
            Marks & Results Entry Portal
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Record examination scores, calculate automated letter grades, and view class marksheets.
          </p>
        </div>
      </div>

      {message && (
        <div
          className={`p-3.5 rounded-xl text-xs font-medium flex items-center gap-2 ${
            message.type === 'success'
              ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
              : 'bg-rose-50 text-rose-800 border border-rose-200'
          }`}
        >
          {message.type === 'success' ? (
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          ) : (
            <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
          )}
          <span>{message.text}</span>
        </div>
      )}

      {/* Filter Section */}
      <div className="bg-white p-5 rounded-xl border border-slate-200/80 shadow-xs space-y-4">
        <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider border-b border-slate-100 pb-2">
          Examination & Subject Parameters
        </h4>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Examination</label>
            <select
              value={selectedExam}
              onChange={(e) => setSelectedExam(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-1.5 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white"
            >
              <option value="">-- Select Exam --</option>
              {exams.map((ex) => (
                <option key={ex._id} value={ex._id}>
                  {ex.title} ({ex.type})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Department</label>
            <select
              value={selectedDept}
              onChange={(e) => {
                setSelectedDept(e.target.value);
                setSelectedCourse('');
                setSelectedSubject('');
              }}
              className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-1.5 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white"
            >
              <option value="">-- Select Dept --</option>
              {departments.map((d) => (
                <option key={d._id} value={d.name}>
                  {d.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Course</label>
            <select
              value={selectedCourse}
              onChange={(e) => {
                setSelectedCourse(e.target.value);
                setSelectedSubject('');
              }}
              className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-1.5 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white"
            >
              <option value="">-- Select Course --</option>
              {filteredCourses.map((c) => (
                <option key={c._id} value={c.name}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Subject</label>
            <select
              value={selectedSubject}
              onChange={(e) => setSelectedSubject(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-1.5 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white"
            >
              <option value="">-- Select Subject --</option>
              {filteredSubjects.map((s) => (
                <option key={s._id} value={s._id}>
                  {s.code} - {s.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex justify-end pt-2">
          <Button onClick={handleFetchStudents} isLoading={loading} variant="primary" size="sm">
            Load Student Roster
          </Button>
        </div>
      </div>

      {/* Result Entry Table */}
      {students.length > 0 && (
        <div className="space-y-4">
          <ResultTable
            students={students}
            resultsState={resultsState}
            onResultChange={handleResultChange}
            disabled={saving}
          />

          <div className="flex justify-end">
            <Button
              onClick={handleSaveResults}
              isLoading={saving}
              variant="success"
              size="lg"
              className="px-6"
            >
              <Save className="w-4 h-4 mr-1.5 inline" /> Publish Examination Results
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Results;
