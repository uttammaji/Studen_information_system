import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import {
  GraduationCap,
  ShieldCheck,
  UserCheck,
  User,
  Mail,
  Lock,
  Phone,
  Building2,
  BookOpen,
  KeyRound,
  ArrowRight,
  AlertCircle,
  CheckCircle2,
  Eye,
  EyeOff,
  ChevronDown,
  ChevronLeft,
  ArrowLeft,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext.js';

const Register: React.FC = () => {
  const navigate = useNavigate();
  const { register } = useAuth();

  // Step state
  const [step, setStep] = useState(1);
  const totalSteps = 3;

  // Role state
  const [role, setRole] = useState<'student' | 'faculty' | 'admin'>('student');

  // Common Form Fields (Step 1)
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [phone, setPhone] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  // Department & Academic Info (Step 2)
  const [department, setDepartment] = useState('Computer Science');
  const [course, setCourse] = useState('B.Tech Computer Science');
  const [semester, setSemester] = useState('1');
  const [designation, setDesignation] = useState('Assistant Professor');

  // Additional Fields (Step 3)
  const [studentId, setStudentId] = useState('');
  const [gender, setGender] = useState('Male');
  const [adminKey, setAdminKey] = useState('');

  // UI State
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const roleConfig = {
    student: {
      color: 'blue',
      bgColor: 'bg-blue-800',
      hoverColor: 'hover:bg-blue-700',
      textColor: 'text-blue-800',
      bgLight: 'bg-blue-50',
      borderLight: 'border-blue-200',
      icon: GraduationCap,
      label: 'Student',
      description: 'View attendance, grades, and academic records',
    },
    faculty: {
      color: 'emerald',
      bgColor: 'bg-emerald-700',
      hoverColor: 'hover:bg-emerald-600',
      textColor: 'text-emerald-700',
      bgLight: 'bg-emerald-50',
      borderLight: 'border-emerald-200',
      icon: UserCheck,
      label: 'Faculty',
      description: 'Manage attendance and enter grades',
    },
    admin: {
      color: 'purple',
      bgColor: 'bg-purple-700',
      hoverColor: 'hover:bg-purple-600',
      textColor: 'text-purple-700',
      bgLight: 'bg-purple-50',
      borderLight: 'border-purple-200',
      icon: ShieldCheck,
      label: 'Admin',
      description: 'Full system control and management',
    },
  };

  const activeRole = roleConfig[role];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const payload: any = {
        name,
        email,
        password,
        role,
        phone,
        department,
      };

      if (role === 'student') {
        payload.studentId = studentId;
        payload.course = course;
        payload.semester = semester;
        payload.gender = gender;
      } else if (role === 'faculty') {
        payload.designation = designation;
      } else if (role === 'admin') {
        payload.adminKey = adminKey;
      }

      const result = await register(payload);

      if (result.success) {
        navigate('/dashboard', { replace: true });
      } else {
        setError(result.error || 'Registration failed. Please check your information.');
      }
    } catch (err: any) {
      setError(err.message || 'An unexpected error occurred during registration.');
    } finally {
      setLoading(false);
    }
  };

  const nextStep = () => {
    setError(null);
    setStep(step + 1);
  };

  const prevStep = () => {
    setError(null);
    setStep(step - 1);
  };

  return (
    <div className="min-h-screen flex overflow-hidden">
      {/* Left Side - Branding (Same as Login) */}
      <div className="hidden lg:flex lg:w-1/2 bg-[#1a2332] text-white flex-col justify-between p-12 overflow-y-auto">
        <div>
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 mb-8">
            <div className="w-12 h-12 bg-blue-800 rounded flex flex-col items-center justify-center text-white">
              <GraduationCap className="w-6 h-6" />
            </div>
            <div>
              <span className="text-2xl font-bold tracking-tight block">
                APEX ACADEMY
              </span>
              <span className="text-xs font-semibold text-slate-400 tracking-[0.2em]">
                CAMPUS MANAGEMENT SYSTEM
              </span>
            </div>
          </Link>

          {/* Main Heading */}
          <h1 className="text-3xl font-bold leading-tight mb-4">
            Create Your
            <span className="block text-blue-400">Account Today</span>
          </h1>
          
          <p className="text-base text-slate-400 mb-8 leading-relaxed">
            Join the campus management system and access your personalized dashboard.
          </p>

          {/* Steps Indicator */}
          <div className="space-y-4">
            {[
              { number: 1, title: 'Account Details', description: 'Basic information and credentials' },
              { number: 2, title: 'Academic Information', description: 'Department and course details' },
              { number: 3, title: 'Role-Specific Details', description: 'Additional information based on role' },
            ].map((stepItem) => (
              <div key={stepItem.number} className="flex items-start gap-3">
                <div className={`w-9 h-9 rounded flex items-center justify-center text-sm font-bold shrink-0 ${
                  step > stepItem.number 
                    ? 'bg-emerald-600 text-white' 
                    : step === stepItem.number 
                      ? 'bg-blue-600 text-white' 
                      : 'bg-slate-800 text-slate-400'
                }`}>
                  {step > stepItem.number ? (
                    <CheckCircle2 className="w-4 h-4" />
                  ) : (
                    stepItem.number
                  )}
                </div>
                <div>
                  <p className={`text-sm font-semibold ${
                    step >= stepItem.number ? 'text-white' : 'text-slate-400'
                  }`}>
                    {stepItem.title}
                  </p>
                  <p className="text-xs text-slate-500">{stepItem.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Info */}
        {/* <div className="space-y-3">
          <div className="flex items-center gap-3">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span className="text-sm text-slate-300">Secure Registration Process</span>
          </div>
          <div className="flex items-center gap-3">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span className="text-sm text-slate-300">Role-Based Access Control</span>
          </div>
          <p className="text-xs text-slate-500 pt-2">
            © 2026 Apex Academy. All rights reserved.
          </p>
        </div> */}
      </div>

      {/* Right Side - Registration Form */}
      <div className="flex-1 bg-slate-50 flex items-center justify-center p-6 lg:p-8 overflow-hidden">
        <div className="w-full max-w-md">
          {/* Mobile Logo */}
          <Link to="/" className="lg:hidden flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-blue-800 rounded flex flex-col items-center justify-center text-white">
              <GraduationCap className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xl font-bold text-blue-900 tracking-tight block">
                APEX ACADEMY
              </span>
              <span className="text-[10px] font-semibold text-slate-500 tracking-[0.2em]">
                CAMPUS MANAGEMENT SYSTEM
              </span>
            </div>
          </Link>

          {/* Registration Card */}
          <div className="bg-white border border-slate-200 rounded-lg shadow-sm p-6 lg:p-8">
            {/* Step Progress */}
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-xl lg:text-2xl font-bold text-slate-900">
                {step === 1 ? 'Account Details' : step === 2 ? 'Academic Information' : 'Additional Details'}
              </h2>
              <span className="text-sm text-slate-500">Step {step} of {totalSteps}</span>
            </div>

            {/* Progress Bar */}
            <div className="w-full bg-slate-200 rounded-full h-1.5 mb-4">
              <div 
                className="bg-blue-800 h-1.5 rounded-full transition-all" 
                style={{ width: `${(step / totalSteps) * 100}%` }}
              />
            </div>

            {error && (
              <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-700 rounded-lg text-sm flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-3">
              {/* Step 1: Account Details */}
              {step === 1 && (
                <div className="space-y-3">
                  {/* Role Selector */}
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1.5">
                      Select Your Role *
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {(Object.keys(roleConfig) as Array<keyof typeof roleConfig>).map((roleKey) => {
                        const config = roleConfig[roleKey];
                        const Icon = config.icon;
                        const isActive = role === roleKey;
                        
                        return (
                          <button
                            key={roleKey}
                            type="button"
                            onClick={() => { setRole(roleKey); setError(null); }}
                            className={`p-2.5 rounded-lg border-2 transition-all ${
                              isActive
                                ? `${config.borderLight} ${config.bgLight}`
                                : 'border-slate-200 hover:border-slate-300'
                            }`}
                          >
                            <Icon className={`w-5 h-5 mx-auto mb-1 ${isActive ? config.textColor : 'text-slate-400'}`} />
                            <span className={`block text-xs font-medium ${isActive ? 'text-slate-900' : 'text-slate-600'}`}>
                              {config.label}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Full Name */}
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-1">
                      Full Name *
                    </label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                      <input
                        id="name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Enter your full name"
                        className="w-full pl-10 pr-3 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-800 focus:border-transparent"
                      />
                    </div>
                  </div>

                  {/* Email */}
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-1">
                      Email Address *
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                      <input
                        id="email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@apexacademy.edu"
                        className="w-full pl-10 pr-3 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-800 focus:border-transparent"
                      />
                    </div>
                  </div>

                  {/* Phone */}
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-slate-700 mb-1">
                      Phone Number
                    </label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                      <input
                        id="phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+1 (555) 000-0000"
                        className="w-full pl-10 pr-3 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-800 focus:border-transparent"
                      />
                    </div>
                  </div>

                  {/* Password */}
                  <div>
                    <label htmlFor="password" className="block text-sm font-medium text-slate-700 mb-1">
                      Password *
                    </label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                      <input
                        id="password"
                        type={showPassword ? 'text' : 'password'}
                        required
                        minLength={6}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Minimum 6 characters"
                        className="w-full pl-10 pr-10 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-800 focus:border-transparent"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                      >
                        {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  {/* Next Button */}
                  <button
                    type="button"
                    onClick={nextStep}
                    className={`w-full py-2 text-white text-sm font-semibold rounded-lg transition-colors flex items-center justify-center gap-2 ${activeRole.bgColor} ${activeRole.hoverColor}`}
                  >
                    Next Step
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              )}

              {/* Step 2: Academic Information */}
              {step === 2 && (
                <div className="space-y-3">
                  {/* Department */}
                  <div>
                    <label htmlFor="department" className="block text-sm font-medium text-slate-700 mb-1">
                      Department *
                    </label>
                    <div className="relative">
                      <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                      <select
                        id="department"
                        value={department}
                        onChange={(e) => setDepartment(e.target.value)}
                        className="w-full pl-10 pr-10 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-800 focus:border-transparent appearance-none bg-white"
                      >
                        <option>Computer Science & Engineering</option>
                        <option>Information Technology</option>
                        <option>Electronics & Communication</option>
                        <option>Mechanical Engineering</option>
                        <option>Civil Engineering</option>
                        <option>Business Administration</option>
                      </select>
                      <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                    </div>
                  </div>

                  {/* Role-Specific Academic Fields */}
                  {role === 'student' && (
                    <>
                      <div>
                        <label htmlFor="course" className="block text-sm font-medium text-slate-700 mb-1">
                          Course Program
                        </label>
                        <div className="relative">
                          <BookOpen className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                          <select
                            id="course"
                            value={course}
                            onChange={(e) => setCourse(e.target.value)}
                            className="w-full pl-10 pr-10 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-800 focus:border-transparent appearance-none bg-white"
                          >
                            <option>B.Tech Computer Science</option>
                            <option>B.Tech Information Technology</option>
                            <option>B.Tech Electronics</option>
                            <option>B.Tech Mechanical</option>
                            <option>B.Tech Civil</option>
                            <option>BBA</option>
                            <option>MBA</option>
                          </select>
                          <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                        </div>
                      </div>

                      <div>
                        <label htmlFor="semester" className="block text-sm font-medium text-slate-700 mb-1">
                          Semester
                        </label>
                        <select
                          id="semester"
                          value={semester}
                          onChange={(e) => setSemester(e.target.value)}
                          className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-800 focus:border-transparent bg-white"
                        >
                          {[1, 2, 3, 4, 5, 6, 7, 8].map((s) => (
                            <option key={s} value={s}>Semester {s}</option>
                          ))}
                        </select>
                      </div>
                    </>
                  )}

                  {role === 'faculty' && (
                    <div>
                      <label htmlFor="designation" className="block text-sm font-medium text-slate-700 mb-1">
                        Designation
                      </label>
                      <select
                        id="designation"
                        value={designation}
                        onChange={(e) => setDesignation(e.target.value)}
                        className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-800 focus:border-transparent bg-white"
                      >
                        <option>Assistant Professor</option>
                        <option>Associate Professor</option>
                        <option>Professor</option>
                        <option>Head of Department</option>
                        <option>Lecturer</option>
                      </select>
                    </div>
                  )}

                  {/* Navigation Buttons */}
                  <div className="flex gap-2 pt-1">
                    <button
                      type="button"
                      onClick={prevStep}
                      className="flex-1 py-2 border border-slate-300 text-slate-700 text-sm font-medium rounded-lg hover:bg-slate-50 transition-colors flex items-center justify-center gap-2"
                    >
                      <ChevronLeft className="w-4 h-4" />
                      Back
                    </button>
                    <button
                      type="button"
                      onClick={nextStep}
                      className={`flex-1 py-2 text-white text-sm font-semibold rounded-lg transition-colors flex items-center justify-center gap-2 ${activeRole.bgColor} ${activeRole.hoverColor}`}
                    >
                      Next Step
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}

              {/* Step 3: Additional Details */}
              {step === 3 && (
                <div className="space-y-3">
                  {role === 'student' && (
                    <>
                      <div>
                        <label htmlFor="studentId" className="block text-sm font-medium text-slate-700 mb-1">
                          Student ID (Optional)
                        </label>
                        <input
                          id="studentId"
                          type="text"
                          value={studentId}
                          onChange={(e) => setStudentId(e.target.value)}
                          placeholder="Auto-generated if empty"
                          className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-800 focus:border-transparent"
                        />
                      </div>

                      <div>
                        <label htmlFor="gender" className="block text-sm font-medium text-slate-700 mb-1">
                          Gender
                        </label>
                        <select
                          id="gender"
                          value={gender}
                          onChange={(e) => setGender(e.target.value)}
                          className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-800 focus:border-transparent bg-white"
                        >
                          <option>Male</option>
                          <option>Female</option>
                          <option>Other</option>
                        </select>
                      </div>
                    </>
                  )}

                  {role === 'admin' && (
                    <div>
                      <div className="flex items-center justify-between mb-1">
                        <label htmlFor="adminKey" className="block text-sm font-medium text-slate-700">
                          Security Key *
                        </label>
                        <span className="text-xs text-slate-500 bg-slate-100 px-2 py-1 rounded">
                          Demo Key: ADMIN2026
                        </span>
                      </div>
                      <div className="relative">
                        <KeyRound className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                        <input
                          id="adminKey"
                          type="password"
                          required
                          value={adminKey}
                          onChange={(e) => setAdminKey(e.target.value)}
                          placeholder="Enter admin security key"
                          className="w-full pl-10 pr-3 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                        />
                      </div>
                    </div>
                  )}

                  {/* Navigation Buttons */}
                  <div className="flex gap-2 pt-1">
                    <button
                      type="button"
                      onClick={prevStep}
                      className="flex-1 py-2 border border-slate-300 text-slate-700 text-sm font-medium rounded-lg hover:bg-slate-50 transition-colors flex items-center justify-center gap-2"
                    >
                      <ChevronLeft className="w-4 h-4" />
                      Back
                    </button>
                    <button
                      type="submit"
                      disabled={loading}
                      className={`flex-1 py-2 text-white text-sm font-semibold rounded-lg transition-colors flex items-center justify-center gap-2 ${activeRole.bgColor} ${activeRole.hoverColor} disabled:opacity-50 disabled:cursor-not-allowed`}
                    >
                      {loading ? (
                        <>
                          <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                          Creating...
                        </>
                      ) : (
                        <>
                          Create Account
                          <ArrowRight className="w-4 h-4" />
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}
            </form>

            {/* Login Link */}
            <div className="mt-4 text-center">
              <p className="text-sm text-slate-600">
                Already have an account?{' '}
                <Link to="/login" className="text-blue-800 hover:text-blue-700 font-semibold">
                  Sign In
                </Link>
              </p>
              <Link to="/" className="inline-block mt-2 text-xs text-slate-500 hover:text-slate-700">
                ← Back to Home
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;