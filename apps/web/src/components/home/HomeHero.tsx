function PlayIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M8 5.8c0-.8.9-1.3 1.6-.9l10.1 6.2a1 1 0 0 1 0 1.8L9.6 19.1c-.7.4-1.6-.1-1.6-.9V5.8Z" />
    </svg>
  );
}

export function HomeHero() {
  return (
    <section id="accueil" className="bdl-hero" aria-labelledby="hero-title">
      <div className="bdl-hero__copy">
        <p className="bdl-hero__eyebrow">
          <span /> BLIND DATE LIVE <span />
        </p>
        <h1 id="hero-title">
          Trouvez l’amour,
          <br />
          vivez <span>l’aventure&nbsp;!</span>
        </h1>
        <div className="bdl-hero__heart-rule" aria-hidden="true">
          <span />
          <svg viewBox="0 0 52 48" fill="none">
            <path d="M26 42 5.5 21.8C-3.2 9.6 12.1 1.3 22.1 13l3.9 4.6 3.9-4.6C39.9 1.3 55.2 9.6 46.5 21.8L26 42Z" />
          </svg>
        </div>
        <p className="bdl-hero__lead">
          Rencontrez, jouez, compétez et peut-être
          <br className="bdl-desktop-break" /> gagner votre place en finale !
        </p>

        <div className="bdl-hero__actions">
          <a href="#inscription" className="bdl-button bdl-button--primary">
            <PlayIcon />
            Commencer
          </a>
          <a href="#section-concept" className="bdl-button bdl-button--outline">
            Découvrir <span aria-hidden="true">→</span>
          </a>
        </div>

        <div className="bdl-hero__social-proof" aria-label="Plus de 250 000 utilisateurs actifs">
          <div className="bdl-hero__faces" aria-hidden="true">
            <span>♥</span>
            <span>♥</span>
            <span>♥</span>
            <span>♥</span>
          </div>
          <p>
            <strong>+250K</strong>
            <span>utilisateurs actifs</span>
          </p>
        </div>
      </div>

      <div className="bdl-hero__visual" aria-hidden="true">
        <div className="bdl-hero__halo" />
        <img
          src="/images/home/hero-couple.jpg"
          alt=""
          width="650"
          height="720"
          fetchPriority="high"
          decoding="async"
        />
        <span className="bdl-floating-heart bdl-floating-heart--one">♥</span>
        <span className="bdl-floating-heart bdl-floating-heart--two">♥</span>
        <span className="bdl-floating-heart bdl-floating-heart--three">♥</span>
      </div>
    </section>
  );
}
