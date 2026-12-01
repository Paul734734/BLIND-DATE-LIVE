import axe from 'axe-core';
import { render } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { App } from '../App';
import { renderWithAuth } from './renderWithAuth';
import { AppShell } from '../components/layout/AppShell';
import { DEMO_COUPLE, DEMO_EVENEMENTS, DEMO_LIVE, DEMO_PROFIL } from '../lib/demoData';
import { Couple } from '../screens/Couple';
import { Home } from '../screens/Home';
import { Matching } from '../screens/Matching';
import { ProfileDetail } from '../screens/ProfileDetail';
import { Splash } from '../screens/Splash';

/** Le calcul des contrastes est impossible dans jsdom : il est couvert par contrast.test.ts. */
async function violations(container: HTMLElement) {
  const result = await axe.run(container, {
    rules: { 'color-contrast': { enabled: false } },
    resultTypes: ['violations'],
  });
  return result.violations.map((v) => `${v.id} (${v.impact}) : ${v.nodes.length} élément(s)`);
}

afterEach(() => {
  vi.restoreAllMocks();
});

describe('accessibilité (axe-core)', () => {
  it('accueil visiteur', async () => {
    const { container } = renderWithAuth(<App />);
    expect(await violations(container)).toEqual([]);
  });

  it('coque connectée avec l’accueil complet', async () => {
    const { container } = render(
      <AppShell membre={{ nom: 'Awa Mbarga', messagesNonLus: 3, notificationsNonLues: true }}>
        {() => <Home live={DEMO_LIVE} evenements={DEMO_EVENEMENTS} />}
      </AppShell>,
    );
    expect(await violations(container)).toEqual([]);
  });

  it.each([
    ['Matching (recherche)', <Matching key="a" />],
    ['Matching (erreur)', <Matching key="b" etat="erreur" />],
    ['Matching (vide)', <Matching key="c" etat="vide" />],
    ['Profil', <ProfileDetail key="d" profil={DEMO_PROFIL} />],
    ['Couple', <Couple key="e" couple={DEMO_COUPLE} />],
    ['Chargement', <Splash key="f" />],
  ])('%s', async (_nom, ecran) => {
    const { container } = render(<main>{ecran}</main>);
    expect(await violations(container)).toEqual([]);
  });
});
