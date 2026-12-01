import { useState } from 'react';
import { Button } from '../components/ui/Button';
import { EmptyState } from '../components/ui/EmptyState';
import { Icon } from '../components/ui/Icon';
import { IconButton } from '../components/ui/IconButton';
import { Spinner } from '../components/ui/Spinner';
import { Toast } from '../components/ui/Toast';
import { useToast } from '../hooks/useToast';
import { Splash } from '../screens/Splash';

export function Gallery() {
  const [aime, setAime] = useState(true);
  const { notify } = useToast();

  return (
    <main className="mx-auto grid max-w-sm gap-4 p-6" aria-label="Galerie de composants">
      <h1 className="text-lead font-extrabold">Boutons &amp; États</h1>
      <Button fullWidth iconRight={<Icon name="fleche" />}>
        Continuer
      </Button>
      <Button variant="outline" fullWidth>
        Annuler
      </Button>
      <Button loading fullWidth>
        Chargement…
      </Button>
      <Button
        variant="success"
        fullWidth
        iconLeft={<Icon name="succes" size={22} className="text-succes-icone" />}
      >
        Succès !
      </Button>
      <Button disabled fullWidth>
        Désactivé
      </Button>
      <div className="flex items-center justify-between">
        <IconButton
          variant="primary"
          icon="coeur"
          filled
          label={aime ? 'Ne plus aimer' : 'Aimer'}
          pressed={aime}
          onClick={() => setAime((valeur) => !valeur)}
        />
        <IconButton icon="coeur" label="Ajouter aux favoris" />
        <IconButton icon="envoyer" label="Envoyer" />
        <IconButton icon="cadeau" label="Offrir un cadeau" />
      </div>

      <h2 className="mt-4 text-lead font-extrabold">Écrans de Chargement</h2>
      <Splash className="min-h-96 rounded-cadre" />

      <h2 className="mt-4 text-lead font-extrabold">Transitions &amp; États</h2>
      <Toast variant="succes" onClose={() => undefined}>
        {'Profil enregistré avec succès\u00a0!'}
      </Toast>
      <Toast variant="erreur" onRetry={() => undefined}>
        Connexion perdue. Vérifiez votre réseau.
      </Toast>
      <div className="flex flex-wrap gap-3">
        <Button
          variant="outline"
          onClick={() =>
            notify({ variant: 'succes', message: 'Profil enregistré avec succès\u00a0!' })
          }
        >
          Toast succès
        </Button>
        <Button
          variant="outline"
          onClick={() =>
            notify({
              variant: 'erreur',
              message: 'Connexion perdue. Vérifiez votre réseau.',
              onRetry: () => undefined,
            })
          }
        >
          Toast erreur
        </Button>
      </div>
      <div className="flex items-center gap-3 text-violet">
        <Spinner label="Chargement" />
        <span className="text-sm font-semibold text-ink">Chargement en cours</span>
      </div>
      <EmptyState
        icon="messages"
        title="Aucun message pour le moment"
        description="Vos conversations apparaîtront ici dès votre premier match."
      />
    </main>
  );
}
