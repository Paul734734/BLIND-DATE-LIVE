import { Button } from "./Button";
import "./hero.css";

const HERO_SRC = "/hero-couple.png"; // à ajuster selon le Sprint 0

const PlayIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M8 5v14l11-7z" />
  </svg>
);

export function Hero() {
  return (
    <section className="bdl-hero" id="accueil">
      <div className="bdl-hero__text">
        <p className="bdl-hero__eyebrow">BLIND DATE LIVE</p>
        <h1 className="bdl-hero__title">
          Trouvez l’amour,
          <br />
          vivez <span>l’aventure !</span>
        </h1>
        <p className="bdl-hero__lead">
          Rencontrez, jouez, compétez et peut-être gagner votre place en finale !
        </p>
        <div className="bdl-hero__cta">
          <Button icon={<PlayIcon />}>Commencer</Button>
          <Button variant="outline" iconRight={<span aria-hidden="true">→</span>}>
            Découvrir
          </Button>
        </div>
        <div className="bdl-hero__social">
          <div className="bdl-hero__avatars" aria-hidden="true">
            <i /><i /><i /><i />
          </div>
          <div>
            <strong>+250K</strong>
            <small>utilisateurs actifs</small>
          </div>
        </div>
      </div>

      <div className="bdl-hero__visual">
        <img src={HERO_SRC} alt="Un couple souriant, vêtu de violet" />
      </div>
    </section>
  );
}
