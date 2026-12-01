import { useState } from 'react';
import type { Profil } from '../lib/demoData';
import { BadgeEnLigne } from '../components/ui/Badge';
import { Icon } from '../components/ui/Icon';
import { IconButton } from '../components/ui/IconButton';
import { Tag } from '../components/ui/Tag';

type ProfileDetailProps = {
  profil: Profil;
  /** Désactivé par défaut : le cahier ne prévoit pas de géolocalisation (§6.3, étape 0 Q8). */
  afficherDistance?: boolean;
  onRefuser?: () => void;
  onAimer?: () => void;
  onRetour?: () => void;
};

const TAGS_VISIBLES = 3;

export function ProfileDetail({
  profil,
  afficherDistance = false,
  onRefuser,
  onAimer,
  onRetour,
}: ProfileDetailProps) {
  const [photoAbsente, setPhotoAbsente] = useState(false);
  const visibles = profil.tags.slice(0, TAGS_VISIBLES);
  const reste = profil.tags.length - visibles.length;

  return (
    <article
      aria-labelledby="nom-profil"
      className="mx-auto w-full max-w-sm overflow-hidden rounded-carte bg-white shadow-doux"
    >
      <div className="relative aspect-[4/3] bg-gradient-to-br from-lavande to-violet-halo/40">
        {profil.photo && !photoAbsente ? (
          <img
            src={profil.photo}
            alt={`Photo de ${profil.prenom}`}
            onError={() => setPhotoAbsente(true)}
            className="size-full object-cover"
          />
        ) : (
          <div
            data-testid="photo-espace-reserve"
            className="grid size-full place-items-center text-white/80"
            aria-hidden="true"
          >
            <Icon name="profil" size={72} />
          </div>
        )}
        {onRetour ? (
          <button
            type="button"
            onClick={onRetour}
            aria-label="Retour"
            className="absolute left-3 top-3 grid size-10 cursor-pointer place-items-center rounded-full bg-white/70 text-ink backdrop-blur-sm"
          >
            <Icon name="retour" size={20} />
          </button>
        ) : null}
        {profil.enLigne ? (
          <div className="absolute bottom-3 right-3">
            <BadgeEnLigne />
          </div>
        ) : null}
      </div>

      <div className="flex flex-col gap-3 p-5">
        <h1 id="nom-profil" className="flex items-center gap-2 text-2xl font-extrabold text-ink">
          {profil.prenom}, {profil.age} ans
          {profil.verifie ? (
            <Icon name="verifie" filled size={22} label="Profil vérifié" className="text-verifie" />
          ) : null}
        </h1>

        <p className="flex items-center gap-3 text-sm text-ink-doux">
          <span className="inline-flex items-center gap-1">
            <Icon name="lieu" size={16} />
            {profil.ville}
          </span>
          {afficherDistance && profil.distance ? (
            <span className="inline-flex items-center gap-1">
              <Icon name="lieu" size={14} />
              {profil.distance}
            </span>
          ) : null}
        </p>

        <ul className="flex flex-wrap gap-2" aria-label="Centres d’intérêt">
          {visibles.map((tag) => (
            <li key={tag}>
              <Tag>{tag}</Tag>
            </li>
          ))}
          {reste > 0 ? (
            <li>
              <Tag>+{reste}</Tag>
            </li>
          ) : null}
        </ul>

        <section aria-labelledby="apropos-profil">
          <h2 id="apropos-profil" className="text-base font-extrabold text-ink">
            À propos de moi
          </h2>
          <p className="mt-1 text-sm leading-relaxed text-ink-doux">{profil.apropos}</p>
        </section>

        <div className="mt-2 flex items-center justify-center gap-4">
          <IconButton icon="fermer" label="Refuser" variant="refus" onClick={onRefuser} />
          <IconButton
            icon="coeur"
            label="Aimer"
            variant="primary"
            filled
            onClick={onAimer}
            className="w-20"
          />
        </div>
      </div>
    </article>
  );
}
