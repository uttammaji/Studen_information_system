import React, { useState, useEffect } from 'react';
import { Building2, Plus, Edit2, Trash2, BookOpen } from 'lucide-react';
import { academicService } from '../services/academicService.js';
import { Department } from '../types.js';
import Modal from '../components/Modal.js';
import Input from '../components/Input.js';
import Button from '../components/Button.js';
import Loader from '../components/Loader.js';
import { useAuth } from '../context/AuthContext.js';

const Departments: React.FC = () => {
  const { user } = useAuth();
  const [departments, setDepartments] = useState<Department[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [modalOpen, setModalOpen] = useState<boolean>(false);
  const [editingDept, setEditingDept] = useState<Department | null>(null);

  const [code, setCode] = useState('');
  const [name, setName] = useState('');
  const [headOfDept, setHeadOfDept] = useState('');
  const [description, setDescription] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const fetchDepartments = async () => {
    setLoading(true);
    try {
      const res = await academicService.getDepartments();
      if (res.success) {
        const list = Array.isArray(res.data) ? res.data : res.data?.departments || [];
        setDepartments(list);
      }
    } catch (err) {
      console.error('Failed to load departments', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDepartments();
  }, []);

  const handleOpenModal = (dept?: Department) => {
    if (dept) {
      setEditingDept(dept);
      setCode(dept.code);
      setName(dept.name);
      setHeadOfDept(dept.headOfDepartment || '');
      setDescription(dept.description || '');
    } else {
      setEditingDept(null);
      setCode('');
      setName('');
      setHeadOfDept('');
      setDescription('');
    }
    setModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      if (editingDept) {
        await academicService.updateDepartment(editingDept._id, {
          code,
          name,
          headOfDepartment: headOfDept,
          description,
        });
      } else {
        await academicService.createDepartment({
          code,
          name,
          headOfDepartment: headOfDept,
          description,
        });
      }
      setModalOpen(false);
      fetchDepartments();
    } catch (err) {
      console.error('Failed saving department', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Are you sure you want to delete this department?')) return;
    try {
      await academicService.deleteDepartment(id);
      fetchDepartments();
    } catch (err) {
      console.error('Failed to delete department', err);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900 tracking-tight">
            Academic Departments
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Manage university departments, faculty leaders, and degree programs.
          </p>
        </div>

        {user?.role === 'admin' && (
          <button
            onClick={() => handleOpenModal()}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-xs font-bold shadow-xs flex items-center gap-1.5 transition-all cursor-pointer"
          >
            <Plus className="w-4 h-4" /> Add Department
          </button>
        )}
      </div>

      {loading ? (
        <Loader label="Loading academic departments..." />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {departments.map((d) => (
            <div
              key={d._id}
              className="bg-white p-5 rounded-xl border border-slate-200/80 shadow-xs flex flex-col justify-between space-y-4 hover:shadow-md transition-all"
            >
              <div>
                <div className="flex items-start justify-between">
                  <div className="p-2.5 bg-blue-50 text-blue-600 rounded-lg">
                    <Building2 className="w-5 h-5" />
                  </div>
                  <span className="font-mono text-xs font-bold bg-slate-100 text-slate-700 px-2 py-0.5 rounded-md">
                    {d.code}
                  </span>
                </div>

                <h3 className="text-base font-extrabold text-slate-900 mt-3">{d.name}</h3>
                <p className="text-xs text-slate-500 mt-1 line-clamp-2">
                  {d.description || 'No description provided.'}
                </p>
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                <div>
                  <span className="text-[10px] text-slate-400 uppercase font-semibold block">HEAD OF DEPT</span>
                  <span className="font-semibold text-slate-800">{d.headOfDepartment || 'Unassigned'}</span>
                </div>

                {user?.role === 'admin' && (
                  <div className="flex gap-1">
                    <button
                      onClick={() => handleOpenModal(d)}
                      className="p-1.5 text-slate-500 hover:text-amber-600 hover:bg-amber-50 rounded-lg transition-all cursor-pointer"
                    >
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(d._id)}
                      className="p-1.5 text-slate-500 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-all cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Department Modal */}
      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingDept ? 'Edit Department' : 'Create New Department'}
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            label="Department Code *"
            placeholder="e.g. CS"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            required
          />
          <Input
            label="Department Name *"
            placeholder="e.g. Computer Science & Engineering"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          <Input
            label="Head of Department"
            placeholder="e.g. Dr. Alan Turing"
            value={headOfDept}
            onChange={(e) => setHeadOfDept(e.target.value)}
          />
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Description</label>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white"
              placeholder="Department description or overview..."
            />
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <Button variant="outline" size="sm" onClick={() => setModalOpen(false)} type="button">
              Cancel
            </Button>
            <Button type="submit" isLoading={isSubmitting} size="sm">
              {editingDept ? 'Update Department' : 'Create Department'}
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default Departments;
