/**
 * Authentication Context for ChatBotWidget
 * จัดการ global authentication state
 */

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { clearAllAuthData, getUserDataCache, UserData } from '../utils/storage';
import { hasValidToken } from '../utils/jwt';

export interface AuthContextType {
  isAuthenticated: boolean;
  user: UserData | null;
  isLoading: boolean;
  login: (userData: UserData) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState<UserData | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Check authentication status on mount
  useEffect(() => {
    const checkAuth = () => {
      const hasToken = hasValidToken();
      
      if (hasToken) {
        const cache = getUserDataCache();
        
        if (cache?.user) {
          setIsAuthenticated(true);
          setUser(cache.user);
        }
      } else {
        setIsAuthenticated(false);
        setUser(null);
      }
      
      setIsLoading(false);
    };
    
    checkAuth();
  }, []);

  const login = (userData: UserData) => {
    setIsAuthenticated(true);
    setUser(userData);
  };

  const logout = () => {
    clearAllAuthData();
    setIsAuthenticated(false);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, user, isLoading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
