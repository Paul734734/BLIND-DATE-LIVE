import "./navbar.css";

const LOGO_SRC = "/logo.png"; // à ajuster selon le Sprint 0

const LINKS = [
  { label: "Accueil", active: true },
  { label: "Découvrir", caret: true },
  { label: "Compétitions", caret: true },
  { label: "Événements" },
  { label: "Classement" },
];

export function Navbar() {
  return (
    <header className="bdl-nav">
      <img className="bdl-nav__logo" src={LOGO_SRC} alt="Blind Date Live" />
      <nav className="bdl-nav__links" aria-label="Navigation principale">
        {LINKS.map((l) => (
          <a
            key={l.label}
            href="#"
            className={`bdl-nav__link${l.active ? " is-active" : ""}`}
            aria-current={l.active ? "page" : undefined}
          >
            {l.label}
            {l.caret && <span aria-hidden="true"> ▾</span>}
          </a>
        ))}
      </nav>
      <div className="bdl-nav__actions">
        <button className="bdl-nav__icon" aria-label="Rechercher">🔍</button>
        <button className="bdl-nav__icon bdl-nav__bell" aria-label="Notifications">🔔</button>
        <span className="bdl-nav__avatar" aria-label="Profil">P</span>
      </div>
    </header>
  );
}
