import React from 'react';
import { Eye, Edit2, Trash2, ArrowUpDown } from 'lucide-react';
import { Student, PaginationInfo } from '../types.js';
import Badge from './Badge.js';

interface StudentTableProps {
  students: Student[];
  pagination: PaginationInfo;
  onPageChange: (page: number) => void;
  onView: (student: Student) => void;
  onEdit: (student: Student) => void;
  onDelete: (student: Student) => void;
  sortBy: string;
  sortOrder: 'asc' | 'desc';
  onSort: (field: string) => void;
  userRole?: string;
}

const StudentTable: React.FC<StudentTableProps> = ({
  students,
  pagination,
  onPageChange,
  onView,
  onEdit,
  onDelete,
  sortBy,
  sortOrder,
  onSort,
  userRole = 'admin',
}) => {
  const getStatusBadgeVariant = (status: string) => {
    switch (status) {
      case 'Active':
        return 'success';
      case 'Inactive':
        return 'warning';
      case 'Graduated':
        return 'info';
      case 'Suspended':
        return 'danger';
      default:
        return 'neutral';
    }
  };

  return (
    <div className="bg-white rounded-xl border border-slate-200/80 shadow-xs overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead className="bg-slate-50 border-b border-slate-200/80 text-slate-500 font-semibold uppercase tracking-wider">
            <tr>
              <th className="py-3 px-4 cursor-pointer hover:bg-slate-100/80" onClick={() => onSort('student_id')}>
                <div className="flex items-center gap-1">
                  ID <ArrowUpDown className="w-3 h-3 text-slate-400" />
                </div>
              </th>
              <th className="py-3 px-4 cursor-pointer hover:bg-slate-100/80" onClick={() => onSort('first_name')}>
                <div className="flex items-center gap-1">
                  Student Name <ArrowUpDown className="w-3 h-3 text-slate-400" />
                </div>
              </th>
              <th className="py-3 px-4">Department & Course</th>
              <th className="py-3 px-4 text-center">Semester / Year</th>
              <th className="py-3 px-4">Contact</th>
              <th className="py-3 px-4">Status</th>
              <th className="py-3 px-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-slate-700">
            {students.length === 0 ? (
              <tr>
                <td colSpan={7} className="text-center py-8 text-slate-400">
                  No student records match the given criteria.
                </td>
              </tr>
            ) : (
              students.map((st) => (
                <tr key={st._id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="py-3 px-4 font-mono font-bold text-slate-900">{st.student_id}</td>
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2.5">
                      <div className="w-7 h-7 rounded-full bg-blue-100 text-blue-700 font-bold flex items-center justify-center shrink-0">
                        {st.first_name[0]}
                        {st.last_name[0]}
                      </div>
                      <div>
                        <p className="font-semibold text-slate-900">
                          {st.first_name} {st.last_name}
                        </p>
                        <p className="text-[11px] text-slate-400">{st.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <p className="font-medium text-slate-800">{st.department}</p>
                    <p className="text-[11px] text-slate-500">{st.course}</p>
                  </td>
                  <td className="py-3 px-4 text-center font-medium">
                    Sem {st.semester} / Yr {st.year}
                  </td>
                  <td className="py-3 px-4 text-slate-600">{st.phone}</td>
                  <td className="py-3 px-4">
                    <Badge variant={getStatusBadgeVariant(st.status)}>{st.status}</Badge>
                  </td>
                  <td className="py-3 px-4 text-right space-x-1">
                    <button
                      onClick={() => onView(st)}
                      className="p-1.5 text-slate-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all cursor-pointer"
                      title="View Profile"
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                    {userRole === 'admin' && (
                      <button
                        onClick={() => onEdit(st)}
                        className="p-1.5 text-slate-600 hover:text-amber-600 hover:bg-amber-50 rounded-lg transition-all cursor-pointer"
                        title="Edit Student"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                    )}
                    {userRole === 'admin' && (
                      <button
                        onClick={() => onDelete(st)}
                        className="p-1.5 text-slate-600 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-all cursor-pointer"
                        title="Delete Record"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination Controls */}
      {pagination.totalPages > 1 && (
        <div className="px-4 py-3 bg-slate-50 border-t border-slate-100 flex items-center justify-between text-xs text-slate-600">
          <p>
            Showing <span className="font-semibold">{(pagination.page - 1) * pagination.limit + 1}</span> to{' '}
            <span className="font-semibold">
              {Math.min(pagination.page * pagination.limit, pagination.total)}
            </span>{' '}
            of <span className="font-semibold">{pagination.total}</span> students
          </p>
          <div className="flex gap-1">
            <button
              disabled={pagination.page === 1}
              onClick={() => onPageChange(pagination.page - 1)}
              className="px-2.5 py-1 bg-white border border-slate-200 rounded-md font-semibold text-slate-700 hover:bg-slate-100 disabled:opacity-40 cursor-pointer"
            >
              Previous
            </button>
            <span className="px-3 py-1 font-semibold text-slate-800 my-auto">
              Page {pagination.page} of {pagination.totalPages}
            </span>
            <button
              disabled={pagination.page === pagination.totalPages}
              onClick={() => onPageChange(pagination.page + 1)}
              className="px-2.5 py-1 bg-white border border-slate-200 rounded-md font-semibold text-slate-700 hover:bg-slate-100 disabled:opacity-40 cursor-pointer"
            >
              Next
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default StudentTable;
