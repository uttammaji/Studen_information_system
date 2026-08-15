import React from "react";
import { Link, NavLink } from "react-router";
import {
  LayoutDashboard,
  Users,
  CalendarCheck,
  Award,
  Building2,
  BookOpen,
  BookMarked,
  FileSpreadsheet,
  FileText,
  Bell,
  UserCheck,
  User,
  Settings,
  GraduationCap,
  X,
  LogOut,
} from "lucide-react";
import { useAuth } from "../context/AuthContext.js";

interface SidebarProps {
  mobileOpen: boolean;
  setMobileOpen: (open: boolean) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ mobileOpen, setMobileOpen }) => {
  const { user, logout } = useAuth();
  const role = user?.role || "student";

  const menuItems = [
    {
      label: "Dashboard",
      path: "/dashboard",
      icon: LayoutDashboard,
      roles: ["admin", "faculty", "student"],
    },
    {
      label: "Students",
      path: "/students",
      icon: Users,
      roles: ["admin", "faculty", "student"],
    },
    {
      label: "Attendance",
      path: "/attendance",
      icon: CalendarCheck,
      roles: ["admin", "faculty", "student"],
    },
    {
      label: "Results",
      path: "/results",
      icon: Award,
      roles: ["admin", "faculty", "student"],
    },
    {
      label: "Departments",
      path: "/departments",
      icon: Building2,
      roles: ["admin", "faculty"],
    },
    {
      label: "Courses",
      path: "/courses",
      icon: BookOpen,
      roles: ["admin", "faculty"],
    },
    {
      label: "Subjects",
      path: "/subjects",
      icon: BookMarked,
      roles: ["admin", "faculty"],
    },
    {
      label: "Exams",
      path: "/exams",
      icon: FileSpreadsheet,
      roles: ["admin", "faculty", "student"],
    },
    {
      label: "Reports",
      path: "/reports",
      icon: FileText,
      roles: ["admin", "faculty"],
    },
    {
      label: "Notifications",
      path: "/notifications",
      icon: Bell,
      roles: ["admin", "faculty", "student"],
    },
    {
      label: "User Management",
      path: "/users",
      icon: UserCheck,
      roles: ["admin"],
    },
    {
      label: "My Profile",
      path: "/profile",
      icon: User,
      roles: ["admin", "faculty", "student"],
    },
    { label: "Settings", path: "/settings", icon: Settings, roles: ["admin"] },
  ];

  const filteredItems = menuItems.filter((item) => item.roles.includes(role));

  const handleLogout = () => {
    logout();
    window.location.href = "/login";
  };

  return (
    <>
      {/* Mobile Backdrop */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 z-50 h-full w-64 bg-[#1e293b] flex flex-col transition-transform duration-200 lg:translate-x-0 ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Logo */}
        <div className="h-16 px-4 flex items-center justify-between border-b border-slate-700">
          <Link to="/dashboard" className="flex items-center gap-2.5">
            <div className="w-10 h-10 bg-blue-800 rounded flex flex-col items-center justify-center text-white">
              <GraduationCap className="w-5 h-5" />
            </div>
            <div>
              <span className="text-sm font-bold text-white tracking-tight block leading-tight">
                APEX ACADEMY
              </span>
              <span className="text-[9px] font-semibold text-slate-400 tracking-[0.15em] leading-none">
                CAMPUS MANAGEMENT
              </span>
            </div>
          </Link>
          <button
            onClick={() => setMobileOpen(false)}
            className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-700 rounded lg:hidden"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* User Info */}
        {/* <div className="px-5 py-4 border-b border-slate-700 bg-slate-800/50">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded bg-slate-600 flex items-center justify-center text-sm font-semibold text-white">
              {user?.name?.charAt(0).toUpperCase() || "U"}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-white truncate">
                {user?.name}
              </p>
              <p className="text-xs text-slate-400 capitalize">{role}</p>
            </div>
          </div>
        </div> */}

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto px-3 py-4 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
          {filteredItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-2.5 rounded text-sm font-medium mb-0.5 transition-colors ${
                    isActive
                      ? "bg-blue-600 text-white"
                      : "text-slate-300 hover:bg-slate-800 hover:text-white"
                  }`
                }
              >
                {({ isActive }: { isActive: boolean }) => (
                  <>
                    <Icon
                      className={`w-4 h-4 shrink-0 ${
                        isActive ? "text-white" : "text-slate-400"
                      }`}
                    />
                    <span>{item.label}</span>
                  </>
                )}
              </NavLink>
            );
          })}
        </nav>

        {/* Logout */}
        <div className="p-3 border-t border-slate-700">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded text-sm font-medium text-slate-300 hover:bg-slate-800 hover:text-white transition-colors"
          >
            <LogOut className="w-4 h-4 text-slate-400" />
            <span>Logout</span>
          </button>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;