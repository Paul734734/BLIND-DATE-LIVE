import { createContext } from 'react';
import type { ApiRequestOptions } from '../lib/api';

export type AuthUser = {
  id: string;
  phone: string;
  firstName: string | null;
  role: string;
  status: string;
  city?: string | null;
  birthDate?: string | null;
};

export type AuthResponse = {
  accessToken: string;
  user: AuthUser;
};

export type AuthContextValue = {
  user: AuthUser | null;
  accessToken: string | null;
  isReady: boolean;
  setSession: (session: AuthResponse) => void;
  clearSession: () => void;
  refreshSession: () => Promise<AuthResponse>;
  request: <T>(path: string, options?: ApiRequestOptions) => Promise<T>;
  logout: () => Promise<void>;
};

export const AuthContext = createContext<AuthContextValue | null>(null);
