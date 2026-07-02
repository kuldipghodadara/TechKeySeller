"use client";

import React, { createContext, useContext, useState, useEffect } from 'react';
import { ApiClient } from '@/services/apiClient';

interface User {
  uid: string;
  mobile: string;
  seller_name: string;
  email: string;
  is_verified: number;
  plan: string;
  expiry_date?: string;
  features?: string[] | Record<string, boolean>;
  permissions?: Record<string, boolean>;
}

interface AuthContextType {
  user: User | null;
  token: string | null;
  isLoading: boolean;
  login: (data: { token: string; user?: any }) => void;
  logout: () => void;
  refreshLicense: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  token: null,
  isLoading: true,
  login: () => {},
  logout: () => {},
  refreshLicense: async () => {},
});

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Initial load
    const storedToken = localStorage.getItem('techkey_token');
    if (storedToken) {
      setToken(storedToken);
      refreshLicense(storedToken).finally(() => setIsLoading(false));
    } else {
      setIsLoading(false);
    }
  }, []);

  const refreshLicense = async (currentToken?: string) => {
    const t = currentToken || token;
    if (!t) return;

    try {
      const res = await ApiClient.post('/api/license/refresh', {
        token: t,
        machineId: ApiClient.getMachineId(),
      });

      if (res.status === 200 && res.data.success) {
        if (res.data.token) {
          setToken(res.data.token);
          localStorage.setItem('techkey_token', res.data.token);
        }
        
        // Decode token payload manually to get user data if backend didn't send user object
        // The token payload contains user details according to backend implementation.
        const payloadStr = atob(res.data.token.split('.')[1]);
        const payload = JSON.parse(payloadStr);
        setUser(payload as User);
      } else {
        console.warn("License refresh failed, logging out", res.data);
        logout();
      }
    } catch (err) {
      console.error("License refresh error", err);
      // Optional: keep user logged in if offline, or logout. Web usually needs online.
    }
  };

  const login = (data: { token: string }) => {
    setToken(data.token);
    localStorage.setItem('techkey_token', data.token);
    localStorage.setItem('loginStatus', 'true');
    
    try {
      const payloadStr = atob(data.token.split('.')[1]);
      const payload = JSON.parse(payloadStr);
      setUser(payload as User);
    } catch(e) {
      console.error("Failed to decode token", e);
    }
  };

  const logout = () => {
    setToken(null);
    setUser(null);
    localStorage.removeItem('techkey_token');
    localStorage.removeItem('loginStatus');
  };

  return (
    <AuthContext.Provider value={{ user, token, isLoading, login, logout, refreshLicense }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
