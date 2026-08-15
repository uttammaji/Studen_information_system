import React, { useState, useEffect } from 'react';
import { FileSpreadsheet, Plus, Edit2, Trash2 } from 'lucide-react';
import { academicService } from '../services/academicService.js';
import { Exam } from '../types.js';
import Modal from '../components/Modal.js';
import Input from '../components/Input.js';
import Select from '../components/Select.js';
import Button from '../components/Button.js';
import Loader from '../components/Loader.js';
import Badge from '../components/Badge.js';
import { useAuth } from '../context/AuthContext.js';

const Exams: React.FC = () => {
  const { user } = useAuth();
  const [exams, setExams] = useState<Exam[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [modalOpen, setModalOpen] = useState<boolean>(false);
  const [editingExam, setEditingExam] = useState<Exam | null>(null);

  const [title, setTitle] = useState('');
  const [type, setType] = useState<'Midterm' | 'Final' | 'Quiz' | 'Assignment'>('Midterm');
  const [semester, setSemester] = useState(1);
  const [year, setYear] = useState(2026);
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

  const fetchExams = async () => {
    setLoading(true);
    try {
      const res = await academicService.getExams();
      if (res.success) setExams(Array.isArray(res.data) ? res.data : res.data?.exams || []);
    } catch (err) {
      console.error('Failed to load exams', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchExams();
  }, []);

  const handleOpenModal = (ex?: Exam) => {
    if (ex) {
      setEditingExam(ex);
      setTitle(ex.title);
      setType(ex.type);
      setSemester(ex.semester || 1);
      setYear(ex.year || 2026);
      setStartDate(ex.startDate ? new Date(ex.startDate).toISOString().split('T')[0] : '');
      setEndDate(ex.endDate ? new Date(ex.endDate).toISOString().split('T')[0] : '');
    } else {
      setEditingExam(null);
      setTitle('');
      setType('Midterm');
      setSemester(1);
      setYear(2026);
      setStartDate('');
      setEndDate('');
    }
    setModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingExam) {
        await academicService.updateExam(editingExam._id, {
          title,
          type,
          semester,
          year,
          startDate,
          endDate,
        });
      } else {
        await academicService.createExam({
          title,
          type,
          semester,
          year,
          startDate,
          endDate,
        });
      }
      setModalOpen(false);
      fetchExams();
    } catch (err) {
      console.error('Failed saving exam', err);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Delete exam schedule?')) return;
    try {
      await academicService.deleteExam(id);
      fetchExams();
    } catch (err) {
      console.error('Failed deleting exam', err);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900 tracking-tight">
            Examinations & Schedules
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Configure examination periods, midterms, finals, and grading terms.
          </p>
        </div>

        {(user?.role === 'admin' || user?.role === 'faculty') && (
          <button
            onClick={() => handleOpenModal()}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-xs font-bold shadow-xs flex items-center gap-1.5 transition-all cursor-pointer"
          >
            <Plus className="w-4 h-4" /> Create Exam Event
          </button>
        )}
      </div>

      {loading ? (
        <Loader label="Loading examination schedules..." />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {exams.map((ex) => (
            <div
              key={ex._id}
              className="bg-white p-5 rounded-xl border border-slate-200/80 shadow-xs flex flex-col justify-between space-y-4"
            >
              <div>
                <div className="flex items-center justify-between">
                  <Badge
                    variant={
                      ex.type === 'Final'
                        ? 'danger'
                        : ex.type === 'Midterm'
                        ? 'warning'
                        : 'info'
                    }
                  >
                    {ex.type}
                  </Badge>
                  <span className="text-[11px] font-mono font-bold text-slate-400">
                    Sem {ex.semester} / {ex.year}
                  </span>
                </div>

                <h3 className="text-base font-extrabold text-slate-900 mt-3">{ex.title}</h3>
                <p className="text-xs text-slate-500 mt-1">
                  Duration:{' '}
                  {ex.startDate ? new Date(ex.startDate).toLocaleDateString() : 'TBD'} -{' '}
                  {ex.endDate ? new Date(ex.endDate).toLocaleDateString() : 'TBD'}
                </p>
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                <span className="text-[10px] font-bold text-emerald-600 uppercase bg-emerald-50 px-2 py-0.5 rounded-md">
                  Active Status
                </span>

                {(user?.role === 'admin' || user?.role === 'faculty') && (
                  <div className="flex gap-1">
                    <button
                      onClick={() => handleOpenModal(ex)}
                      className="p-1.5 text-slate-500 hover:text-amber-600 hover:bg-amber-50 rounded-lg transition-all"
                    >
                      <Edit2 className="w-4 h-4" />
                    </button>
                    {user?.role === 'admin' && (
                      <button
                        onClick={() => handleDelete(ex._id)}
                        className="p-1.5 text-slate-500 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-all"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Exam Modal */}
      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingExam ? 'Edit Examination' : 'Create Examination Schedule'}
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            label="Examination Title *"
            placeholder="e.g. Spring 2026 Midterm Exams"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
          <Select
            label="Examination Type"
            value={type}
            onChange={(e: any) => setType(e.target.value)}
            options={[
              { label: 'Midterm', value: 'Midterm' },
              { label: 'Final', value: 'Final' },
              { label: 'Quiz', value: 'Quiz' },
              { label: 'Assignment', value: 'Assignment' },
            ]}
          />
          <div className="grid grid-cols-2 gap-3">
            <Select
              label="Semester"
              value={semester}
              onChange={(e) => setSemester(parseInt(e.target.value))}
              options={[1, 2, 3, 4, 5, 6, 7, 8].map((s) => ({ label: `Sem ${s}`, value: s }))}
            />
            <Input
              label="Year"
              type="number"
              value={year}
              onChange={(e) => setYear(parseInt(e.target.value) || 2026)}
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <Input
              label="Start Date"
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
            />
            <Input
              label="End Date"
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
            />
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <Button variant="outline" size="sm" onClick={() => setModalOpen(false)} type="button">
              Cancel
            </Button>
            <Button type="submit" size="sm">
              Save Exam
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default Exams;
