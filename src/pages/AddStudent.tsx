import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router';
import { ArrowLeft, UserPlus } from 'lucide-react';
import StudentForm from '../components/StudentForm.js';
import { studentService } from '../services/studentService.js';

const AddStudent: React.FC = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (formData: Record<string, any>) => {
    setLoading(true);
    setError('');
    try {
      const res = await studentService.createStudent(formData);
      if (res.success) {
        navigate('/students');
      } else {
        setError(res.message || 'Failed to create student record.');
      }
    } catch (err: any) {
      setError(err.message || 'An error occurred during submission.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="flex items-center gap-3">
        <Link
          to="/students"
          className="p-2 bg-white border border-slate-200 rounded-lg text-slate-600 hover:text-slate-900 transition-all shadow-xs"
        >
          <ArrowLeft className="w-4 h-4" />
        </Link>
        <div>
          <h2 className="text-xl font-extrabold text-slate-900 tracking-tight">
            New Student Enrollment
          </h2>
          <p className="text-xs text-slate-500">
            Register a new student record into the campus system database.
          </p>
        </div>
      </div>

      {error && (
        <div className="p-3.5 bg-rose-50 border border-rose-200 text-rose-700 rounded-xl text-xs font-medium">
          {error}
        </div>
      )}

      <StudentForm onSubmit={handleSubmit} isLoading={loading} buttonText="Register Student" />
    </div>
  );
};

export default AddStudent;
