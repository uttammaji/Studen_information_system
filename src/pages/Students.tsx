import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate, Link } from 'react-router';
import {
  Users,
  Search,
  Plus,
  Download,
  Filter,
  RefreshCw,
  FileSpreadsheet,
  Trash2,
  ChevronDown,
  ChevronUp,
  ChevronLeft,
  ChevronRight,
  Eye,
  Pencil,
} from 'lucide-react';
import { studentService } from '../services/studentService.js';
import { academicService } from '../services/academicService.js';
import { Student, Department, Course, PaginationInfo } from '../types.js';
import Modal from '../components/Modal.js';
import Button from '../components/Button.js';
import Loader from '../components/Loader.js';
import Badge from '../components/Badge.js';
import { useAuth } from '../context/AuthContext.js';

const Students: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  const [students, setStudents] = useState<Student[]>([]);
  const [pagination, setPagination] = useState<PaginationInfo>({
    total: 0,
    page: 1,
    limit: 10,
    totalPages: 1,
  });

  const [departments, setDepartments] = useState<Department[]>([]);
  const [courses, setCourses] = useState<Course[]>([]);

  // Filter States
  const [search, setSearch] = useState<string>(searchParams.get('search') || '');
  const [department, setDepartment] = useState<string>(searchParams.get('department') || '');
  const [course, setCourse] = useState<string>(searchParams.get('course') || '');
  const [status, setStatus] = useState<string>(searchParams.get('status') || '');
  const [semester, setSemester] = useState<string>(searchParams.get('semester') || '');
  const [sortBy, setSortBy] = useState<string>('student_id');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');
  const [showFilters, setShowFilters] = useState<boolean>(true);

  const [loading, setLoading] = useState<boolean>(true);
  const [selectedStudentForDelete, setSelectedStudentForDelete] = useState<Student | null>(null);
  const [isDeleting, setIsDeleting] = useState<boolean>(false);

  useEffect(() => {
    const loadAcademicOptions = async () => {
      try {
        const [dRes, cRes] = await Promise.all([
          academicService.getDepartments(),
          academicService.getCourses(),
        ]);
        if (dRes.success) setDepartments(Array.isArray(dRes.data) ? dRes.data : dRes.data?.departments || []);
        if (cRes.success) setCourses(Array.isArray(cRes.data) ? cRes.data : cRes.data?.courses || []);
      } catch (err) {
        console.error('Failed to load filter dropdown options', err);
      }
    };
    loadAcademicOptions();
  }, []);

  const fetchStudents = async (page = 1) => {
    setLoading(true);
    try {
      const res = await studentService.getStudents({
        page,
        limit: pagination.limit,
        search,
        department,
        course,
        status,
        semester: semester ? parseInt(semester) : undefined,
        sortBy,
        sortOrder,
      });

      if (res.success) {
        setStudents(res.data.students || []);
        setPagination(res.data.pagination || pagination);
      }
    } catch (err) {
      console.error('Error fetching students:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudents(1);
  }, [search, department, course, status, semester, sortBy, sortOrder]);

  const handleSort = (field: string) => {
    if (sortBy === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(field);
      setSortOrder('asc');
    }
  };

  const handleResetFilters = () => {
    setSearch('');
    setDepartment('');
    setCourse('');
    setStatus('');
    setSemester('');
    setSortBy('student_id');
    setSortOrder('asc');
    setSearchParams({});
  };

  const handleDeleteConfirm = async () => {
    if (!selectedStudentForDelete) return;
    setIsDeleting(true);
    try {
      const res = await studentService.deleteStudent(selectedStudentForDelete._id);
      if (res.success) {
        setSelectedStudentForDelete(null);
        fetchStudents(pagination.page);
      }
    } catch (err) {
      console.error('Failed to delete student', err);
    } finally {
      setIsDeleting(false);
    }
  };

  const handleExportCSV = async () => {
    try {
      const blob = await studentService.exportStudentsCSV({ department, course, status });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `students_export_${new Date().toISOString().split('T')[0]}.csv`;
      document.body.appendChild(a);
      a.click();
      a.remove();
    } catch (err) {
      console.error('Failed to export students', err);
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status?.toLowerCase()) {
      case 'active':
        return <Badge variant="success">Active</Badge>;
      case 'inactive':
        return <Badge variant="warning">Inactive</Badge>;
      case 'graduated':
        return <Badge variant="info">Graduated</Badge>;
      case 'suspended':
        return <Badge variant="danger">Suspended</Badge>;
      default:
        return <Badge variant="info">{status || 'Unknown'}</Badge>;
    }
  };

  const SortIcon = ({ field }: { field: string }) => {
    if (sortBy !== field) return null;
    return sortOrder === 'asc' ? (
      <ChevronUp className="w-3 h-3 inline-block ml-1" />
    ) : (
      <ChevronDown className="w-3 h-3 inline-block ml-1" />
    );
  };

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Students</h1>
          <p className="text-sm text-slate-600 mt-1">
            Manage student records and academic information
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleExportCSV}
            className="px-4 py-2 bg-white border border-slate-300 text-slate-700 text-sm font-medium rounded-lg hover:bg-slate-50 flex items-center gap-2"
          >
            <Download className="w-4 h-4" />
            Export
          </button>
          {user?.role === 'admin' && (
            <Link
              to="/students/new"
              className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 flex items-center gap-2"
            >
              <Plus className="w-4 h-4" />
              Add Student
            </Link>
          )}
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg border border-slate-200 p-4">
        <div className="flex items-center justify-between mb-3">
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center gap-2 text-sm font-medium text-slate-700 hover:text-slate-900"
          >
            <Filter className="w-4 h-4" />
            Filters
            {showFilters ? (
              <ChevronUp className="w-4 h-4" />
            ) : (
              <ChevronDown className="w-4 h-4" />
            )}
          </button>
          <button
            onClick={handleResetFilters}
            className="flex items-center gap-2 text-sm text-slate-500 hover:text-slate-700"
          >
            <RefreshCw className="w-3 h-3" />
            Reset
          </button>
        </div>

        {showFilters && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                placeholder="Search students..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-9 pr-3 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            {/* Department */}
            <select
              value={department}
              onChange={(e) => setDepartment(e.target.value)}
              className="px-3 py-2 border border-slate-300 rounded-lg text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
            >
              <option value="">All Departments</option>
              {departments.map((d) => (
                <option key={d._id} value={d.name}>
                  {d.name}
                </option>
              ))}
            </select>

            {/* Course */}
            <select
              value={course}
              onChange={(e) => setCourse(e.target.value)}
              className="px-3 py-2 border border-slate-300 rounded-lg text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
            >
              <option value="">All Courses</option>
              {courses.map((c) => (
                <option key={c._id} value={c.name}>
                  {c.name}
                </option>
              ))}
            </select>

            {/* Status */}
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="px-3 py-2 border border-slate-300 rounded-lg text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
            >
              <option value="">All Statuses</option>
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
              <option value="Graduated">Graduated</option>
              <option value="Suspended">Suspended</option>
            </select>

            {/* Semester */}
            <select
              value={semester}
              onChange={(e) => setSemester(e.target.value)}
              className="px-3 py-2 border border-slate-300 rounded-lg text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
            >
              <option value="">All Semesters</option>
              {[1, 2, 3, 4, 5, 6, 7, 8].map((s) => (
                <option key={s} value={s}>
                  Semester {s}
                </option>
              ))}
            </select>
          </div>
        )}
      </div>

      {/* Table */}
      <div className="bg-white rounded-lg border border-slate-200 overflow-hidden">
        {loading ? (
          <div className="p-8">
            <Loader />
          </div>
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200">
                    <th 
                      className="text-left py-3 px-4 text-xs font-semibold text-slate-500 uppercase cursor-pointer hover:text-slate-700"
                      onClick={() => handleSort('student_id')}
                    >
                      Student ID <SortIcon field="student_id" />
                    </th>
                    <th 
                      className="text-left py-3 px-4 text-xs font-semibold text-slate-500 uppercase cursor-pointer hover:text-slate-700"
                      onClick={() => handleSort('first_name')}
                    >
                      Name <SortIcon field="first_name" />
                    </th>
                    <th className="text-left py-3 px-4 text-xs font-semibold text-slate-500 uppercase">
                      Department
                    </th>
                    <th className="text-left py-3 px-4 text-xs font-semibold text-slate-500 uppercase">
                      Course
                    </th>
                    <th className="text-center py-3 px-4 text-xs font-semibold text-slate-500 uppercase">
                      Semester
                    </th>
                    <th className="text-center py-3 px-4 text-xs font-semibold text-slate-500 uppercase">
                      Status
                    </th>
                    <th className="text-right py-3 px-4 text-xs font-semibold text-slate-500 uppercase">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {students.length === 0 ? (
                    <tr>
                      <td colSpan={7} className="py-12 text-center">
                        <Users className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                        <p className="text-sm text-slate-500">No students found</p>
                        <p className="text-xs text-slate-400 mt-1">Try adjusting your filters</p>
                      </td>
                    </tr>
                  ) : (
                    students.map((student) => (
                      <tr key={student._id} className="hover:bg-slate-50">
                        <td className="py-3 px-4 font-mono text-xs text-slate-600">
                          {student.student_id}
                        </td>
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center">
                              <span className="text-xs font-semibold text-blue-700">
                                {student.first_name?.[0]}{student.last_name?.[0]}
                              </span>
                            </div>
                            <div>
                              <p className="font-medium text-slate-900">
                                {student.first_name} {student.last_name}
                              </p>
                              <p className="text-xs text-slate-500">{student.email}</p>
                            </div>
                          </div>
                        </td>
                        <td className="py-3 px-4 text-slate-700">{student.department}</td>
                        <td className="py-3 px-4 text-slate-700">{student.course}</td>
                        <td className="py-3 px-4 text-center text-slate-700">
                          {student.semester}
                        </td>
                        <td className="py-3 px-4 text-center">
                          {getStatusBadge(student.status)}
                        </td>
                        <td className="py-3 px-4">
                          <div className="flex items-center justify-end gap-1">
                            <button
                              onClick={() => navigate(`/students/${student._id}`)}
                              className="p-1.5 text-slate-500 hover:text-blue-600 hover:bg-blue-50 rounded"
                              title="View"
                            >
                              <Eye className="w-4 h-4" />
                            </button>
                            {(user?.role === 'admin' || user?.role === 'faculty') && (
                              <button
                                onClick={() => navigate(`/students/${student._id}/edit`)}
                                className="p-1.5 text-slate-500 hover:text-blue-600 hover:bg-blue-50 rounded"
                                title="Edit"
                              >
                                <Pencil className="w-4 h-4" />
                              </button>
                            )}
                            {user?.role === 'admin' && (
                              <button
                                onClick={() => setSelectedStudentForDelete(student)}
                                className="p-1.5 text-slate-500 hover:text-red-600 hover:bg-red-50 rounded"
                                title="Delete"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            {pagination.totalPages > 1 && (
              <div className="flex items-center justify-between px-4 py-3 border-t border-slate-200">
                <p className="text-sm text-slate-600">
                  Showing <span className="font-medium">{(pagination.page - 1) * pagination.limit + 1}</span> to{' '}
                  <span className="font-medium">
                    {Math.min(pagination.page * pagination.limit, pagination.total)}
                  </span>{' '}
                  of <span className="font-medium">{pagination.total}</span> students
                </p>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => fetchStudents(pagination.page - 1)}
                    disabled={pagination.page <= 1}
                    className="p-2 text-slate-500 hover:text-slate-700 hover:bg-slate-100 rounded disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <span className="text-sm text-slate-600">
                    Page {pagination.page} of {pagination.totalPages}
                  </span>
                  <button
                    onClick={() => fetchStudents(pagination.page + 1)}
                    disabled={pagination.page >= pagination.totalPages}
                    className="p-2 text-slate-500 hover:text-slate-700 hover:bg-slate-100 rounded disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}
          </>
        )}
      </div>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={!!selectedStudentForDelete}
        onClose={() => setSelectedStudentForDelete(null)}
        title="Delete Student"
      >
        <div className="space-y-4">
          <p className="text-sm text-slate-600">
            Are you sure you want to delete{' '}
            <strong className="text-slate-900">
              {selectedStudentForDelete?.first_name} {selectedStudentForDelete?.last_name}
            </strong>
            ? This action cannot be undone.
          </p>
          <div className="flex justify-end gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setSelectedStudentForDelete(null)}
            >
              Cancel
            </Button>
            <Button
              variant="danger"
              size="sm"
              isLoading={isDeleting}
              onClick={handleDeleteConfirm}
            >
              Delete
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default Students;