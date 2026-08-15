import React, { useState, useEffect } from 'react';
import { CalendarCheck, Save, CheckCircle2, AlertCircle } from 'lucide-react';
import { academicService } from '../services/academicService.js';
import { studentService } from '../services/studentService.js';
import { attendanceService } from '../services/attendanceService.js';
import { Department, Course, Subject, Student } from '../types.js';
import AttendanceTable from '../components/AttendanceTable.js';
import Button from '../components/Button.js';
import Loader from '../components/Loader.js';

const Attendance: React.FC = () => {
  const [departments, setDepartments] = useState<Department[]>([]);
  const [courses, setCourses] = useState<Course[]>([]);
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [students, setStudents] = useState<Student[]>([]);

  // Selection state
  const [selectedDept, setSelectedDept] = useState<string>('');
  const [selectedCourse, setSelectedCourse] = useState<string>('');
  const [selectedSubject, setSelectedSubject] = useState<string>('');
  const [selectedDate, setSelectedDate] = useState<string>(
    new Date().toISOString().split('T')[0]
  );

  const [attendanceState, setAttendanceState] = useState<
    Record<string, 'present' | 'absent' | 'late'>
  >({});

  const [loading, setLoading] = useState<boolean>(false);
  const [saving, setSaving] = useState<boolean>(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  useEffect(() => {
    const loadAcademicOptions = async () => {
      try {
        const [dRes, cRes, sRes] = await Promise.all([
          academicService.getDepartments(),
          academicService.getCourses(),
          academicService.getSubjects(),
        ]);
        if (dRes.success) setDepartments(Array.isArray(dRes.data) ? dRes.data : dRes.data?.departments || []);
        if (cRes.success) setCourses(Array.isArray(cRes.data) ? cRes.data : cRes.data?.courses || []);
        if (sRes.success) setSubjects(Array.isArray(sRes.data) ? sRes.data : sRes.data?.subjects || []);
      } catch (err) {
        console.error('Failed to load options', err);
      }
    };
    loadAcademicOptions();
  }, []);

  const handleFetchStudents = async () => {
    if (!selectedDept || !selectedCourse || !selectedSubject) {
      setMessage({
        type: 'error',
        text: 'Please select Department, Course, and Subject before loading student roster.',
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
        // Initialize all as present
        const initialState: Record<string, 'present' | 'absent' | 'late'> = {};
        res.data.students.forEach((st: Student) => {
          initialState[st._id] = 'present';
        });
        setAttendanceState(initialState);
      }
    } catch (err) {
      setMessage({ type: 'error', text: 'Error fetching students roster.' });
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = (studentId: string, status: 'present' | 'absent' | 'late') => {
    setAttendanceState((prev) => ({ ...prev, [studentId]: status }));
  };

  const handleSelectAllPresent = () => {
    const newState: Record<string, 'present' | 'absent' | 'late'> = {};
    students.forEach((st) => {
      newState[st._id] = 'present';
    });
    setAttendanceState(newState);
  };

  const handleSaveAttendance = async () => {
    if (!selectedSubject) return;
    setSaving(true);
    setMessage(null);

    const records = Object.entries(attendanceState).map(([studentId, status]) => ({
      student_id: studentId,
      status,
    }));

    try {
      const res = await attendanceService.saveBatchAttendance({
        date: selectedDate,
        subject_id: selectedSubject,
        records,
      });

      if (res.success) {
        setMessage({
          type: 'success',
          text: `Attendance saved successfully for ${records.length} students on ${selectedDate}.`,
        });
      } else {
        setMessage({ type: 'error', text: res.message || 'Failed to submit attendance.' });
      }
    } catch (err: any) {
      setMessage({ type: 'error', text: err.message || 'Error submitting attendance batch.' });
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
            Daily Attendance Management
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Select subject and date to mark or update student attendance records.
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

      {/* Filter Control Section */}
      <div className="bg-white p-5 rounded-xl border border-slate-200/80 shadow-xs space-y-4">
        <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider border-b border-slate-100 pb-2">
          Select Roster Parameters
        </h4>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Date</label>
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-1.5 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white"
            />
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

      {/* Roster & Attendance Table */}
      {students.length > 0 && (
        <div className="space-y-4">
          <AttendanceTable
            students={students}
            attendanceState={attendanceState}
            onStatusChange={handleStatusChange}
            onSelectAllPresent={handleSelectAllPresent}
            disabled={saving}
          />

          <div className="flex justify-end">
            <Button
              onClick={handleSaveAttendance}
              isLoading={saving}
              variant="success"
              size="lg"
              className="px-6"
            >
              <Save className="w-4 h-4 mr-1.5 inline" /> Save Attendance Batch
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Attendance;
