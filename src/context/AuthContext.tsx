import React, { createContext, useContext, useState, useEffect } from 'react';
import { User } from '../types.js';
import { authService } from '../services/authService.js';

interface AuthContextType {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  loading: boolean;
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  register: (registerData: any) => Promise<{ success: boolean; error?: string }>;
  logout: () => Promise<void>;
  updateProfile: (data: any) => Promise<void>;
  changePassword: (cPass: string, nPass: string) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('user');
    return saved ? JSON.parse(saved) : null;
  });

  const [token, setToken] = useState<string | null>(() => {
    return localStorage.getItem('token') || null;
  });

  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const initAuth = async () => {
      if (token) {
        try {
          const res = await authService.getMe();
          if (res.success && res.data.user) {
            setUser(res.data.user);
            localStorage.setItem('user', JSON.stringify(res.data.user));
          }
        } catch (err) {
          console.error('Session verification failed:', err);
          logout();
        }
      }
      setLoading(false);
    };

    initAuth();
  }, [token]);

  const login = async (email: string, password: string) => {
    try {
      const res = await authService.login(email, password);
      if (res.success) {
        const { token: newTok, user: newUser } = res.data;
        setToken(newTok);
        setUser(newUser);
        localStorage.setItem('token', newTok);
        localStorage.setItem('user', JSON.stringify(newUser));
        return { success: true };
      } else {
        return { success: false, error: res.message || 'Login failed' };
      }
    } catch (err: any) {
      const msg = err.response?.data?.message || err.message || 'Authentication error';
      return { success: false, error: msg };
    }
  };

  const register = async (registerData: any) => {
    try {
      const res = await authService.register(registerData);
      if (res.success) {
        const { token: newTok, user: newUser } = res.data;
        setToken(newTok);
        setUser(newUser);
        localStorage.setItem('token', newTok);
        localStorage.setItem('user', JSON.stringify(newUser));
        return { success: true };
      } else {
        return { success: false, error: res.message || 'Registration failed' };
      }
    } catch (err: any) {
      const msg = err.response?.data?.message || err.message || 'Registration error';
      return { success: false, error: msg };
    }
  };

  const logout = async () => {
    try {
      if (token) await authService.logout();
    } catch (e) {
      // ignore
    } finally {
      setToken(null);
      setUser(null);
      localStorage.removeItem('token');
      localStorage.removeItem('user');
    }
  };

  const updateProfile = async (data: any) => {
    const res = await authService.updateProfile(data);
    if (res.success && res.data.user) {
      const updated = { ...user, ...res.data.user };
      setUser(updated);
      localStorage.setItem('user', JSON.stringify(updated));
    }
  };

  const changePassword = async (currentPass: string, newPass: string) => {
    await authService.changePassword({ currentPassword: currentPass, newPassword: newPass });
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isAuthenticated: !!token && !!user,
        loading,
        login,
        register,
        logout,
        updateProfile,
        changePassword,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
