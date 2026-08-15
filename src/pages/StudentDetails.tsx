import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router';
import {
  ArrowLeft,
  Edit2,
  CalendarCheck,
  Award,
  User,
  Phone,
  Mail,
  MapPin,
  Shield,
  Printer,
  GraduationCap,
  BookOpen,
  Users,
  ChevronRight,
  Download,
} from 'lucide-react';
import { studentService } from '../services/studentService.js';
import { attendanceService } from '../services/attendanceService.js';
import { resultService } from '../services/resultService.js';
import { Student, AttendanceRecord, Result } from '../types.js';
import Loader from '../components/Loader.js';
import Badge from '../components/Badge.js';
import { useAuth } from '../context/AuthContext.js';

const StudentDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [student, setStudent] = useState<Student | null>(null);
  const [attendance, setAttendance] = useState<AttendanceRecord[]>([]);
  const [results, setResults] = useState<Result[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [activeTab, setActiveTab] = useState<'overview' | 'attendance' | 'results'>('overview');

  useEffect(() => {
    if (!id) return;
    
    const fetchFullData = async () => {
      setLoading(true);
      try {
        const [stRes, attRes, resRes] = await Promise.all([
          studentService.getStudentById(id),
          attendanceService.getStudentAttendance(id),
          resultService.getStudentResults(id),
        ]);

        if (stRes.success) setStudent(stRes.data?.student || stRes.data);
        if (attRes.success) setAttendance(Array.isArray(attRes.data) ? attRes.data : attRes.data?.records || []);
        if (resRes.success) setResults(Array.isArray(resRes.data) ? resRes.data : resRes.data?.results || []);
      } catch (err) {
        console.error('Failed to load student profile:', err);
      } finally {
        setLoading(false);
      }
    };
    
    fetchFullData();
  }, [id]);

  if (loading) {
    return <Loader />;
  }

  if (!student) {
    return (
      <div className="text-center py-12">
        <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <Users className="w-8 h-8 text-slate-400" />
        </div>
        <h3 className="text-lg font-semibold text-slate-900">Student Not Found</h3>
        <p className="text-sm text-slate-500 mt-1">The student record you're looking for doesn't exist.</p>
        <Link 
          to="/students" 
          className="inline-flex items-center gap-2 mt-4 px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Students
        </Link>
      </div>
    );
  }

  const totalAttendance = attendance.length;
  const presentCount = attendance.filter((a) => a.status === 'present').length;
  const attendanceRate = totalAttendance > 0 ? ((presentCount / totalAttendance) * 100).toFixed(1) : '0.0';
  
  const averageGrade = results.length > 0 
    ? (results.reduce((sum, r) => {
        const marksObtained = r.marksObtained || 0;
        const totalMarks = r.totalMarks || 1;
        return sum + (marksObtained / totalMarks) * 100;
      }, 0) / results.length).toFixed(1)
    : '0.0';

  const tabs = [
    { id: 'overview' as const, label: 'Overview', icon: User },
    { id: 'attendance' as const, label: `Attendance (${attendanceRate}%)`, icon: CalendarCheck },
    { id: 'results' as const, label: `Results (${results.length})`, icon: Award },
  ];

  // Get address safely
  const getAddress = () => {
    if (!student.address) return 'Not provided';
    if (typeof student.address === 'string') return student.address;
    const addr = student.address as any;
    return addr.street ? `${addr.street}, ${addr.city}, ${addr.state} ${addr.zipCode}` : 'Not provided';
  };

  // Get guardian info safely
  const guardian = (student as any).guardian;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-lg border border-slate-200 p-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div className="flex items-center gap-4">
            <Link
              to="/students"
              className="p-2 bg-slate-100 hover:bg-slate-200 rounded-lg text-slate-600 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
            </Link>
            
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-blue-100 rounded-full flex items-center justify-center">
                <span className="text-lg font-bold text-blue-700">
                  {student.first_name?.[0]}{student.last_name?.[0]}
                </span>
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-xl font-bold text-slate-900">
                    {student.first_name} {student.last_name}
                  </h2>
                  <Badge variant="success">
                    {student.status}
                  </Badge>
                </div>
                <div className="flex items-center gap-3 mt-1 text-sm text-slate-500">
                  <span className="font-mono text-xs">{student.student_id}</span>
                  <span>•</span>
                  <span>{student.department}</span>
                  <span>•</span>
                  <span>Semester {student.semester}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => window.print()}
              className="px-4 py-2 bg-white border border-slate-300 text-slate-700 text-sm font-medium rounded-lg hover:bg-slate-50 flex items-center gap-2"
            >
              <Printer className="w-4 h-4" />
              Print
            </button>
            {(user?.role === 'admin' || user?.role === 'faculty') && (
              <Link
                to={`/students/${student._id}/edit`}
                className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 flex items-center gap-2"
              >
                <Edit2 className="w-4 h-4" />
                Edit Profile
              </Link>
            )}
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-6 pt-6 border-t border-slate-200">
          <div>
            <p className="text-xs text-slate-500 mb-1">Attendance Rate</p>
            <p className="text-2xl font-bold text-slate-900">{attendanceRate}%</p>
          </div>
          <div>
            <p className="text-xs text-slate-500 mb-1">Average Score</p>
            <p className="text-2xl font-bold text-slate-900">{averageGrade}%</p>
          </div>
          <div>
            <p className="text-xs text-slate-500 mb-1">Total Results</p>
            <p className="text-2xl font-bold text-slate-900">{results.length}</p>
          </div>
          <div>
            <p className="text-xs text-slate-500 mb-1">Academic Year</p>
            <p className="text-2xl font-bold text-slate-900">{student.year || 'N/A'}</p>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-lg border border-slate-200">
        <div className="flex border-b border-slate-200">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
                  activeTab === tab.id
                    ? 'border-blue-600 text-blue-600'
                    : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'
                }`}
              >
                <Icon className="w-4 h-4" />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div className="p-6">
            <div className="grid md:grid-cols-2 gap-6">
              {/* Personal Information */}
              <div>
                <h3 className="text-sm font-semibold text-slate-900 mb-4">Personal Information</h3>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <Mail className="w-4 h-4 text-slate-400" />
                    <div>
                      <p className="text-xs text-slate-500">Email</p>
                      <p className="text-sm font-medium text-slate-900">{student.email}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone className="w-4 h-4 text-slate-400" />
                    <div>
                      <p className="text-xs text-slate-500">Phone</p>
                      <p className="text-sm font-medium text-slate-900">{student.phone || 'Not provided'}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <User className="w-4 h-4 text-slate-400" />
                    <div>
                      <p className="text-xs text-slate-500">Gender</p>
                      <p className="text-sm font-medium text-slate-900">{student.gender || 'Not specified'}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <MapPin className="w-4 h-4 text-slate-400" />
                    <div>
                      <p className="text-xs text-slate-500">Address</p>
                      <p className="text-sm font-medium text-slate-900">{getAddress()}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Academic Information */}
              <div>
                <h3 className="text-sm font-semibold text-slate-900 mb-4">Academic Information</h3>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <GraduationCap className="w-4 h-4 text-slate-400" />
                    <div>
                      <p className="text-xs text-slate-500">Department</p>
                      <p className="text-sm font-medium text-slate-900">{student.department}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <BookOpen className="w-4 h-4 text-slate-400" />
                    <div>
                      <p className="text-xs text-slate-500">Course</p>
                      <p className="text-sm font-medium text-slate-900">{student.course}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Shield className="w-4 h-4 text-slate-400" />
                    <div>
                      <p className="text-xs text-slate-500">Semester & Year</p>
                      <p className="text-sm font-medium text-slate-900">
                        Semester {student.semester}, Year {student.year}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Guardian Information */}
                {guardian && (
                  <div className="mt-6 p-4 bg-slate-50 rounded-lg">
                    <h4 className="text-sm font-semibold text-slate-900 mb-3">Guardian Information</h4>
                    <div className="space-y-2">
                      <p className="text-sm text-slate-700">
                        <span className="font-medium">{guardian.name || 'Not provided'}</span>
                        {guardian.relation && (
                          <span className="text-slate-500"> ({guardian.relation})</span>
                        )}
                      </p>
                      {guardian.phone && (
                        <p className="text-sm text-slate-600">Phone: {guardian.phone}</p>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Attendance Tab */}
        {activeTab === 'attendance' && (
          <div className="p-6">
            {attendance.length === 0 ? (
              <div className="text-center py-12">
                <CalendarCheck className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                <p className="text-sm text-slate-500">No attendance records found</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-slate-200">
                      <th className="text-left py-3 px-4 text-xs font-semibold text-slate-500 uppercase">Date</th>
                      <th className="text-left py-3 px-4 text-xs font-semibold text-slate-500 uppercase">Subject</th>
                      <th className="text-left py-3 px-4 text-xs font-semibold text-slate-500 uppercase">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {attendance.map((record) => (
                      <tr key={record._id} className="hover:bg-slate-50">
                        <td className="py-3 px-4 text-slate-900">
                          {new Date(record.date).toLocaleDateString('en-US', {
                            year: 'numeric',
                            month: 'short',
                            day: 'numeric'
                          })}
                        </td>
                        <td className="py-3 px-4 text-slate-700">
                          {record.subject || 'N/A'}
                        </td>
                        <td className="py-3 px-4">
                          <Badge
                            variant={
                              record.status === 'present' ? 'success' :
                              record.status === 'late' ? 'warning' : 'danger'
                            }
                          >
                            {record.status}
                          </Badge>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* Results Tab */}
        {activeTab === 'results' && (
          <div className="p-6">
            {results.length === 0 ? (
              <div className="text-center py-12">
                <Award className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                <p className="text-sm text-slate-500">No results found</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-slate-200">
                      <th className="text-left py-3 px-4 text-xs font-semibold text-slate-500 uppercase">Exam</th>
                      <th className="text-left py-3 px-4 text-xs font-semibold text-slate-500 uppercase">Subject</th>
                      <th className="text-center py-3 px-4 text-xs font-semibold text-slate-500 uppercase">Marks</th>
                      <th className="text-center py-3 px-4 text-xs font-semibold text-slate-500 uppercase">Grade</th>
                      <th className="text-center py-3 px-4 text-xs font-semibold text-slate-500 uppercase">Result</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {results.map((result) => (
                      <tr key={result._id} className="hover:bg-slate-50">
                        <td className="py-3 px-4 text-slate-900 font-medium">
                          {(result as any).exam_id?.title || (result as any).examTitle || 'Examination'}
                        </td>
                        <td className="py-3 px-4 text-slate-700">
                          {(result as any).subject_id?.name || (result as any).subjectName || result.subject || 'N/A'}
                        </td>
                        <td className="py-3 px-4 text-center">
                          <span className="font-semibold text-slate-900">{result.marksObtained || 0}</span>
                          <span className="text-slate-400"> / {result.totalMarks || 0}</span>
                        </td>
                        <td className="py-3 px-4 text-center">
                          <span className="font-bold text-blue-600">{result.grade || 'N/A'}</span>
                        </td>
                        <td className="py-3 px-4 text-center">
                          <Badge variant={result.grade && result.grade !== 'F' ? 'success' : 'danger'}>
                            {result.grade && result.grade !== 'F' ? 'Pass' : 'Fail'}
                          </Badge>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default StudentDetails;