'use client';

import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { AuthUser, fetchMe, login as apiLogin, signup as apiSignup, UserProfile } from '@/lib/api';
import {
  clearAuthSession,
  getStoredIsNew,
  getStoredProfile,
  getStoredUser,
  getToken,
  setAuthSession,
} from '@/lib/auth-storage';

type AuthContextValue = {
  user: AuthUser | null;
  profile: UserProfile | null;
  isNew: boolean;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  signup: (name: string, email: string, password: string) => Promise<void>;
  logout: () => void;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [isNew, setIsNew] = useState(false);
  const [loading, setLoading] = useState(true);

  const applySession = useCallback((token: string, nextUser: AuthUser, nextProfile: UserProfile, nextIsNew: boolean) => {
    setAuthSession(token, nextUser, nextProfile, nextIsNew);
    setUser(nextUser);
    setProfile(nextProfile);
    setIsNew(nextIsNew);
  }, []);

  useEffect(() => {
    const token = getToken();
    if (!token) {
      setLoading(false);
      return;
    }

    const cachedUser = getStoredUser<AuthUser>();
    const cachedProfile = getStoredProfile<UserProfile>();
    if (cachedUser && cachedProfile) {
      setUser(cachedUser);
      setProfile(cachedProfile);
      setIsNew(getStoredIsNew());
    }

    fetchMe(token)
      .then((data) => {
        applySession(token, data.user, data.profile, data.isNew);
      })
      .catch(() => {
        clearAuthSession();
        setUser(null);
        setProfile(null);
      })
      .finally(() => setLoading(false));
  }, [applySession]);

  const goToDashboard = useCallback(() => {
    window.location.replace('/dashboard');
  }, []);

  const login = async (email: string, password: string) => {
    const data = await apiLogin(email, password);
    applySession(data.token, data.user, data.profile, data.isNew);
    goToDashboard();
  };

  const signup = async (name: string, email: string, password: string) => {
    const data = await apiSignup(name, email, password);
    applySession(data.token, data.user, data.profile, data.isNew);
    goToDashboard();
  };

  const logout = () => {
    clearAuthSession();
    setUser(null);
    setProfile(null);
    setIsNew(false);
    window.location.replace('/login');
  };

  return (
    <AuthContext.Provider value={{ user, profile, isNew, loading, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
