import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router';
import { ArrowLeft } from 'lucide-react';
import StudentForm from '../components/StudentForm.js';
import { studentService } from '../services/studentService.js';
import Loader from '../components/Loader.js';

const EditStudent: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [studentData, setStudentData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!id) return;
    const fetchStudent = async () => {
      try {
        const res = await studentService.getStudentById(id);
        if (res.success) {
          setStudentData(res.data);
        } else {
          setError('Student record not found.');
        }
      } catch (err) {
        setError('Failed to fetch student record.');
      } finally {
        setLoading(false);
      }
    };
    fetchStudent();
  }, [id]);

  const handleSubmit = async (formData: Record<string, any>) => {
    if (!id) return;
    setIsSubmitting(true);
    setError('');
    try {
      const res = await studentService.updateStudent(id, formData);
      if (res.success) {
        navigate(`/students/${id}`);
      } else {
        setError(res.message || 'Failed to update student record.');
      }
    } catch (err: any) {
      setError(err.message || 'An error occurred during update.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) {
    return <Loader label="Fetching student details for editing..." />;
  }

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="flex items-center gap-3">
        <Link
          to={`/students/${id}`}
          className="p-2 bg-white border border-slate-200 rounded-lg text-slate-600 hover:text-slate-900 transition-all shadow-xs"
        >
          <ArrowLeft className="w-4 h-4" />
        </Link>
        <div>
          <h2 className="text-xl font-extrabold text-slate-900 tracking-tight">
            Edit Student Profile
          </h2>
          <p className="text-xs text-slate-500">
            Update student information, course enrollment, contact, or guardian records.
          </p>
        </div>
      </div>

      {error && (
        <div className="p-3.5 bg-rose-50 border border-rose-200 text-rose-700 rounded-xl text-xs font-medium">
          {error}
        </div>
      )}

      {studentData && (
        <StudentForm
          initialValues={studentData}
          onSubmit={handleSubmit}
          isLoading={isSubmitting}
          buttonText="Update Student Record"
        />
      )}
    </div>
  );
};

export default EditStudent;
