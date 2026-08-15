import React, { useState, useEffect } from 'react';
import { BookOpen, Plus, Edit2, Trash2 } from 'lucide-react';
import { academicService } from '../services/academicService.js';
import { Course, Department } from '../types.js';
import Modal from '../components/Modal.js';
import Input from '../components/Input.js';
import Select from '../components/Select.js';
import Button from '../components/Button.js';
import Loader from '../components/Loader.js';
import { useAuth } from '../context/AuthContext.js';

const Courses: React.FC = () => {
  const { user } = useAuth();
  const [courses, setCourses] = useState<Course[]>([]);
  const [departments, setDepartments] = useState<Department[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [modalOpen, setModalOpen] = useState<boolean>(false);
  const [editingCourse, setEditingCourse] = useState<Course | null>(null);

  const [code, setCode] = useState('');
  const [name, setName] = useState('');
  const [department, setDepartment] = useState('');
  const [durationYears, setDurationYears] = useState(4);
  const [totalSemesters, setTotalSemesters] = useState(8);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [cRes, dRes] = await Promise.all([
        academicService.getCourses(),
        academicService.getDepartments(),
      ]);
      if (cRes.success) setCourses(Array.isArray(cRes.data) ? cRes.data : cRes.data?.courses || []);
      if (dRes.success) setDepartments(Array.isArray(dRes.data) ? dRes.data : dRes.data?.departments || []);
    } catch (err) {
      console.error('Failed to load courses', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleOpenModal = (crs?: Course) => {
    if (crs) {
      setEditingCourse(crs);
      setCode(crs.code);
      setName(crs.name);
      setDepartment(crs.department);
      setDurationYears(crs.durationYears || 4);
      setTotalSemesters(crs.totalSemesters || 8);
    } else {
      setEditingCourse(null);
      setCode('');
      setName('');
      setDepartment(departments[0]?.name || '');
      setDurationYears(4);
      setTotalSemesters(8);
    }
    setModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingCourse) {
        await academicService.updateCourse(editingCourse._id, {
          code,
          name,
          department,
          durationYears,
          totalSemesters,
        });
      } else {
        await academicService.createCourse({
          code,
          name,
          department,
          durationYears,
          totalSemesters,
        });
      }
      setModalOpen(false);
      fetchData();
    } catch (err) {
      console.error('Failed saving course', err);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Delete this course program?')) return;
    try {
      await academicService.deleteCourse(id);
      fetchData();
    } catch (err) {
      console.error('Failed to delete course', err);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900 tracking-tight">Academic Courses</h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Degree programs, duration, and course specifications.
          </p>
        </div>

        {user?.role === 'admin' && (
          <button
            onClick={() => handleOpenModal()}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-xs font-bold shadow-xs flex items-center gap-1.5 transition-all cursor-pointer"
          >
            <Plus className="w-4 h-4" /> Add Course
          </button>
        )}
      </div>

      {loading ? (
        <Loader label="Loading degree programs..." />
      ) : (
        <div className="bg-white rounded-xl border border-slate-200/80 shadow-xs overflow-hidden">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 font-semibold uppercase tracking-wider">
              <tr>
                <th className="py-3 px-4">Course Code</th>
                <th className="py-3 px-4">Program Name</th>
                <th className="py-3 px-4">Department</th>
                <th className="py-3 px-4 text-center">Duration</th>
                <th className="py-3 px-4 text-center">Total Semesters</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {courses.map((c) => (
                <tr key={c._id} className="hover:bg-slate-50">
                  <td className="py-3 px-4 font-mono font-bold text-slate-900">{c.code}</td>
                  <td className="py-3 px-4 font-semibold text-slate-800">{c.name}</td>
                  <td className="py-3 px-4 text-slate-600">{c.department}</td>
                  <td className="py-3 px-4 text-center">{c.durationYears} Years</td>
                  <td className="py-3 px-4 text-center font-semibold">{c.totalSemesters} Semesters</td>
                  <td className="py-3 px-4 text-right space-x-1">
                    {user?.role === 'admin' && (
                      <>
                        <button
                          onClick={() => handleOpenModal(c)}
                          className="p-1.5 text-slate-500 hover:text-amber-600 hover:bg-amber-50 rounded-lg transition-all"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(c._id)}
                          className="p-1.5 text-slate-500 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-all"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Course Modal */}
      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingCourse ? 'Edit Course' : 'Create New Course'}
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            label="Course Code *"
            placeholder="e.g. BTECH-CSE"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            required
          />
          <Input
            label="Course Name *"
            placeholder="e.g. Bachelor of Technology in CS"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          <Select
            label="Department *"
            value={department}
            onChange={(e) => setDepartment(e.target.value)}
            options={departments.map((d) => ({ label: d.name, value: d.name }))}
            required
          />
          <div className="grid grid-cols-2 gap-3">
            <Input
              label="Duration (Years)"
              type="number"
              value={durationYears}
              onChange={(e) => setDurationYears(parseInt(e.target.value) || 4)}
            />
            <Input
              label="Total Semesters"
              type="number"
              value={totalSemesters}
              onChange={(e) => setTotalSemesters(parseInt(e.target.value) || 8)}
            />
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <Button variant="outline" size="sm" onClick={() => setModalOpen(false)} type="button">
              Cancel
            </Button>
            <Button type="submit" size="sm">
              Save Course
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default Courses;
