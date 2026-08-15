import React from 'react';
import { Student } from '../types.js';
import Badge from './Badge.js';

interface ResultRowState {
  studentId: string;
  marksObtained: number;
  totalMarks: number;
  grade: string;
  remarks: string;
}

interface ResultTableProps {
  students: Student[];
  resultsState: Record<string, ResultRowState>;
  onResultChange: (studentId: string, field: keyof ResultRowState, value: any) => void;
  disabled?: boolean;
}

const ResultTable: React.FC<ResultTableProps> = ({
  students,
  resultsState,
  onResultChange,
  disabled = false,
}) => {
  const computeGradeAndStatus = (marks: number, total: number) => {
    if (!total || total <= 0) return { grade: 'F', pass: false };
    const pct = (marks / total) * 100;
    if (pct >= 90) return { grade: 'A+', pass: true };
    if (pct >= 80) return { grade: 'A', pass: true };
    if (pct >= 70) return { grade: 'B', pass: true };
    if (pct >= 60) return { grade: 'C', pass: true };
    if (pct >= 50) return { grade: 'D', pass: true };
    if (pct >= 40) return { grade: 'E', pass: true };
    return { grade: 'F', pass: false };
  };

  return (
    <div className="bg-white rounded-xl border border-slate-200/80 shadow-xs overflow-hidden">
      <div className="p-4 bg-slate-50 border-b border-slate-200/80 flex items-center justify-between">
        <p className="text-xs font-bold text-slate-700 uppercase tracking-wider">
          Marks & Grades Entry ({students.length} Students)
        </p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead className="bg-slate-100/60 text-slate-500 font-semibold uppercase tracking-wider border-b border-slate-200/80">
            <tr>
              <th className="py-3 px-4">Student ID</th>
              <th className="py-3 px-4">Student Name</th>
              <th className="py-3 px-4 w-28">Marks Obtained</th>
              <th className="py-3 px-4 w-28">Total Marks</th>
              <th className="py-3 px-4 text-center w-20">Grade</th>
              <th className="py-3 px-4 text-center w-24">Pass/Fail</th>
              <th className="py-3 px-4">Remarks</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-slate-700">
            {students.length === 0 ? (
              <tr>
                <td colSpan={7} className="text-center py-8 text-slate-400">
                  No students found for this subject/exam filter.
                </td>
              </tr>
            ) : (
              students.map((st) => {
                const res = resultsState[st._id] || {
                  studentId: st._id,
                  marksObtained: 0,
                  totalMarks: 100,
                  grade: 'F',
                  remarks: '',
                };

                const calc = computeGradeAndStatus(res.marksObtained, res.totalMarks);

                return (
                  <tr key={st._id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="py-3 px-4 font-mono font-bold text-slate-900">{st.student_id}</td>
                    <td className="py-3 px-4 font-semibold text-slate-900">
                      {st.first_name} {st.last_name}
                    </td>
                    <td className="py-2 px-4">
                      <input
                        type="number"
                        min="0"
                        max={res.totalMarks || 100}
                        disabled={disabled}
                        value={res.marksObtained}
                        onChange={(e) =>
                          onResultChange(st._id, 'marksObtained', parseFloat(e.target.value) || 0)
                        }
                        className="w-full bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white"
                      />
                    </td>
                    <td className="py-2 px-4">
                      <input
                        type="number"
                        min="1"
                        disabled={disabled}
                        value={res.totalMarks}
                        onChange={(e) =>
                          onResultChange(st._id, 'totalMarks', parseFloat(e.target.value) || 100)
                        }
                        className="w-full bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1 text-xs text-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white"
                      />
                    </td>
                    <td className="py-3 px-4 text-center font-bold font-mono text-slate-800">
                      {calc.grade}
                    </td>
                    <td className="py-3 px-4 text-center">
                      <Badge variant={calc.pass ? 'success' : 'danger'}>
                        {calc.pass ? 'PASS' : 'FAIL'}
                      </Badge>
                    </td>
                    <td className="py-2 px-4">
                      <input
                        type="text"
                        placeholder="Optional remarks"
                        disabled={disabled}
                        value={res.remarks}
                        onChange={(e) => onResultChange(st._id, 'remarks', e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1 text-xs text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white"
                      />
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

export default ResultTable;
