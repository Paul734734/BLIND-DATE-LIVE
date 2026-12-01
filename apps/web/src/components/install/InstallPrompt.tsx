import { useState } from 'react';
import { useInstallPrompt } from '../../hooks/useInstallPrompt';
import { Button } from '../ui/Button';
import { Icon } from '../ui/Icon';

const CLE = 'bdl-installation-ignoree';
const SEPT_JOURS = 7 * 24 * 60 * 60 * 1000;

function ignoreRecemment(): boolean {
  try {
    const valeur = Number(window.localStorage.getItem(CLE));
    return Number.isFinite(valeur) && valeur > 0 && Date.now() - valeur < SEPT_JOURS;
  } catch {
    return false;
  }
}

/** Invitation discrète à installer l'app : jamais bloquante, ignorée pour 7 jours après « Plus tard ». */
export function InstallPrompt() {
  const { peutInstaller, installer } = useInstallPrompt();
  const [ignoree, setIgnoree] = useState(ignoreRecemment);

  if (!peutInstaller || ignoree) return null;

  const plusTard = () => {
    try {
      window.localStorage.setItem(CLE, String(Date.now()));
    } catch {
      /* stockage indisponible : l'invitation reste simplement fermée pour cette session */
    }
    setIgnoree(true);
  };

  return (
    <aside
      aria-label="Installer l’application"
      className="fixed inset-x-4 bottom-24 z-40 flex items-center gap-3 rounded-carte bg-white p-4 shadow-doux lg:inset-x-auto lg:bottom-6 lg:right-6 lg:w-96"
    >
      <span className="grid size-11 shrink-0 place-items-center rounded-full bg-tag text-violet">
        <Icon name="coeur" filled size={22} />
      </span>
      <div className="min-w-0 flex-1">
        <p className="text-sm font-extrabold text-ink">Installer Blind Date Live</p>
        <p className="text-xs text-texte-doux">Accédez-y plus vite depuis votre écran d’accueil.</p>
      </div>
      <div className="flex shrink-0 items-center gap-1">
        <Button compact onClick={() => void installer()}>
          Installer
        </Button>
        <button
          type="button"
          onClick={plusTard}
          aria-label="Plus tard"
          className="grid size-(--taille-tactile) cursor-pointer place-items-center rounded-bouton text-ink-doux hover:bg-tag"
        >
          <Icon name="fermer" size={18} />
        </button>
      </div>
    </aside>
  );
}
