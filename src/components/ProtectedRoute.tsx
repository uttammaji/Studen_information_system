import React from 'react';
import { Navigate, useLocation } from 'react-router';
import { useAuth } from '../context/AuthContext.js';
import Loader from './Loader.js';

interface ProtectedRouteProps {
  children: React.ReactNode;
  allowedRoles?: string[];
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children, allowedRoles }) => {
  const { isAuthenticated, loading, user } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <Loader message="Authenticating session..." />
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (allowedRoles && user && !allowedRoles.includes(user.role)) {
    return (
      <div className="p-8 text-center bg-red-50 text-red-700 rounded-xl m-6 border border-red-200">
        <h3 className="text-lg font-semibold mb-2">Access Restricted</h3>
        <p className="text-sm">
          Your role ({user.role}) does not have permission to access this module. Contact administrator.
        </p>
      </div>
    );
  }

  return <>{children}</>;
};

export default ProtectedRoute;
