import { useState } from 'react';
import { Button } from '../components/ui/Button';
import { Icon } from '../components/ui/Icon';
import { IconButton } from '../components/ui/IconButton';

export function Gallery() {
  const [aime, setAime] = useState(true);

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
        iconLeft={<Icon name="succes" size={22} className="text-succes" />}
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
    </main>
  );
}
