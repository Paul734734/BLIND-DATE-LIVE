import { render, type RenderOptions } from '@testing-library/react';
import type { ReactElement } from 'react';
import { vi } from 'vitest';
import { AuthProvider } from '../auth/AuthContext';
import * as api from '../lib/api';

export function renderWithAuth(ui: ReactElement, options?: Omit<RenderOptions, 'wrapper'>) {
  vi.spyOn(api, 'apiRequest').mockRejectedValue(new api.ApiError('Aucune session active.', 401));
  window.location.hash = '#accueil';
  return render(<AuthProvider>{ui}</AuthProvider>, options);
}
