'use client';

import { createContext, useState, useEffect, ReactNode, useMemo } from 'react';
import type { User } from '@/lib/definitions';

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  logout: () => void;
  refetchUser: () => void;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Helper function to get cookie by name
const getCookie = (name: string): string | undefined => {
  if (typeof window === 'undefined') {
    return undefined;
  }
  const value = `; ${document.cookie}`;
  const parts = value.split(`; ${name}=`);
  if (parts.length === 2) return parts.pop()?.split(';').shift();
  return undefined;
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const fetchUser = () => {
    setIsLoading(true);
    const userCookie = getCookie('user');
    if (userCookie) {
      try {
        const userData = JSON.parse(decodeURIComponent(userCookie));
        setUser(userData);
      } catch (error) {
        console.error('Failed to parse user cookie:', error);
        setUser(null);
        // Delete invalid cookie
        document.cookie = 'user=; path=/; max-age=-1';
      }
    } else {
      setUser(null);
    }
    setIsLoading(false);
  };

  useEffect(() => {
    fetchUser();
  }, []);

  const logout = () => {
    setUser(null);
    document.cookie = 'user=; path=/; max-age=-1';
    window.location.href = '/login';
  };
  
  const refetchUser = () => {
    fetchUser();
  };

  const value = useMemo(() => ({
    user,
    isAuthenticated: !!user,
    isLoading,
    logout,
    refetchUser
  }), [user, isLoading]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
