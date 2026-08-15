import React, { useState } from 'react';
import { useNavigate, useLocation, Link } from 'react-router';
import { 
  GraduationCap, 
  Lock, 
  Mail, 
  ShieldAlert, 
  Eye, 
  EyeOff, 
  ArrowRight,
  CheckCircle2,
  Shield,
  Users,
  CalendarCheck,
  Award,
  Building2,
  BookOpen
} from 'lucide-react';
import { useAuth } from '../context/AuthContext.js';

const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const from = (location.state as any)?.from?.pathname || '/dashboard';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      const res = await login(email, password);
      if (res.success) {
        navigate(from, { replace: true });
      } else {
        setError(res.error || 'Invalid credentials provided.');
      }
    } catch (err: any) {
      setError(err.message || 'An error occurred during authentication.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleQuickLogin = (roleEmail: string, rolePass: string) => {
    setEmail(roleEmail);
    setPassword(rolePass);
    setError('');
  };

  const demoAccounts = [
    { 
      role: 'Admin', 
      email: 'admin@apexuniversity.edu', 
      password: 'Admin@123',
      color: 'blue'
    },
    { 
      role: 'Faculty', 
      email: 'faculty@apexuniversity.edu', 
      password: 'Faculty@123',
      color: 'emerald'
    },
    { 
      role: 'Student', 
      email: 'student@apexuniversity.edu', 
      password: 'Student@123',
      color: 'purple'
    },
  ];

  const features = [
    { icon: Users, label: 'Student Management' },
    { icon: CalendarCheck, label: 'Attendance Tracking' },
    { icon: Award, label: 'Results & Grades' },
    { icon: Building2, label: 'Departments' },
    { icon: BookOpen, label: 'Courses' },
    { icon: Shield, label: 'Role-Based Security' },
  ];

  return (
    <div className="min-h-screen flex">
      {/* Left Side - Branding */}
      <div className="hidden lg:flex lg:w-1/2 bg-[#1a2332] text-white flex-col justify-between p-12">
        <div>
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 mb-16">
            <div className="w-14 h-14 bg-blue-800 rounded flex flex-col items-center justify-center text-white">
              <GraduationCap className="w-7 h-7" />
            </div>
            <div>
              <span className="text-3xl font-bold tracking-tight block">
                APEX ACADEMY
              </span>
              <span className="text-xs font-semibold text-slate-400 tracking-[0.2em]">
                CAMPUS MANAGEMENT SYSTEM
              </span>
            </div>
          </Link>

          {/* Main Heading */}
          <h1 className="text-4xl font-bold leading-tight mb-4">
            Welcome Back to
            <span className="block text-blue-400">Your Campus Portal</span>
          </h1>
          
          <p className="text-lg text-slate-400 mb-12 leading-relaxed">
            Access your personalized dashboard to manage academic operations efficiently.
          </p>

          {/* Features List */}
          <div className="grid grid-cols-2 gap-4">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <div key={feature.label} className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-slate-800 rounded flex items-center justify-center">
                    <Icon className="w-5 h-5 text-blue-400" />
                  </div>
                  <span className="text-sm font-medium text-slate-300">
                    {feature.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom Info */}
        {/* <div className="space-y-4">
          <div className="flex items-center gap-3">
            <CheckCircle2 className="w-5 h-5 text-emerald-400" />
            <span className="text-sm text-slate-300">Secure & Reliable Access</span>
          </div>
          <div className="flex items-center gap-3">
            <CheckCircle2 className="w-5 h-5 text-emerald-400" />
            <span className="text-sm text-slate-300">Role-Based Permissions</span>
          </div>
          <p className="text-xs text-slate-500 pt-4">
            © 2026 Apex Academy. All rights reserved.
          </p>
        </div> */}
      </div>

      {/* Right Side - Login Form */}
      <div className="flex-1 bg-slate-50 flex items-center justify-center p-6 lg:p-12">
        <div className="w-full max-w-md">
          {/* Mobile Logo */}
          <Link to="/" className="lg:hidden flex items-center gap-3 mb-8">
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

          {/* Login Card */}
          <div className="bg-white border border-slate-200 rounded-lg shadow-sm p-8">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-slate-900">
                Sign In
              </h2>
              <p className="text-sm text-slate-600 mt-2">
                Access your account dashboard
              </p>
            </div>

            {error && (
              <div className="mb-6 p-3.5 bg-red-50 border border-red-200 text-red-700 rounded-lg text-sm flex items-center gap-2">
                <ShieldAlert className="w-4 h-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            {/* Login Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-1">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="admin@apexacademy.edu"
                    required
                    className="w-full pl-10 pr-3 py-2.5 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-800 focus:border-transparent"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="password" className="block text-sm font-medium text-slate-700 mb-1">
                  Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    required
                    className="w-full pl-10 pr-10 py-2.5 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-800 focus:border-transparent"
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

              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-2.5 bg-blue-800 text-white text-sm font-semibold rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {isLoading ? (
                  <>
                    <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                    Signing in...
                  </>
                ) : (
                  <>
                    Sign In
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>

            {/* Divider */}
            <div className="relative my-3">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-slate-200"></div>
              </div>
              <div className="relative flex justify-center text-xs">
                <span className="px-3 bg-white text-slate-500 font-medium">Demo Accounts</span>
              </div>
            </div>

            {/* Quick Login Buttons */}
            <div className="space-y-1">
              {demoAccounts.map((account) => {
                const colorClasses = {
                  blue: "border-blue-200 bg-blue-50 hover:bg-blue-100 text-blue-800",
                  emerald: "border-emerald-200 bg-emerald-50 hover:bg-emerald-100 text-emerald-800",
                  purple: "border-purple-200 bg-purple-50 hover:bg-purple-100 text-purple-800",
                }[account.color] || "border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-800";

                return (
                  <button
                    key={account.role}
                    type="button"
                    onClick={() => handleQuickLogin(account.email, account.password)}
                    className={`w-full px-3 py-2.5 border rounded-lg text-sm font-semibold transition-colors ${colorClasses}`}
                  >
                    {account.role} Login
                  </button>
                );
              })}
            </div>

            {/* Register Link */}
            <div className="mt-2 text-center">
              <p className="text-sm text-slate-600">
                Don't have an account?{' '}
                <Link to="/register" className="text-blue-800 hover:text-blue-700 font-semibold">
                  Register here
                </Link>
              </p>
              <Link to="/" className="inline-block mt-3 text-xs text-slate-500 hover:text-slate-700">
                ← Back to Home
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;