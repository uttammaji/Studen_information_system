import React, { useState, useEffect } from 'react';
import { BookMarked, Plus, Edit2, Trash2 } from 'lucide-react';
import { academicService } from '../services/academicService.js';
import { Subject, Course } from '../types.js';
import Modal from '../components/Modal.js';
import Input from '../components/Input.js';
import Select from '../components/Select.js';
import Button from '../components/Button.js';
import Loader from '../components/Loader.js';
import { useAuth } from '../context/AuthContext.js';

const Subjects: React.FC = () => {
  const { user } = useAuth();
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [modalOpen, setModalOpen] = useState<boolean>(false);
  const [editingSub, setEditingSub] = useState<Subject | null>(null);

  const [code, setCode] = useState('');
  const [name, setName] = useState('');
  const [course, setCourse] = useState('');
  const [semester, setSemester] = useState(1);
  const [credits, setCredits] = useState(4);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [sRes, cRes] = await Promise.all([
        academicService.getSubjects(),
        academicService.getCourses(),
      ]);
      if (sRes.success) setSubjects(Array.isArray(sRes.data) ? sRes.data : sRes.data?.subjects || []);
      if (cRes.success) setCourses(Array.isArray(cRes.data) ? cRes.data : cRes.data?.courses || []);
    } catch (err) {
      console.error('Failed to load subjects', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleOpenModal = (sub?: Subject) => {
    if (sub) {
      setEditingSub(sub);
      setCode(sub.code);
      setName(sub.name);
      setCourse(sub.course);
      setSemester(sub.semester || 1);
      setCredits(sub.credits || 4);
    } else {
      setEditingSub(null);
      setCode('');
      setName('');
      setCourse(courses[0]?.name || '');
      setSemester(1);
      setCredits(4);
    }
    setModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingSub) {
        await academicService.updateSubject(editingSub._id, {
          code,
          name,
          course,
          semester,
          credits,
        });
      } else {
        await academicService.createSubject({
          code,
          name,
          course,
          semester,
          credits,
        });
      }
      setModalOpen(false);
      fetchData();
    } catch (err) {
      console.error('Failed saving subject', err);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Delete subject?')) return;
    try {
      await academicService.deleteSubject(id);
      fetchData();
    } catch (err) {
      console.error('Failed deleting subject', err);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900 tracking-tight">
            Academic Subjects / Modules
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Subject curriculum, credit weightings, and course assignments.
          </p>
        </div>

        {user?.role === 'admin' && (
          <button
            onClick={() => handleOpenModal()}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-xs font-bold shadow-xs flex items-center gap-1.5 transition-all cursor-pointer"
          >
            <Plus className="w-4 h-4" /> Add Subject
          </button>
        )}
      </div>

      {loading ? (
        <Loader label="Loading subject curriculum..." />
      ) : (
        <div className="bg-white rounded-xl border border-slate-200/80 shadow-xs overflow-hidden">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 font-semibold uppercase tracking-wider">
              <tr>
                <th className="py-3 px-4">Subject Code</th>
                <th className="py-3 px-4">Subject Name</th>
                <th className="py-3 px-4">Course</th>
                <th className="py-3 px-4 text-center">Semester</th>
                <th className="py-3 px-4 text-center">Credits</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {subjects.map((s) => (
                <tr key={s._id} className="hover:bg-slate-50">
                  <td className="py-3 px-4 font-mono font-bold text-slate-900">{s.code}</td>
                  <td className="py-3 px-4 font-semibold text-slate-800">{s.name}</td>
                  <td className="py-3 px-4 text-slate-600">{s.course}</td>
                  <td className="py-3 px-4 text-center font-semibold">Sem {s.semester}</td>
                  <td className="py-3 px-4 text-center font-bold text-blue-600">{s.credits} CR</td>
                  <td className="py-3 px-4 text-right space-x-1">
                    {user?.role === 'admin' && (
                      <>
                        <button
                          onClick={() => handleOpenModal(s)}
                          className="p-1.5 text-slate-500 hover:text-amber-600 hover:bg-amber-50 rounded-lg transition-all"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(s._id)}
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

      {/* Subject Modal */}
      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingSub ? 'Edit Subject' : 'Create New Subject'}
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            label="Subject Code *"
            placeholder="e.g. CS-101"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            required
          />
          <Input
            label="Subject Name *"
            placeholder="e.g. Data Structures & Algorithms"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          <Select
            label="Associated Course *"
            value={course}
            onChange={(e) => setCourse(e.target.value)}
            options={courses.map((c) => ({ label: c.name, value: c.name }))}
            required
          />
          <div className="grid grid-cols-2 gap-3">
            <Select
              label="Semester"
              value={semester}
              onChange={(e) => setSemester(parseInt(e.target.value))}
              options={[1, 2, 3, 4, 5, 6, 7, 8].map((s) => ({ label: `Sem ${s}`, value: s }))}
            />
            <Input
              label="Credits"
              type="number"
              value={credits}
              onChange={(e) => setCredits(parseInt(e.target.value) || 3)}
            />
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <Button variant="outline" size="sm" onClick={() => setModalOpen(false)} type="button">
              Cancel
            </Button>
            <Button type="submit" size="sm">
              Save Subject
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default Subjects;
