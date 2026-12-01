import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { QuestionnairePage } from './QuestionnairePage';

const { apiRequestMock } = vi.hoisted(() => ({
  apiRequestMock: vi.fn(),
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

vi.mock('../auth/useAuth', () => ({
  useAuth: () => ({ accessToken: 'access-token' }),
}));

describe('QuestionnairePage', () => {
  beforeEach(() => {
    vi.resetAllMocks();
  });

  it('affiche les questions adaptatives et envoie les réponses privées', async () => {
    apiRequestMock.mockImplementation((path: string) => {
      if (path === '/matching/questionnaire/current') {
        return Promise.resolve({
          id: 'questionnaire-1',
          version: 1,
          title: 'Compatibilité',
          description: 'Apprenons à vous connaître.',
          sections: [
            {
              id: 'interests',
              title: 'Centres d’intérêt',
              questions: [
                {
                  id: 'likes_music',
                  category: 'INTERESTS',
                  label: 'Aimez-vous la musique ?',
                  type: 'BOOLEAN',
                  required: true,
                },
                {
                  id: 'favorite_music',
                  category: 'INTERESTS',
                  label: 'Quel genre musical appréciez-vous ?',
                  type: 'TEXT',
                  required: true,
                  visibleWhen: { questionId: 'likes_music', equals: true },
                },
                {
                  id: 'relationship_goal',
                  category: 'RELATIONSHIP_EXPECTATIONS',
                  label: 'Quelle relation recherchez-vous ?',
                  type: 'SINGLE_CHOICE',
                  required: true,
                  options: [{ label: 'Sérieuse', value: 'SERIOUS' }],
                },
              ],
            },
          ],
          answers: {},
          completedAt: null,
        });
      }
      if (path === '/matching/proposals') return Promise.resolve([]);
      if (path === '/couples/me') return Promise.resolve(null);
      if (path === '/matching/questionnaire/current/answers') {
        return Promise.resolve({ completedAt: '2026-12-01T00:00:00.000Z', complete: true });
      }
      return Promise.reject(new Error(`Unexpected API path: ${path}`));
    });

    render(<QuestionnairePage />);
    fireEvent.click(await screen.findByRole('radio', { name: 'Oui' }));
    expect(screen.getByText('Quel genre musical appréciez-vous ?')).toBeInTheDocument();

    fireEvent.change(screen.getByRole('textbox'), { target: { value: 'Afrobeat' } });
    fireEvent.click(screen.getByRole('radio', { name: 'Sérieuse' }));
    fireEvent.click(screen.getByRole('button', { name: 'Valider mes réponses' }));

    await waitFor(() => {
      expect(apiRequestMock).toHaveBeenCalledWith(
        '/matching/questionnaire/current/answers',
        expect.objectContaining({ method: 'PUT' }),
        'access-token',
      );
    });
    expect(apiRequestMock).toHaveBeenCalledWith(
      '/matching/questionnaire/current/answers',
      expect.objectContaining({
        method: 'PUT',
        body: JSON.stringify({
          answers: {
            likes_music: true,
            favorite_music: 'Afrobeat',
            relationship_goal: 'SERIOUS',
          },
          complete: true,
        }),
      }),
      'access-token',
    );
    expect(
      await screen.findByText('Questionnaire validé. Vos réponses restent confidentielles.'),
    ).toBeInTheDocument();
  });
});
