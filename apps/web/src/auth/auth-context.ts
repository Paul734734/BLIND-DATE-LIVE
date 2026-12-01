import { createContext } from 'react';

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
  logout: () => Promise<void>;
};

export const AuthContext = createContext<AuthContextValue | null>(null);
