import { useContext } from 'react';
import { AuthContext, type AuthUser } from './auth-context';

export type { AuthUser };

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth doit être utilisé dans AuthProvider.');
  }
  return context;
}
