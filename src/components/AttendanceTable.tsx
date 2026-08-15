import React from 'react';
import { Student } from '../types.js';
import Badge from './Badge.js';

interface AttendanceTableProps {
  students: Student[];
  attendanceState: Record<string, 'present' | 'absent' | 'late'>;
  onStatusChange: (studentId: string, status: 'present' | 'absent' | 'late') => void;
  onSelectAllPresent: () => void;
  disabled?: boolean;
}

const AttendanceTable: React.FC<AttendanceTableProps> = ({
  students,
  attendanceState,
  onStatusChange,
  onSelectAllPresent,
  disabled = false,
}) => {
  return (
    <div className="bg-white rounded-xl border border-slate-200/80 shadow-xs overflow-hidden">
      <div className="p-4 bg-slate-50 border-b border-slate-200/80 flex items-center justify-between">
        <p className="text-xs font-bold text-slate-700 uppercase tracking-wider">
          Student List ({students.length})
        </p>
        <button
          onClick={onSelectAllPresent}
          disabled={disabled || students.length === 0}
          className="px-3 py-1 bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-100 rounded-md text-xs font-semibold transition-all disabled:opacity-50 cursor-pointer"
        >
          Mark All Present
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead className="bg-slate-100/60 text-slate-500 font-semibold uppercase tracking-wider border-b border-slate-200/80">
            <tr>
              <th className="py-3 px-4">Student ID</th>
              <th className="py-3 px-4">Name</th>
              <th className="py-3 px-4">Department & Course</th>
              <th className="py-3 px-4 text-center">Status Toggle</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-slate-700">
            {students.length === 0 ? (
              <tr>
                <td colSpan={4} className="text-center py-8 text-slate-400">
                  No students found for selected criteria.
                </td>
              </tr>
            ) : (
              students.map((st) => {
                const currentStatus = attendanceState[st._id] || 'present';
                return (
                  <tr key={st._id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="py-3 px-4 font-mono font-bold text-slate-900">{st.student_id}</td>
                    <td className="py-3 px-4">
                      <p className="font-semibold text-slate-900">
                        {st.first_name} {st.last_name}
                      </p>
                      <p className="text-[11px] text-slate-400">{st.email}</p>
                    </td>
                    <td className="py-3 px-4">
                      <p className="font-medium text-slate-800">{st.department}</p>
                      <p className="text-[11px] text-slate-500">{st.course}</p>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center justify-center gap-2">
                        <button
                          type="button"
                          disabled={disabled}
                          onClick={() => onStatusChange(st._id, 'present')}
                          className={`px-3 py-1 rounded-md font-semibold border transition-all cursor-pointer ${
                            currentStatus === 'present'
                              ? 'bg-emerald-600 text-white border-emerald-600 shadow-xs'
                              : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                          }`}
                        >
                          Present
                        </button>
                        <button
                          type="button"
                          disabled={disabled}
                          onClick={() => onStatusChange(st._id, 'late')}
                          className={`px-3 py-1 rounded-md font-semibold border transition-all cursor-pointer ${
                            currentStatus === 'late'
                              ? 'bg-amber-500 text-white border-amber-500 shadow-xs'
                              : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                          }`}
                        >
                          Late
                        </button>
                        <button
                          type="button"
                          disabled={disabled}
                          onClick={() => onStatusChange(st._id, 'absent')}
                          className={`px-3 py-1 rounded-md font-semibold border transition-all cursor-pointer ${
                            currentStatus === 'absent'
                              ? 'bg-rose-600 text-white border-rose-600 shadow-xs'
                              : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                          }`}
                        >
                          Absent
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AttendanceTable;
