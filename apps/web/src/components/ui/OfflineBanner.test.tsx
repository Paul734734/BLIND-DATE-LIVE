import { act, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { OfflineBanner } from './OfflineBanner';

function simulerReseau(enLigne: boolean) {
  vi.spyOn(window.navigator, 'onLine', 'get').mockReturnValue(enLigne);
  act(() => {
    window.dispatchEvent(new Event(enLigne ? 'online' : 'offline'));
  });
}

afterEach(() => {
  vi.restoreAllMocks();
});

describe('OfflineBanner', () => {
  it('est invisible en ligne', () => {
    vi.spyOn(window.navigator, 'onLine', 'get').mockReturnValue(true);
    render(<OfflineBanner />);
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  });

  it('apparaît à la perte du réseau et disparaît au retour', () => {
    vi.spyOn(window.navigator, 'onLine', 'get').mockReturnValue(true);
    render(<OfflineBanner />);
    simulerReseau(false);
    expect(screen.getByRole('alert')).toHaveTextContent('hors ligne');
    simulerReseau(true);
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  });
});
