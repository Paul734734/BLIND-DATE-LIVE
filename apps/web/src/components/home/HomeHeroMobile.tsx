import { Logo } from '../Logo';
import { ButtonLink } from '../ui/ButtonLink';
import { CityHeart } from '../ui/CityHeart';
import { Icon } from '../ui/Icon';

/** Hero mobile (maquette : téléphone, 390 px). Visible sous 1024 px ; s'adapte dès 320 px. */
export function HomeHeroMobile() {
  return (
    <section
      id="accueil-mobile"
      aria-label="Présentation, version mobile"
      className="relative flex min-h-dvh flex-col items-center overflow-hidden px-5 pb-24 pt-5 text-center lg:hidden"
    >
      <a href="#accueil" aria-label="Blind Date Live, accueil">
        <Logo className="h-16 w-auto" />
      </a>

      <h1
        id="titre-hero-mobile"
        className="mt-6 max-w-xs text-hero font-extrabold tracking-tight text-ink"
      >
        Trouvez l’amour, <br />
        vivez l’aventure&nbsp;!
      </h1>

      <p className="mt-4 max-w-xs text-base leading-relaxed text-ink-doux">
        Rencontrez, jouez et gagnez votre place en finale.
      </p>

      <ButtonLink
        href="#inscription"
        fullWidth
        className="mt-6 max-w-sm"
        iconRight={<Icon name="fleche" size={18} />}
      >
        Commencer
      </ButtonLink>

      <a
        href="#decouvrir"
        className="mt-6 flex flex-col items-center gap-1 text-sm font-semibold text-ink"
      >
        Découvrir l’univers
        <Icon name="bas" size={18} />
      </a>

      <CityHeart className="mt-4 w-full max-w-sm rounded-carte" />
    </section>
  );
}
