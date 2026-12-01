import { useEffect, useId, useRef, useState } from 'react';
import { cx } from '../../lib/cx';
import type { ElementNavigation } from '../../lib/navigation';
import { lienNavigationClasses } from '../../lib/navigationStyles';
import { Icon } from '../ui/Icon';

type NavMenuProps = {
  element: ElementNavigation;
  actif: boolean;
};

export function NavMenu({ element, actif }: NavMenuProps) {
  const [ouvert, setOuvert] = useState(false);
  const conteneur = useRef<HTMLDivElement>(null);
  const declencheur = useRef<HTMLButtonElement>(null);
  const idPanneau = useId();

  useEffect(() => {
    if (!ouvert) return undefined;

    const surClic = (evenement: MouseEvent) => {
      if (conteneur.current && !conteneur.current.contains(evenement.target as Node)) {
        setOuvert(false);
      }
    };
    const surTouche = (evenement: KeyboardEvent) => {
      if (evenement.key === 'Escape') {
        setOuvert(false);
        declencheur.current?.focus();
      }
    };

    document.addEventListener('mousedown', surClic);
    document.addEventListener('keydown', surTouche);
    return () => {
      document.removeEventListener('mousedown', surClic);
      document.removeEventListener('keydown', surTouche);
    };
  }, [ouvert]);

  return (
    <div
      ref={conteneur}
      className="relative"
      onBlur={(evenement) => {
        if (!evenement.currentTarget.contains(evenement.relatedTarget)) setOuvert(false);
      }}
    >
      <button
        ref={declencheur}
        type="button"
        aria-expanded={ouvert}
        aria-controls={idPanneau}
        onClick={() => setOuvert((valeur) => !valeur)}
        className={cx(lienNavigationClasses(actif), 'cursor-pointer')}
      >
        {element.libelle}
        <Icon
          name="bas"
          size={16}
          className={cx('transition-transform duration-(--duree-rapide)', ouvert && 'rotate-180')}
        />
      </button>

      {ouvert ? (
        <ul
          id={idPanneau}
          className="absolute left-0 top-full z-30 mt-2 min-w-52 list-none rounded-carte bg-white p-2 shadow-doux animate-entree"
        >
          {element.sousMenu?.map((lien) => (
            <li key={lien.href}>
              <a
                href={lien.href}
                onClick={() => setOuvert(false)}
                className="flex min-h-(--taille-tactile) items-center rounded-bouton px-4 text-sm font-semibold text-ink transition-colors hover:bg-surface"
              >
                {lien.libelle}
              </a>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
