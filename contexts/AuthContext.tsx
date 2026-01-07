/**
 * Authentication Context for ChatBotWidget
 * จัดการ global authentication state
 */

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { clearAuthToken } from '../utils/storage';
import { hasValidToken, getUserFromToken } from '../utils/jwt';

export interface AuthContextType {
  isAuthenticated: boolean;
  username: string | null;
  displayName: string | null;
  isLoading: boolean;
  login: (username: string, displayName?: string) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [username, setUsername] = useState<string | null>(null);
  const [displayName, setDisplayName] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Check authentication status on mount
  useEffect(() => {
    const checkAuth = () => {
      const hasToken = hasValidToken();
      
      if (hasToken) {
        const userData = getUserFromToken();
        
        if (userData) {
          setIsAuthenticated(true);
          setUsername(userData.username || null);
          setDisplayName(userData.name || null);
        }
      } else {
        setIsAuthenticated(false);
        setUsername(null);
        setDisplayName(null);
      }
      
      setIsLoading(false);
    };
    
    checkAuth();
  }, []);

  const login = (user: string, name?: string) => {
    setIsAuthenticated(true);
    setUsername(user);
    setDisplayName(name || null);
  };

  const logout = () => {
    clearAuthToken();
    setIsAuthenticated(false);
    setUsername(null);
    setDisplayName(null);
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, username, displayName, isLoading, login, logout }}>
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
