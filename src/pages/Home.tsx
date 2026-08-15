import React, { useState } from "react";
import { Link } from "react-router";
import {
  GraduationCap,
  ShieldCheck,
  UserCheck,
  Users,
  Award,
  CalendarCheck,
  Building2,
  BookOpen,
  ArrowRight,
  CheckCircle2,
  FileSpreadsheet,
  Menu,
  X,
  BarChart3,
  Clock,
  Globe,
  Lock,
  Database,
  Zap,
  ChevronRight,
  Star,
  Quote,
  BookMarked,
  Bell,
  Settings,
  LogOut,
  LayoutDashboard,
} from "lucide-react";
import { useAuth } from "../context/AuthContext.js";

const Home: React.FC = () => {
  const { isAuthenticated, user } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const rolePortals = [
    {
      role: "Administrator",
      icon: ShieldCheck,
      description: "Complete institutional control and oversight.",
      features: [
        "Student registration & management",
        "Department & course setup",
        "User account control",
        "System configuration",
      ],
      color: "blue",
    },
    {
      role: "Faculty",
      icon: UserCheck,
      description: "Streamlined teaching and grading tools.",
      features: [
        "Mark daily attendance",
        "Enter exam marks",
        "View class roster",
        "Monitor student progress",
      ],
      color: "emerald",
    },
    {
      role: "Student",
      icon: GraduationCap,
      description: "Personalized academic dashboard.",
      features: [
        "Check attendance status",
        "View exam results",
        "Download transcripts",
        "View course schedule",
      ],
      color: "purple",
    },
  ];

  const keyFeatures = [
    {
      icon: Users,
      title: "Student Management",
      description: "Complete student records and enrollment management.",
    },
    {
      icon: CalendarCheck,
      title: "Attendance Tracking",
      description: "Daily attendance with automated alerts.",
    },
    {
      icon: Award,
      title: "Results & Grades",
      description: "Exam marks entry and GPA calculation.",
    },
    {
      icon: Building2,
      title: "Departments",
      description: "Organize courses by academic departments.",
    },
    {
      icon: BookOpen,
      title: "Courses",
      description: "Manage course offerings and subjects.",
    },
    {
      icon: Bell,
      title: "Notifications",
      description: "Stay updated with important announcements.",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Top Bar */}
      {/* <div className="bg-[#1a2332] text-slate-300 text-xs py-2 hidden md:block">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1">
              <Clock className="w-3 h-3" />
              Office Hours: Mon-Fri 8:00 AM - 5:00 PM
            </span>
            <span className="flex items-center gap-1">
              <Globe className="w-3 h-3" />
              Admissions Open 2026
            </span>
          </div>
          <div className="flex items-center gap-4">
            <a href="#about" className="hover:text-white transition-colors">About</a>
            <a href="#" className="hover:text-white transition-colors">Contact</a>
          </div>
        </div>
      </div> */}

      {/* Header */}
      <header className="bg-white border-b-2 border-blue-700 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3">
              <div className="w-12 h-12 bg-blue-800 rounded flex flex-col items-center justify-center text-white">
                <GraduationCap className="w-6 h-6" />
              </div>
              <div>
                <span className="text-2xl font-bold text-blue-900 tracking-tight">
                  APEX ACADEMY
                </span>
                <span className="block text-[10px] font-semibold text-slate-500 tracking-[0.2em]">
                  CAMPUS MANAGEMENT SYSTEM
                </span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-8">
              <a href="#features" className="text-sm font-semibold text-slate-700 hover:text-blue-800 transition-colors">
                FEATURES
              </a>
              <a href="#roles" className="text-sm font-semibold text-slate-700 hover:text-blue-800 transition-colors">
                PORTALS
              </a>
              <a href="#about" className="text-sm font-semibold text-slate-700 hover:text-blue-800 transition-colors">
                ABOUT
              </a>
            </nav>

            {/* Auth Actions */}
            <div className="hidden lg:flex items-center gap-3">
              {isAuthenticated ? (
                <Link
                  to="/dashboard"
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-blue-800 text-white text-sm font-semibold rounded hover:bg-blue-700 transition-colors"
                >
                  <LayoutDashboard className="w-4 h-4" />
                  Dashboard
                </Link>
              ) : (
                <>
                  <Link
                    to="/login"
                    className="px-5 py-2.5 text-sm font-semibold text-slate-700 hover:text-blue-800 transition-colors"
                  >
                    Login
                  </Link>
                  <Link
                    to="/register"
                    className="px-5 py-2.5 bg-blue-800 text-white text-sm font-semibold rounded hover:bg-blue-700 transition-colors"
                  >
                    Register
                  </Link>
                </>
              )}
            </div>

            {/* Mobile menu button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-slate-700 hover:text-blue-800 rounded"
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-slate-200 bg-white px-4 py-3 space-y-1">
            <a
              href="#features"
              className="block px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 rounded"
              onClick={() => setMobileMenuOpen(false)}
            >
              FEATURES
            </a>
            <a
              href="#roles"
              className="block px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 rounded"
              onClick={() => setMobileMenuOpen(false)}
            >
              PORTALS
            </a>
            <a
              href="#about"
              className="block px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 rounded"
              onClick={() => setMobileMenuOpen(false)}
            >
              ABOUT
            </a>
            <div className="pt-2 border-t border-slate-200 flex flex-col gap-2">
              {isAuthenticated ? (
                <Link
                  to="/dashboard"
                  className="px-4 py-2.5 bg-blue-800 text-white text-sm font-semibold rounded text-center"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Go to Dashboard
                </Link>
              ) : (
                <>
                  <Link
                    to="/login"
                    className="px-4 py-2.5 bg-slate-100 text-slate-700 text-sm font-semibold rounded text-center"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Login
                  </Link>
                  <Link
                    to="/register"
                    className="px-4 py-2.5 bg-blue-800 text-white text-sm font-semibold rounded text-center"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Register
                  </Link>
                </>
              )}
            </div>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <div className="max-w-3xl">
            {/* <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-50 border border-blue-200 rounded-full mb-6">
              <span className="w-2 h-2 bg-blue-800 rounded-full"></span>
              <span className="text-xs font-semibold text-blue-800">
                Welcome to Academic Year 2026
              </span>
            </div> */}
            
            <h1 className="text-4xl lg:text-5xl font-bold text-slate-900 leading-tight mb-6">
              Campus Management
              <span className="block text-blue-800">System</span>
            </h1>
            
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              A comprehensive platform for managing student records, attendance, 
              examinations, and academic performance.
            </p>
            
            <div className="flex flex-wrap gap-4 mb-10">
              <Link
                to="/register"
                className="inline-flex items-center gap-2 px-6 py-3 bg-blue-800 text-white text-sm font-semibold rounded hover:bg-blue-700 transition-colors"
              >
                Register Now
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/login"
                className="px-6 py-3 border border-slate-300 text-slate-700 text-sm font-semibold rounded hover:border-blue-800 hover:text-blue-800 transition-colors"
              >
                Login to Portal
              </Link>
            </div>

            <div className="flex items-center gap-8">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-blue-800" />
                <span className="text-sm text-slate-600">Role-Based Access</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-blue-800" />
                <span className="text-sm text-slate-600">Secure & Reliable</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-blue-800" />
                <span className="text-sm text-slate-600">Easy to Use</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Features */}
      <section id="features" className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-bold text-slate-900 mb-3">
              Key Features
            </h2>
            <p className="text-lg text-slate-600">
              Comprehensive tools for academic management
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {keyFeatures.map((feature) => {
              const Icon = feature.icon;
              return (
                <div
                  key={feature.title}
                  className="bg-white border border-slate-200 rounded-lg p-6 hover:border-blue-300 transition-colors"
                >
                  <div className="w-12 h-12 bg-blue-50 rounded flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-blue-800" />
                  </div>
                  <h3 className="font-bold text-slate-900 mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-slate-600">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Role-Based Portals */}
      <section id="roles" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-bold text-slate-900 mb-3">
              User Portals
            </h2>
            <p className="text-lg text-slate-600">
              Dedicated access for different roles
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {rolePortals.map((portal) => {
              const Icon = portal.icon;
              const colorClasses = {
                blue: {
                  icon: "bg-blue-50 text-blue-800",
                  border: "hover:border-blue-300",
                  link: "text-blue-800 hover:text-blue-700",
                },
                emerald: {
                  icon: "bg-emerald-50 text-emerald-700",
                  border: "hover:border-emerald-300",
                  link: "text-emerald-700 hover:text-emerald-600",
                },
                purple: {
                  icon: "bg-purple-50 text-purple-700",
                  border: "hover:border-purple-300",
                  link: "text-purple-700 hover:text-purple-600",
                },
              }[portal.color] || {
                icon: "bg-slate-50 text-slate-700",
                border: "hover:border-slate-300",
                link: "text-slate-700 hover:text-slate-600",
              };

              return (
                <div
                  key={portal.role}
                  className={`bg-white border-2 border-slate-200 rounded-lg p-6 transition-colors ${colorClasses.border}`}
                >
                  <div
                    className={`w-14 h-14 rounded flex items-center justify-center mb-4 ${colorClasses.icon}`}
                  >
                    <Icon className="w-7 h-7" />
                  </div>
                  
                  <h3 className="text-xl font-bold text-slate-900 mb-2">
                    {portal.role}
                  </h3>
                  
                  <p className="text-sm text-slate-600 mb-4">
                    {portal.description}
                  </p>
                  
                  <ul className="space-y-2 mb-6">
                    {portal.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2 text-sm text-slate-600"
                      >
                        <CheckCircle2
                          className={`w-4 h-4 mt-0.5 shrink-0 ${colorClasses.icon}`}
                        />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  
                  <Link
                    to="/register"
                    className={`inline-flex items-center gap-1 text-sm font-bold ${colorClasses.link}`}
                  >
                    Register as {portal.role}
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-slate-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-slate-900 mb-3">
            About This System
          </h2>
          <p className="text-lg text-slate-600 mb-6">
            Apex Academy Campus Management System is designed to streamline 
            academic operations and provide seamless access to information 
            for administrators, faculty, and students.
          </p>
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-lg">
            <span className="text-sm text-slate-600">Made by</span>
            <span className="text-sm font-bold text-blue-800">Uttam Maji</span>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-slate-700">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Get Started Today
          </h2>
          <p className="text-lg text-slate-200 mb-8">
            Join the Apex Academy campus management system
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              to="/register"
              className="px-8 py-3 bg-white text-slate-800 text-sm font-bold rounded hover:bg-slate-100 transition-colors"
            >
              Create Account
            </Link>
            <Link
              to="/login"
              className="px-8 py-3 border border-white text-white text-sm font-semibold rounded hover:bg-slate-600 transition-colors"
            >
              Login
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#1a2332] text-slate-400">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-800 rounded flex items-center justify-center">
                <GraduationCap className="w-5 h-5 text-white" />
              </div>
              <div>
                <span className="font-bold text-white">APEX ACADEMY</span>
                <span className="block text-xs text-slate-500">Campus Management System</span>
              </div>
            </div>
            <p className="text-sm">
              © 2026 Apex Academy. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;