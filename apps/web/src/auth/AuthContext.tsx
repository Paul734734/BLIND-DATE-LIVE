import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';
import { ApiError, apiRequest, type ApiRequestOptions } from '../lib/api';
import { AuthContext, type AuthResponse, type AuthUser } from './auth-context';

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

  const request = useCallback(
    async <T,>(path: string, options: ApiRequestOptions = {}): Promise<T> => {
      let token = accessToken;
      if (!token) {
        token = (await refreshSession()).accessToken;
      }

      try {
        return await apiRequest<T>(path, options, token);
      } catch (error) {
        if (!(error instanceof ApiError) || error.status !== 401) {
          throw error;
        }
        token = (await refreshSession()).accessToken;
        return apiRequest<T>(path, options, token);
      }
    },
    [accessToken, refreshSession],
  );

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
    () => ({ user, accessToken, isReady, setSession, clearSession, refreshSession, request, logout }),
    [user, accessToken, isReady, setSession, clearSession, refreshSession, request, logout],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
