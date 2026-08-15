import React, { useState, useEffect } from "react";
import {
  Users,
  GraduationCap,
  CalendarCheck,
  Award,
  Plus,
  BookOpen,
  ArrowRight,
  UserCheck,
  CheckCircle2,
  TrendingUp,
  AlertTriangle,
  Building2,
  FileSpreadsheet,
  Bell,
  ShieldCheck,
  Clock,
  ChevronRight,
  Download,
  Filter,
  Search,
  MoreVertical,
  ChevronDown,
} from "lucide-react";
import { Link } from "react-router";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  Legend,
} from "recharts";
import { dashboardService } from "../services/dashboardService.js";
import StatCard from "../components/StatCard.js";
import Loader from "../components/Loader.js";
import Badge from "../components/Badge.js";
import { useAuth } from "../context/AuthContext.js";

const COLORS = ["#3b82f6", "#10b981", "#f59e0b", "#8b5cf6", "#ec4899", "#06b6d4"];

// Sample data for development
const sampleDeptData = [
  { name: "CSE", students: 450 },
  { name: "ECE", students: 320 },
  { name: "MECH", students: 280 },
  { name: "CIVIL", students: 210 },
  { name: "IT", students: 380 },
  { name: "EEE", students: 190 },
];

const sampleAttendanceTrend = [
  { month: "Jan", rate: 92 },
  { month: "Feb", rate: 88 },
  { month: "Mar", rate: 95 },
  { month: "Apr", rate: 85 },
  { month: "May", rate: 90 },
  { month: "Jun", rate: 93 },
  { month: "Jul", rate: 87 },
  { month: "Aug", rate: 91 },
];

const samplePassRates = [
  { name: "CSE", passRate: 92 },
  { name: "ECE", passRate: 88 },
  { name: "MECH", passRate: 85 },
  { name: "CIVIL", passRate: 90 },
  { name: "IT", passRate: 94 },
  { name: "EEE", passRate: 86 },
];

const Dashboard: React.FC = () => {
  const { user } = useAuth();
  const role = user?.role || "student";

  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        setLoading(true);
        setError(null);
        const res = await dashboardService.getSummary();
        if (res.success) {
          setData(res.data);
        } else {
          // Use sample data if API fails
          setData({
            overview: {
              totalStudents: 2847,
              activeStudents: 2650,
              totalDepartments: 6,
              totalCourses: 24,
              totalFaculty: 156,
              averageAttendanceRate: 92.4,
            },
            charts: {
              studentsByDepartment: sampleDeptData,
              attendanceTrend: sampleAttendanceTrend,
              passRates: samplePassRates,
            },
            recentStudents: [
              { _id: "1", first_name: "John", last_name: "Doe", student_id: "STU2026-001", department: "CSE" },
              { _id: "2", first_name: "Jane", last_name: "Smith", student_id: "STU2026-002", department: "ECE" },
              { _id: "3", first_name: "Mike", last_name: "Johnson", student_id: "STU2026-003", department: "IT" },
              { _id: "4", first_name: "Sarah", last_name: "Williams", student_id: "STU2026-004", department: "MECH" },
              { _id: "5", first_name: "David", last_name: "Brown", student_id: "STU2026-005", department: "CIVIL" },
            ],
          });
        }
      } catch (err) {
        console.error("Failed to load dashboard:", err);
        setError("Failed to load dashboard data. Using sample data.");
        // Use sample data if API fails
        setData({
          overview: {
            totalStudents: 2847,
            activeStudents: 2650,
            totalDepartments: 6,
            totalCourses: 24,
            totalFaculty: 156,
            averageAttendanceRate: 92.4,
          },
          charts: {
            studentsByDepartment: sampleDeptData,
            attendanceTrend: sampleAttendanceTrend,
            passRates: samplePassRates,
          },
          recentStudents: [],
        });
      } finally {
        setLoading(false);
      }
    };
    fetchDashboard();
  }, []);

  if (loading) {
    return <Loader />;
  }

  const overview = data?.overview || {
    totalStudents: 0,
    activeStudents: 0,
    totalDepartments: 0,
    totalCourses: 0,
    totalFaculty: 0,
    averageAttendanceRate: 0,
  };

  const deptDistribution = data?.charts?.studentsByDepartment?.length > 0 
    ? data.charts.studentsByDepartment 
    : sampleDeptData;
    
  const monthlyAttendance = data?.charts?.attendanceTrend?.length > 0 
    ? data.charts.attendanceTrend 
    : sampleAttendanceTrend;
    
  const passRatesData = data?.charts?.passRates?.length > 0 
    ? data.charts.passRates 
    : samplePassRates;
    
  const recentStudents = data?.recentStudents || [];

  // Custom Tooltip
  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white border border-slate-200 rounded-lg shadow-lg p-3">
          <p className="text-sm font-semibold text-slate-900">{label}</p>
          {payload.map((entry: any, index: number) => (
            <p key={index} className="text-xs text-slate-600">
              {entry.name}: <span className="font-semibold">{entry.value}</span>
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  // Admin View
  if (role === "admin") {
    return (
      <div className="space-y-6">
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Dashboard</h1>
            <p className="text-sm text-slate-600 mt-1">
              Welcome back, {user?.name}. Here's what's happening at your institution.
            </p>
          </div>
          <div className="flex gap-2">
            <button className="px-4 py-2 bg-white border border-slate-300 text-slate-700 text-sm font-medium rounded-lg hover:bg-slate-50 flex items-center gap-2">
              <Download className="w-4 h-4" />
              Export
            </button>
            <Link
              to="/students/new"
              className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 flex items-center gap-2"
            >
              <Plus className="w-4 h-4" />
              Add Student
            </Link>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            title="Total Students"
            value={overview.totalStudents}
            subtitle={`${overview.activeStudents} active`}
            icon={<Users className="w-5 h-5" />}
            color="blue"
          />
          <StatCard
            title="Attendance Rate"
            value={`${overview.averageAttendanceRate}%`}
            subtitle="Institution-wide"
            icon={<CalendarCheck className="w-5 h-5" />}
            color="emerald"
          />
          <StatCard
            title="Departments"
            value={overview.totalDepartments}
            subtitle={`${overview.totalCourses} courses`}
            icon={<Building2 className="w-5 h-5" />}
            color="purple"
          />
          <StatCard
            title="Faculty Members"
            value={overview.totalFaculty}
            subtitle="Active instructors"
            icon={<UserCheck className="w-5 h-5" />}
            color="amber"
          />
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Enrollment Chart */}
          <div className="lg:col-span-2 bg-white rounded-lg border border-slate-200 p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-sm font-semibold text-slate-900">
                  Enrollment by Department
                </h3>
                <p className="text-xs text-slate-500 mt-1">
                  Student distribution across programs
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button className="text-xs text-slate-600 hover:text-slate-900 px-2 py-1 rounded border border-slate-300">
                  This Year
                  <ChevronDown className="w-3 h-3 inline ml-1" />
                </button>
              </div>
            </div>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={deptDistribution}
                  margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
                >
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                  <XAxis 
                    dataKey="name" 
                    tick={{ fontSize: 12, fill: "#64748b" }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis 
                    tick={{ fontSize: 12, fill: "#64748b" }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip content={<CustomTooltip />} />
                  <Bar 
                    dataKey="students" 
                    fill="#3b82f6" 
                    radius={[6, 6, 0, 0]}
                    barSize={40}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Recent Students */}
          <div className="bg-white rounded-lg border border-slate-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-semibold text-slate-900">
                Recent Admissions
              </h3>
              <Link
                to="/students"
                className="text-sm text-blue-600 hover:text-blue-700 font-medium"
              >
                View All
              </Link>
            </div>
            <div className="space-y-4">
              {recentStudents.length > 0 ? (
                recentStudents.slice(0, 5).map((student: any) => (
                  <div
                    key={student._id}
                    className="flex items-center justify-between"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-700 font-semibold text-xs flex items-center justify-center">
                        {student.first_name?.[0] || "?"}{student.last_name?.[0] || ""}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-slate-900">
                          {student.first_name || "Unknown"} {student.last_name || ""}
                        </p>
                        <p className="text-xs text-slate-500">
                          {student.student_id || "No ID"}
                        </p>
                      </div>
                    </div>
                    <Badge variant="info">{student.department || "N/A"}</Badge>
                  </div>
                ))
              ) : (
                <div className="text-center py-8">
                  <Users className="w-12 h-12 text-slate-300 mx-auto mb-2" />
                  <p className="text-sm text-slate-500">No recent admissions</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Additional Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Attendance Trend */}
          <div className="bg-white rounded-lg border border-slate-200 p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-sm font-semibold text-slate-900">
                  Monthly Attendance Trend
                </h3>
                <p className="text-xs text-slate-500 mt-1">
                  Institution-wide attendance rate
                </p>
              </div>
            </div>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart
                  data={monthlyAttendance}
                  margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
                >
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                  <XAxis 
                    dataKey="month" 
                    tick={{ fontSize: 12, fill: "#64748b" }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis 
                    domain={[70, 100]}
                    tick={{ fontSize: 12, fill: "#64748b" }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip content={<CustomTooltip />} />
                  <Line
                    type="monotone"
                    dataKey="rate"
                    stroke="#3b82f6"
                    strokeWidth={3}
                    dot={{ r: 4, fill: "#3b82f6" }}
                    activeDot={{ r: 6 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Pass Rates */}
          <div className="bg-white rounded-lg border border-slate-200 p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-sm font-semibold text-slate-900">
                  Pass Rates by Department
                </h3>
                <p className="text-xs text-slate-500 mt-1">
                  Academic performance overview
                </p>
              </div>
            </div>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={passRatesData}
                  margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
                >
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                  <XAxis 
                    dataKey="name" 
                    tick={{ fontSize: 12, fill: "#64748b" }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis 
                    domain={[0, 100]}
                    tick={{ fontSize: 12, fill: "#64748b" }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip content={<CustomTooltip />} />
                  <Bar 
                    dataKey="passRate" 
                    fill="#10b981" 
                    radius={[6, 6, 0, 0]}
                    barSize={40}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Faculty View
  if (role === "faculty") {
    return (
      <div className="space-y-6">
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Faculty Dashboard</h1>
            <p className="text-sm text-slate-600 mt-1">
              Welcome back, Professor {user?.name}. Manage your classes and track student progress.
            </p>
          </div>
          <div className="flex gap-2">
            <Link
              to="/results"
              className="px-4 py-2 bg-white border border-slate-300 text-slate-700 text-sm font-medium rounded-lg hover:bg-slate-50 flex items-center gap-2"
            >
              <Award className="w-4 h-4" />
              Enter Grades
            </Link>
            <Link
              to="/attendance"
              className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 flex items-center gap-2"
            >
              <CalendarCheck className="w-4 h-4" />
              Mark Attendance
            </Link>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            title="My Students"
            value={overview.totalStudents}
            subtitle="In your department"
            icon={<Users className="w-5 h-5" />}
            color="blue"
          />
          <StatCard
            title="My Courses"
            value={overview.totalCourses || 6}
            subtitle="Active this semester"
            icon={<BookOpen className="w-5 h-5" />}
            color="emerald"
          />
          <StatCard
            title="Avg Attendance"
            value={`${overview.averageAttendanceRate}%`}
            subtitle="Your classes"
            icon={<CalendarCheck className="w-5 h-5" />}
            color="purple"
          />
          <StatCard
            title="Pending Grades"
            value="12"
            subtitle="Need to be entered"
            icon={<FileSpreadsheet className="w-5 h-5" />}
            color="amber"
          />
        </div>

        {/* Charts and Quick Actions */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Attendance Trend */}
          <div className="lg:col-span-2 bg-white rounded-lg border border-slate-200 p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-sm font-semibold text-slate-900">
                  Attendance Trend
                </h3>
                <p className="text-xs text-slate-500 mt-1">
                  Monthly attendance rate for your classes
                </p>
              </div>
              <Badge variant="success">On Track</Badge>
            </div>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart
                  data={monthlyAttendance}
                  margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
                >
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                  <XAxis 
                    dataKey="month" 
                    tick={{ fontSize: 12, fill: "#64748b" }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis 
                    domain={[70, 100]}
                    tick={{ fontSize: 12, fill: "#64748b" }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip content={<CustomTooltip />} />
                  <Line
                    type="monotone"
                    dataKey="rate"
                    stroke="#10b981"
                    strokeWidth={3}
                    dot={{ r: 4, fill: "#10b981" }}
                    activeDot={{ r: 6 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-white rounded-lg border border-slate-200 p-6">
            <h3 className="text-sm font-semibold text-slate-900 mb-4">
              Quick Actions
            </h3>
            <div className="space-y-3">
              <Link
                to="/attendance"
                className="flex items-center justify-between p-3 bg-slate-50 hover:bg-slate-100 rounded-lg transition-colors"
              >
                <div className="flex items-center gap-3">
                  <CalendarCheck className="w-5 h-5 text-emerald-600" />
                  <div>
                    <p className="text-sm font-medium text-slate-900">
                      Mark Attendance
                    </p>
                    <p className="text-xs text-slate-500">Today's classes</p>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-400" />
              </Link>

              <Link
                to="/results"
                className="flex items-center justify-between p-3 bg-slate-50 hover:bg-slate-100 rounded-lg transition-colors"
              >
                <div className="flex items-center gap-3">
                  <Award className="w-5 h-5 text-blue-600" />
                  <div>
                    <p className="text-sm font-medium text-slate-900">
                      Enter Grades
                    </p>
                    <p className="text-xs text-slate-500">Exam results</p>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-400" />
              </Link>

              <Link
                to="/subjects"
                className="flex items-center justify-between p-3 bg-slate-50 hover:bg-slate-100 rounded-lg transition-colors"
              >
                <div className="flex items-center gap-3">
                  <BookOpen className="w-5 h-5 text-purple-600" />
                  <div>
                    <p className="text-sm font-medium text-slate-900">
                      View Subjects
                    </p>
                    <p className="text-xs text-slate-500">Course materials</p>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-400" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Student View
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">My Dashboard</h1>
          <p className="text-sm text-slate-600 mt-1">
            Welcome back, {user?.name}. Here's your academic overview.
          </p>
        </div>
        <div className="flex gap-2">
          <Link
            to="/results"
            className="px-4 py-2 bg-white border border-slate-300 text-slate-700 text-sm font-medium rounded-lg hover:bg-slate-50 flex items-center gap-2"
          >
            <Award className="w-4 h-4" />
            View Grades
          </Link>
          <Link
            to="/attendance"
            className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 flex items-center gap-2"
          >
            <CalendarCheck className="w-4 h-4" />
            My Attendance
          </Link>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Attendance"
          value="88.5%"
          subtitle="Required: 75%"
          icon={<CalendarCheck className="w-5 h-5" />}
          color="emerald"
          trend={{ value: "Good", isPositive: true }}
        />
        <StatCard
          title="CGPA"
          value="3.82"
          subtitle="Current standing"
          icon={<Award className="w-5 h-5" />}
          color="blue"
        />
        <StatCard
          title="Subjects"
          value="6"
          subtitle="This semester"
          icon={<BookOpen className="w-5 h-5" />}
          color="purple"
        />
        <StatCard
          title="Upcoming Exams"
          value="2"
          subtitle="Next 7 days"
          icon={<Clock className="w-5 h-5" />}
          color="amber"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Attendance Detail */}
        <div className="lg:col-span-2 bg-white rounded-lg border border-slate-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-sm font-semibold text-slate-900">
                Attendance by Subject
              </h3>
              <p className="text-xs text-slate-500 mt-1">
                Current semester attendance status
              </p>
            </div>
            <Link
              to="/attendance"
              className="text-sm text-blue-600 hover:text-blue-700 font-medium"
            >
              Details
            </Link>
          </div>

          <div className="space-y-5">
            {[
              {
                subject: "Database Management Systems",
                attended: 23,
                total: 25,
                percentage: 92,
              },
              {
                subject: "Operating Systems",
                attended: 22,
                total: 25,
                percentage: 88,
              },
              {
                subject: "Computer Networks",
                attended: 21,
                total: 25,
                percentage: 84,
              },
              {
                subject: "Software Engineering",
                attended: 19,
                total: 25,
                percentage: 76,
              },
            ].map((subject) => (
              <div key={subject.subject}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-slate-700">
                    {subject.subject}
                  </span>
                  <span className="text-sm font-semibold text-slate-900">
                    {subject.percentage}%
                  </span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full ${
                      subject.percentage >= 85
                        ? "bg-emerald-500"
                        : subject.percentage >= 75
                          ? "bg-blue-500"
                          : "bg-amber-500"
                    }`}
                    style={{ width: `${subject.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Notifications */}
        <div className="bg-white rounded-lg border border-slate-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-slate-900">
              Notifications
            </h3>
            <Bell className="w-4 h-4 text-slate-400" />
          </div>
          <div className="space-y-3">
            <div className="p-3 bg-blue-50 rounded-lg">
              <p className="text-xs font-medium text-blue-700">
                Exam Schedule Published
              </p>
              <p className="text-xs text-slate-600 mt-1">
                Midterm exam schedule is now available.
              </p>
              <p className="text-xs text-slate-400 mt-1">2 hours ago</p>
            </div>
            <div className="p-3 bg-slate-50 rounded-lg">
              <p className="text-xs font-medium text-slate-700">
                Fee Payment Reminder
              </p>
              <p className="text-xs text-slate-600 mt-1">
                Semester fees due before finals week.
              </p>
              <p className="text-xs text-slate-400 mt-1">1 day ago</p>
            </div>
            <div className="p-3 bg-slate-50 rounded-lg">
              <p className="text-xs font-medium text-slate-700">
                Grades Updated
              </p>
              <p className="text-xs text-slate-600 mt-1">
                New grades posted for Database Systems.
              </p>
              <p className="text-xs text-slate-400 mt-1">3 days ago</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;