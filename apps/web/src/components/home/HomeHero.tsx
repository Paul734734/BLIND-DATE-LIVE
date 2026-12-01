import type { Communaute, Statistiques } from '../../lib/demoData';
import { AvatarStack } from '../ui/AvatarStack';
import { ButtonLink } from '../ui/ButtonLink';
import { Icon } from '../ui/Icon';
import { HeroVisual } from './HeroVisual';
import { StatsBar } from './StatsBar';

type HomeHeroProps = {
  /** Chiffres réels de l'API ; absents tant que l'API n'en fournit pas (le bloc est alors masqué). */
  communaute?: Communaute | null;
  /** Chiffres réels de l'API (compatibilité, couples) ; absents, la barre n'est pas affichée. */
  statistiques?: Statistiques | null;
  imageSrc?: string;
};

export function HomeHero({ communaute = null, statistiques = null, imageSrc }: HomeHeroProps) {
  return (
    <section
      id="accueil"
      aria-labelledby="titre-hero"
      className="relative isolate overflow-hidden px-5 pb-16 pt-6 lg:px-8 lg:pb-28 lg:pt-10"
    >
      <div
        className="pointer-events-none absolute -left-40 top-24 -z-10 size-96 rounded-full bg-lavande-claire/70 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-24 -top-10 -z-10 size-[28rem] rounded-full bg-violet-halo/20 blur-3xl"
        aria-hidden="true"
      />
      <Icon
        name="coeur"
        filled
        size={22}
        className="pointer-events-none absolute left-[46%] top-[14%] -z-10 hidden text-magenta/70 lg:block"
      />
      <Icon
        name="coeur"
        filled
        size={30}
        className="pointer-events-none absolute right-[8%] top-[46%] -z-10 hidden text-violet/70 lg:block"
      />

      <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[1.05fr_1fr] lg:gap-6">
        <div className="mx-auto max-w-2xl text-center lg:mx-0 lg:text-left">
          <p className="flex items-center justify-center gap-4 text-sm font-bold uppercase tracking-[0.28em] text-violet lg:justify-start">
            <span className="h-px w-10 bg-violet" aria-hidden="true" />
            Blind Date Live
            <span className="h-px w-10 bg-violet lg:hidden" aria-hidden="true" />
          </p>

          <h1 id="titre-hero" className="mt-6 text-hero font-extrabold tracking-tight text-ink">
            Trouvez l’amour, <br />
            vivez <span className="text-magenta">l’aventure&nbsp;!</span>
          </h1>

          <svg
            viewBox="0 0 200 28"
            aria-hidden="true"
            focusable="false"
            className="mx-auto mt-1 h-7 w-52 overflow-visible lg:mx-0 lg:ml-[52%]"
          >
            <path
              d="M2 20 C 28 2, 56 30, 84 14 S 128 4, 150 14"
              fill="none"
              strokeWidth="2"
              strokeLinecap="round"
              className="stroke-magenta"
            />
            <path
              d="M170 22 C 160 14, 158 6, 165 4 C 169 3, 170 7, 170 7 C 170 7, 171 3, 175 4 C 182 6, 180 14, 170 22Z"
              strokeWidth="2"
              strokeLinejoin="round"
              className="fill-surface stroke-magenta"
            />
          </svg>

          <p className="mx-auto mt-5 max-w-md text-lead text-ink-doux lg:mx-0">
            Rencontrez, jouez, compétez et peut-être gagner votre place en finale&nbsp;!
          </p>

          <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center lg:justify-start">
            <ButtonLink
              href="#inscription"
              iconLeft={
                <span className="grid size-6 place-items-center rounded-full bg-white/20">
                  <Icon name="lecture" size={12} filled />
                </span>
              }
            >
              Commencer
            </ButtonLink>
            <ButtonLink
              href="#decouvrir"
              variant="outline"
              iconRight={<Icon name="fleche" size={18} />}
            >
              Découvrir
            </ButtonLink>
          </div>

          {communaute ? (
            <div className="mt-8 flex items-center justify-center gap-3 lg:justify-start">
              <AvatarStack personnes={communaute.avatars} />
              <p className="text-left text-sm leading-tight text-ink-doux">
                <strong className="block font-extrabold text-ink">{communaute.total}</strong>
                utilisateurs actifs
              </p>
            </div>
          ) : null}
        </div>

        <HeroVisual src={imageSrc} />
      </div>

      <StatsBar statistiques={statistiques} />
    </section>
  );
}
