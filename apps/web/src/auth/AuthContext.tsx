import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { ApiError, apiRequest } from '../lib/api';

export type AuthUser = {
  id: string;
  phone: string;
  firstName: string | null;
  role: string;
  status: string;
  city?: string | null;
  birthDate?: string | null;
};

type AuthResponse = {
  accessToken: string;
  user: AuthUser;
};

type AuthContextValue = {
  user: AuthUser | null;
  accessToken: string | null;
  isReady: boolean;
  setSession: (session: AuthResponse) => void;
  clearSession: () => void;
  refreshSession: () => Promise<AuthResponse>;
  logout: () => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [isReady, setIsReady] = useState(false);

  const setSession = useCallback((session: AuthResponse) => {
    setAccessToken(session.accessToken);
    setUser(session.user);
  }, []);

  const clearSession = useCallback(() => {
    setAccessToken(null);
    setUser(null);
  }, []);

  const refreshSession = useCallback(async (): Promise<AuthResponse> => {
    try {
      const operation = () => apiRequest<AuthResponse>('/auth/refresh', { method: 'POST' });
      const session =
        'locks' in navigator && navigator.locks
          ? await navigator.locks.request('bdl-session-refresh', operation)
          : await operation();

      const profile = await apiRequest<AuthUser>('/auth/me', {}, session.accessToken).catch(
        () => session.user,
      );
      const completeSession = { ...session, user: profile };
      setSession(completeSession);
      return completeSession;
    } catch (error) {
      if (error instanceof ApiError && error.status === 401) {
        clearSession();
      }
      throw error;
    }
  }, [clearSession, setSession]);

  const logout = useCallback(async () => {
    try {
      const session = await refreshSession();
      await apiRequest<void>('/auth/logout', { method: 'POST' }, session.accessToken);
    } catch {
      return;
    } finally {
      clearSession();
    }
  }, [clearSession, refreshSession]);

  useEffect(() => {
    let mounted = true;
    const restoreTimer = window.setTimeout(() => {
      void refreshSession()
        .catch(() => undefined)
        .finally(() => {
          if (mounted) setIsReady(true);
        });
    }, 0);

    return () => {
      mounted = false;
      window.clearTimeout(restoreTimer);
    };
  }, [refreshSession]);

  const value = useMemo(
    () => ({ user, accessToken, isReady, setSession, clearSession, refreshSession, logout }),
    [user, accessToken, isReady, setSession, clearSession, refreshSession, logout],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth doit être utilisé dans AuthProvider.');
  }
  return context;
}
