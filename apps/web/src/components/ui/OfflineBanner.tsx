import { useOnlineStatus } from '../../hooks/useOnlineStatus';
import { Icon } from './Icon';

export function OfflineBanner() {
  const enLigne = useOnlineStatus();

  if (enLigne) return null;

  return (
    <div
      role="alert"
      className="sticky top-0 z-40 flex items-center justify-center gap-2 border-b border-erreur/15 bg-erreur-doux px-4 py-2.5 text-center text-sm font-semibold text-ink"
    >
      <Icon name="alerte" size={18} className="shrink-0 text-erreur" />
      <span>Vous êtes hors ligne. Certaines fonctions sont indisponibles.</span>
    </div>
  );
}
