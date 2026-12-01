import { act, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { InstallPrompt } from './InstallPrompt';

function declencherInvite() {
  const prompt = vi.fn().mockResolvedValue(undefined);
  const evenement = Object.assign(new Event('beforeinstallprompt', { cancelable: true }), {
    prompt,
    userChoice: Promise.resolve({ outcome: 'accepted' as const }),
  });
  act(() => {
    window.dispatchEvent(evenement);
  });
  return prompt;
}

afterEach(() => window.localStorage.clear());

describe('InstallPrompt', () => {
  it('reste invisible tant que le navigateur ne propose pas l’installation', () => {
    render(<InstallPrompt />);
    expect(screen.queryByRole('complementary')).not.toBeInTheDocument();
  });

  it('propose l’installation puis déclenche l’invite native', async () => {
    render(<InstallPrompt />);
    const prompt = declencherInvite();
    await userEvent.click(await screen.findByRole('button', { name: 'Installer' }));
    expect(prompt).toHaveBeenCalledOnce();
    expect(screen.queryByRole('complementary')).not.toBeInTheDocument();
  });

  it('se ferme avec « Plus tard » et ne revient pas avant 7 jours', async () => {
    const { unmount } = render(<InstallPrompt />);
    declencherInvite();
    await userEvent.click(await screen.findByRole('button', { name: 'Plus tard' }));
    expect(screen.queryByRole('complementary')).not.toBeInTheDocument();
    unmount();

    render(<InstallPrompt />);
    declencherInvite();
    expect(screen.queryByRole('complementary')).not.toBeInTheDocument();
  });
});
