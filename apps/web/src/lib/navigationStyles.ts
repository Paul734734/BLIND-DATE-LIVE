import { cx } from './cx';

const LIEN_BASE =
  'inline-flex h-(--taille-pill-nav) items-center gap-1.5 rounded-bouton px-4 text-sm font-semibold transition-colors duration-(--duree-rapide)';

export function lienNavigationClasses(actif: boolean): string {
  return cx(LIEN_BASE, actif ? 'bg-violet-profond text-white' : 'text-ink hover:bg-white/60');
}
