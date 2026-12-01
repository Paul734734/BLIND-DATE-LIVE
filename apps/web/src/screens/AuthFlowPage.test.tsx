import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { AuthFlowPage } from './AuthFlowPage';

const { apiRequestMock, setSessionMock } = vi.hoisted(() => ({
  apiRequestMock: vi.fn(),
  setSessionMock: vi.fn(),
}));

vi.mock('../lib/api', () => ({
  apiRequest: apiRequestMock,
  ApiError: class ApiError extends Error {
    status: number;
    constructor(message: string, status: number) {
      super(message);
      this.status = status;
    }
  },
}));

vi.mock('../auth/AuthContext', () => ({
  useAuth: () => ({ user: null, setSession: setSessionMock }),
}));

describe('AuthFlowPage', () => {
  beforeEach(() => {
    vi.resetAllMocks();
    sessionStorage.clear();
    window.location.hash = '#inscription';
  });

  it('requests an OTP for an international phone number', async () => {
    apiRequestMock.mockResolvedValueOnce({ message: 'Code envoyé' });
    render(<AuthFlowPage />);

    fireEvent.change(screen.getByLabelText('Numéro de téléphone'), {
      target: { value: '+237699999999' },
    });
    fireEvent.click(screen.getByRole('button', { name: 'Continuer' }));

    await waitFor(() => {
      expect(apiRequestMock).toHaveBeenCalledWith('/auth/otp/request', {
        method: 'POST',
        body: JSON.stringify({ phone: '+237699999999' }),
      });
    });
    expect(window.location.hash).toBe('#verification');
    expect(sessionStorage.getItem('bdl_phone')).toBe('+237699999999');
  });

  it('creates a session after an existing member verifies the OTP', async () => {
    window.location.hash = '#verification';
    sessionStorage.setItem('bdl_phone', '+237699999999');
    apiRequestMock
      .mockResolvedValueOnce({
        registrationRequired: false,
        authenticated: true,
        accessToken: 'access-token',
        user: {
          id: 'member-1',
          phone: '+237699999999',
          firstName: 'Aline',
          role: 'MEMBER',
          status: 'ACTIVE',
        },
      })
      .mockResolvedValueOnce({
        id: 'member-1',
        phone: '+237699999999',
        firstName: 'Aline',
        role: 'MEMBER',
        status: 'ACTIVE',
        city: 'Douala',
      });

    render(<AuthFlowPage />);
    fireEvent.change(screen.getByLabelText('Code de vérification'), {
      target: { value: '123456' },
    });
    fireEvent.click(screen.getByRole('button', { name: 'Vérifier mon numéro' }));

    await waitFor(() => {
      expect(setSessionMock).toHaveBeenCalledWith({
        accessToken: 'access-token',
        user: expect.objectContaining({ city: 'Douala' }),
      });
    });
    expect(window.location.hash).toBe('#accueil');
    expect(sessionStorage.getItem('bdl_phone')).toBeNull();
  });
});
