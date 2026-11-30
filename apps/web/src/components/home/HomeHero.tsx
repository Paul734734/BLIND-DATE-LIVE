export function HomeHero() {
  return (
    <section
      id="accueil"
      className="relative isolate overflow-hidden px-5 py-12 sm:py-16 lg:px-8 lg:py-20"
    >
      <div
        className="pointer-events-none absolute -left-32 top-10 -z-10 h-72 w-72 rounded-full bg-magenta/10 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-32 bottom-0 -z-10 h-96 w-96 rounded-full bg-violet/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
        <div className="mx-auto max-w-2xl text-center lg:mx-0 lg:text-left">
          <span className="inline-flex items-center gap-2 rounded-bouton border border-magenta/20 bg-white/75 px-4 py-2 text-xs font-extrabold uppercase tracking-[0.16em] text-violet shadow-sm sm:text-sm">
            <span className="h-2 w-2 rounded-full bg-magenta" aria-hidden="true" />
            Bienvenue dans l'aventure
          </span>

          <h1 className="mt-6 text-4xl font-extrabold leading-[1.12] tracking-tight text-prune sm:text-5xl lg:text-6xl">
            Et si votre prochaine rencontre changeait{' '}
            <span className="bg-gradient-to-r from-violet to-magenta bg-clip-text text-transparent">
              votre histoire ?
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-base leading-8 text-prune/75 sm:text-lg lg:mx-0">
            Rencontrez de nouvelles personnes, relevez des défis en duo et vivez une aventure où
            chaque moment peut vous rapprocher de quelqu'un d'exceptionnel.
          </p>

          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row lg:justify-start">
            <a
              href="#inscription"
              className="inline-flex min-h-14 items-center justify-center rounded-bouton bg-violet px-8 py-4 text-base font-extrabold text-white shadow-doux transition hover:-translate-y-0.5 hover:bg-violet-vif focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet"
            >
              Rejoindre l'aventure
              <span className="ml-2 text-xl" aria-hidden="true">
                →
              </span>
            </a>

            <a
              href="#concept"
              className="inline-flex min-h-14 items-center justify-center rounded-bouton border-2 border-violet/20 bg-white/70 px-8 py-4 text-base font-bold text-violet transition hover:border-violet hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet"
            >
              Découvrir le concept
            </a>
          </div>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm font-semibold text-prune/70 lg:justify-start">
            <span className="inline-flex items-center gap-2">
              <span className="text-lg text-magenta" aria-hidden="true">
                ♥
              </span>
              Des rencontres authentiques
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="text-lg text-magenta" aria-hidden="true">
                ✦
              </span>
              Des défis et des émotions
            </span>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-xl lg:max-w-none">
          <div
            className="absolute -inset-3 -rotate-3 rounded-[2.5rem] bg-gradient-to-br from-magenta/30 via-lavande to-violet/20 sm:-inset-4"
            aria-hidden="true"
          />

          <div className="relative aspect-[1/1] overflow-hidden rounded-[2rem] border-4 border-white bg-lavande shadow-2xl sm:aspect-[1.08/1]">
            <img
              src="/images/home/hero-couple-preview.jpg"
              alt="Un couple partage un moment de complicité"
              width="900"
              height="858"
              fetchPriority="high"
              decoding="async"
              className="h-full w-full object-cover"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-prune/35 via-transparent to-transparent"
              aria-hidden="true"
            />
            <div className="absolute bottom-5 left-5 right-5 rounded-2xl border border-white/40 bg-white/90 p-4 shadow-lg backdrop-blur-md sm:bottom-7 sm:left-7 sm:right-7 sm:p-5">
              <p className="text-xs font-bold uppercase tracking-widest text-violet">
                Blind Date Live
              </p>
              <p className="mt-1 text-lg font-extrabold text-prune sm:text-xl">
                Une rencontre. Une aventure. Votre histoire.
              </p>
            </div>
          </div>

          <div className="absolute -right-2 top-6 flex items-center gap-2 rounded-2xl border border-white/70 bg-white px-4 py-3 shadow-carte sm:-right-5 sm:top-10">
            <span className="text-2xl text-magenta" aria-hidden="true">
              ♥
            </span>
            <span className="text-xs font-extrabold text-prune sm:text-sm">
              Faites une belle rencontre
            </span>
          </div>

          <div className="absolute -bottom-5 -left-2 rounded-2xl bg-violet px-4 py-3 text-white shadow-doux sm:-left-5 sm:px-5">
            <p className="text-xs font-medium text-white/80">Prêts à tenter l'expérience ?</p>
            <p className="mt-1 text-sm font-extrabold sm:text-base">L'aventure commence ici !</p>
          </div>
        </div>
      </div>
    </section>
  );
}
