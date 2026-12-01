import { act, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { useToast } from '../../hooks/useToast';
import { ToastProvider } from './ToastProvider';

function Declencheur({ onRetry }: { onRetry?: () => void }) {
  const { notify } = useToast();
  return (
    <>
      <button type="button" onClick={() => notify({ variant: 'succes', message: 'Enregistré' })}>
        succès
      </button>
      <button
        type="button"
        onClick={() => notify({ variant: 'erreur', message: 'Hors réseau', onRetry })}
      >
        erreur
      </button>
    </>
  );
}

afterEach(() => {
  vi.useRealTimers();
});

describe('ToastProvider', () => {
  it('affiche puis retire un toast de succès après le délai', () => {
    vi.useFakeTimers();
    render(
      <ToastProvider>
        <Declencheur />
      </ToastProvider>,
    );
    act(() => screen.getByRole('button', { name: 'succès' }).click());
    expect(screen.getByRole('status')).toHaveTextContent('Enregistré');
    act(() => {
      vi.advanceTimersByTime(5100);
    });
    expect(screen.queryByRole('status')).not.toBeInTheDocument();
  });

  it('garde un toast d’erreur jusqu’à la relance, qui appelle onRetry', async () => {
    const onRetry = vi.fn();
    render(
      <ToastProvider>
        <Declencheur onRetry={onRetry} />
      </ToastProvider>,
    );
    await userEvent.click(screen.getByRole('button', { name: 'erreur' }));
    expect(screen.getByRole('alert')).toHaveTextContent('Hors réseau');
    await userEvent.click(screen.getByRole('button', { name: 'Réessayer' }));
    expect(onRetry).toHaveBeenCalledTimes(1);
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  });

  it('ferme un toast de succès avec la croix', async () => {
    render(
      <ToastProvider>
        <Declencheur />
      </ToastProvider>,
    );
    await userEvent.click(screen.getByRole('button', { name: 'succès' }));
    await userEvent.click(screen.getByRole('button', { name: 'Fermer la notification' }));
    expect(screen.queryByRole('status')).not.toBeInTheDocument();
  });

  it('useToast hors provider lève une erreur explicite', () => {
    const erreur = vi.spyOn(console, 'error').mockImplementation(() => undefined);
    expect(() => render(<Declencheur />)).toThrow('ToastProvider');
    erreur.mockRestore();
  });
});
