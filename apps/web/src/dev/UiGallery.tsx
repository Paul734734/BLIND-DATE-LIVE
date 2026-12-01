import { Button } from '../components/ui/Button';
import { IconButton } from '../components/ui/IconButton';
import { ArrowRight, Gift, Heart, Send } from '../components/ui/icons';

/** Galerie de développement (jamais incluse dans le build de production) : ?gallery dans l'URL. */
export function UiGallery() {
  return (
    <main className="mx-auto flex min-h-screen max-w-sm flex-col gap-4 p-6">
      <h1 className="text-lg font-extrabold">Boutons &amp; États</h1>
      <section
        aria-label="Boutons et états"
        className="flex flex-col gap-4 rounded-carte bg-surface-douce p-4 shadow-carte"
      >
        <Button trailingIcon={ArrowRight} fullWidth>
          Continuer
        </Button>
        <Button variant="outline" fullWidth>
          Annuler
        </Button>
        <Button loading fullWidth>
          Chargement…
        </Button>
        <Button variant="success" fullWidth>
          Succès !
        </Button>
        <Button disabled disabledReason="Complétez le formulaire pour continuer." fullWidth>
          Désactivé
        </Button>
        <div className="flex justify-between">
          <IconButton variant="solid" icon={Heart} filled label="J'aime" />
          <IconButton icon={Heart} label="Ajouter aux favoris" />
          <IconButton icon={Send} filled label="Envoyer" />
          <IconButton icon={Gift} label="Offrir un cadeau" />
        </div>
      </section>
    </main>
  );
}
