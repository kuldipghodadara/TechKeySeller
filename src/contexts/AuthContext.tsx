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
  login: (data: { token: string }) => void;
  logout: () => void;
  refreshLicense: (currentToken?: string) => Promise<void>;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  token: null,
  isLoading: true,
  login: () => {},
  logout: () => {},
  refreshLicense: async () => {},
});

// Backend reason codes that mean the session is genuinely dead and the user
// must be signed out. INVALID_TOKEN is included alongside the codes the
// backend contract guarantees, because a corrupted/tampered token can never
// succeed and must not be retried forever.
const LOGOUT_REASONS = new Set([
  'ACCOUNT_BLOCKED',
  'ACCOUNT_SUSPENDED',
  'DEVICE_REVOKED',
  'TOKEN_EXPIRED',
  'ACCOUNT_DELETED',
  'INVALID_TOKEN',
]);

// Decodes a JWT payload without verifying the signature (verification happens
// server-side). Tolerant of base64url encoding (`-`/`_`), which raw atob()
// does not support and would otherwise throw on valid tokens.
const decodeToken = (token: string): User | null => {
  try {
    const base64 = token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
    const payloadStr = decodeURIComponent(
      atob(base64)
        .split('')
        .map((c) => '%' + c.charCodeAt(0).toString(16).padStart(2, '0'))
        .join('')
    );
    return JSON.parse(payloadStr) as User;
  } catch (e) {
    console.error('Failed to decode token', e);
    return null;
  }
};

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const refreshLicense = async (currentToken?: string) => {
    const t = currentToken || token;
    if (!t) return;

    try {
      const res = await ApiClient.post('/api/license/refresh', {
        token: t,
        machineId: ApiClient.getMachineId(),
      });

      if (res.status === 200 && res.data?.success) {
        const effectiveToken = res.data.token || t;
        if (res.data.token) {
          setToken(res.data.token);
          localStorage.setItem('techkey_token', res.data.token);
        }

        const payload = decodeToken(effectiveToken);
        if (payload) {
          setUser(payload);
        }
        return;
      }

      const reason = (res.data?.reason || res.data?.code || '').toString().toUpperCase();
      if (LOGOUT_REASONS.has(reason)) {
        console.warn('License refresh rejected, logging out:', reason);
        logout();
        return;
      }

      // Any other failure (unexpected shape, transient backend error, rate
      // limit, etc.) is not a reason to end the session.
      console.warn('License refresh failed, keeping existing session', res.status, res.data);
    } catch (err) {
      // Network error / timeout / backend offline — never logout for this.
      console.error('License refresh error, keeping existing session', err);
    }
  };

  const login = (data: { token: string }) => {
    if (!data?.token) {
      console.error('login() called without a token');
      return;
    }

    setToken(data.token);
    localStorage.setItem('techkey_token', data.token);
    localStorage.setItem('loginStatus', 'true');

    const payload = decodeToken(data.token);
    if (payload) {
      setUser(payload);
    }
  };

  const logout = () => {
    setToken(null);
    setUser(null);
    // Only the session markers are cleared. techkey_machine_id must persist
    // forever (until the user clears browser storage themselves) so device
    // management keeps recognizing this browser.
    localStorage.removeItem('techkey_token');
    localStorage.removeItem('loginStatus');
  };

  useEffect(() => {
    const storedToken = localStorage.getItem('techkey_token');
    if (!storedToken) {
      setIsLoading(false);
      return;
    }

    // Restore the session immediately from the stored JWT — the UI must show
    // the authenticated state without waiting on a network round trip.
    setToken(storedToken);
    const payload = decodeToken(storedToken);
    if (payload) {
      setUser(payload);
    }
    setIsLoading(false);

    // Refresh the license/token silently in the background. Failures here
    // must never clear a session that was just successfully restored.
    refreshLicense(storedToken);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <AuthContext.Provider value={{ user, token, isLoading, login, logout, refreshLicense }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
