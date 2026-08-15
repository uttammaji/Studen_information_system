import React from 'react';
import { useAuth } from '../context/AuthContext.js';
import { Mail, Shield, User as UserIcon, Calendar } from 'lucide-react';
import Badge from '../components/Badge.js';

const Profile: React.FC = () => {
  const { user } = useAuth();

  return (
    <div className="space-y-6 max-w-3xl mx-auto">
      <div>
        <h2 className="text-xl font-extrabold text-slate-900 tracking-tight">Account Profile</h2>
        <p className="text-xs text-slate-500 mt-0.5">
          View your authenticated campus identity details and security permissions.
        </p>
      </div>

      <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs space-y-6">
        <div className="flex items-center gap-4 border-b border-slate-100 pb-6">
          <img
            src={user?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150'}
            alt={user?.name}
            className="w-16 h-16 rounded-full object-cover border-2 border-slate-200"
          />
          <div>
            <h3 className="text-lg font-extrabold text-slate-900">{user?.name}</h3>
            <p className="text-xs text-slate-500 font-mono">{user?.email}</p>
            <div className="mt-2">
              <Badge variant={user?.role === 'admin' ? 'danger' : user?.role === 'faculty' ? 'info' : 'neutral'}>
                {user?.role.toUpperCase()} ROLE
              </Badge>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          <div className="p-4 bg-slate-50 rounded-xl border border-slate-100 space-y-1">
            <span className="text-[10px] uppercase font-bold text-slate-400">EMAIL ADDRESS</span>
            <p className="font-semibold text-slate-800 flex items-center gap-1.5">
              <Mail className="w-3.5 h-3.5 text-slate-400" /> {user?.email}
            </p>
          </div>

          <div className="p-4 bg-slate-50 rounded-xl border border-slate-100 space-y-1">
            <span className="text-[10px] uppercase font-bold text-slate-400">ACCESS LEVEL</span>
            <p className="font-semibold text-slate-800 flex items-center gap-1.5">
              <Shield className="w-3.5 h-3.5 text-slate-400" /> {user?.role.toUpperCase()} PERMISSIONS
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
