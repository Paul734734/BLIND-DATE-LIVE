import { useState, type FormEvent, type ReactNode } from 'react';
import { Button } from '../components/Button';

const demoNotice = (
  <p className="bdl-demo-notice">
    Aperçu de la maquette · données de démonstration, sans compte connecté
  </p>
);

function PageHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="bdl-page-heading">
      {eyebrow && <p className="bdl-page-heading__eyebrow">{eyebrow}</p>}
      <h1>{title}</h1>
      {description && <p>{description}</p>}
    </div>
  );
}

function Metric({ icon, value, label }: { icon: string; value: string; label: string }) {
  return (
    <div className="bdl-metric">
      <span aria-hidden="true">{icon}</span>
      <p>
        <strong>{value}</strong>
        <small>{label}</small>
      </p>
    </div>
  );
}

function DemoTag() {
  return <span className="bdl-demo-tag">DÉMO</span>;
}

export function DashboardHome() {
  return (
    <>
      {demoNotice}
      <section className="bdl-live-banner">
        <div className="bdl-live-banner__copy">
          <p className="bdl-live-banner__eyebrow">
            <i /> LIVE HEBDOMADAIRE <DemoTag />
          </p>
          <h1>Couples en Scène</h1>
          <p>Ce soir · 20h00</p>
          <a href="#evenements" className="bdl-button bdl-button--white">
            Voir le live <span aria-hidden="true">→</span>
          </a>
        </div>
        <div className="bdl-live-banner__art" aria-hidden="true">
          <img src="/images/home/hero-couple.jpg" alt="" />
        </div>
        <span className="bdl-live-banner__heart" aria-hidden="true">
          ♥
        </span>
      </section>

      <div className="bdl-section-title">
        <h2>
          Ton univers BDL <span aria-hidden="true">♥</span>
        </h2>
        <a href="#matching">Voir tout →</a>
      </div>
      <section className="bdl-feature-grid" aria-label="Fonctionnalités principales">
        <a href="#matching" className="bdl-feature-card">
          <span className="bdl-feature-card__icon">♡</span>
          <strong>Matching</strong>
          <small>Trouvez votre match idéal</small>
        </a>
        <a href="#defis" className="bdl-feature-card">
          <span className="bdl-feature-card__icon">♜</span>
          <strong>Défis</strong>
          <small>Testez votre complicité</small>
        </a>
        <a href="#classement" className="bdl-feature-card">
          <span className="bdl-feature-card__icon">♧</span>
          <strong>Classement</strong>
          <small>Grimpez au sommet</small>
        </a>
      </section>

      <div className="bdl-section-title">
        <h2>Événements à venir</h2>
        <a href="#evenements">Voir tout →</a>
      </div>
      <section className="bdl-event-preview">
        <div className="bdl-event-preview__premium">
          <span aria-hidden="true">♛</span>
          <p>
            <strong>Premium</strong>
            <small>Des avantages pour deux</small>
          </p>
          <a href="#abonnement" aria-label="Voir les abonnements">
            →
          </a>
        </div>
        <article className="bdl-event-preview__event">
          <span className="bdl-event-preview__trophy" aria-hidden="true">
            🏆
          </span>
          <div>
            <strong>Défi Couple Express</strong>
            <small>
              5 déc. · 19h00 <DemoTag />
            </small>
          </div>
          <a className="bdl-button bdl-button--primary" href="#defis">
            Participer
          </a>
        </article>
      </section>
    </>
  );
}

const demoProfile = {
  name: 'Mélissa',
  age: 22,
  city: 'Yaoundé',
  distance: '12 km',
  interests: ['Voyage', 'Musique', 'Gaming'],
  bio: 'Une fille simple, qui croit en l’amour vrai et qui adore les défis.',
};

export function MatchingPage() {
  const [feedback, setFeedback] = useState('');
  return (
    <>
      {demoNotice}
      <PageHeading
        eyebrow="RENCONTRES"
        title="Votre prochain match"
        description="Prenez le temps de découvrir ce profil."
      />
      <section className="bdl-match-card">
        <div className="bdl-match-card__photo">
          <img
            src="/images/home/profile-demo.jpg"
            alt="Illustration de démonstration du profil de Mélissa"
          />
          <span className="bdl-online">
            <i /> En ligne · démo
          </span>
        </div>
        <div className="bdl-match-card__details">
          <DemoTag />
          <h2>
            {demoProfile.name}, {demoProfile.age} ans <span aria-label="profil vérifié">✓</span>
          </h2>
          <p className="bdl-match-card__location">
            ⌖ {demoProfile.city} <span>·</span> {demoProfile.distance}
          </p>
          <div className="bdl-chip-row">
            {demoProfile.interests.map((interest) => (
              <span className="bdl-chip" key={interest}>
                {interest}
              </span>
            ))}
            <span className="bdl-chip">+2</span>
          </div>
          <h3>À propos de moi</h3>
          <p className="bdl-match-card__bio">
            {demoProfile.bio} <span aria-hidden="true">♥</span>
          </p>
          <div className="bdl-match-card__actions">
            <button
              type="button"
              className="bdl-round-action bdl-round-action--skip"
              onClick={() => setFeedback('Profil ignoré dans cet aperçu de démonstration.')}
              aria-label="Passer ce profil"
            >
              ×
            </button>
            <button
              type="button"
              className="bdl-round-action bdl-round-action--like"
              onClick={() =>
                setFeedback(
                  'Intérêt enregistré localement pour cette démonstration. Aucun profil réel n’a été contacté.',
                )
              }
              aria-label="Aimer ce profil"
            >
              ♥
            </button>
          </div>
          {feedback && (
            <p className="bdl-inline-feedback" role="status">
              {feedback}
            </p>
          )}
        </div>
      </section>
      <div className="bdl-matching-note">
        Les propositions réelles et leur compatibilité nécessitent un compte vérifié et le service
        de matching.
      </div>
    </>
  );
}

export function ProfilePage() {
  return (
    <>
      {demoNotice}
      <PageHeading
        eyebrow="PROFIL"
        title="Profil & détails"
        description="Les informations de démonstration ci-dessous ne sont pas associées à un membre réel."
      />
      <section className="bdl-profile-card">
        <div className="bdl-profile-card__cover">
          <img src="/images/home/profile-demo.jpg" alt="Illustration de profil de démonstration" />
          <span className="bdl-online">
            <i /> En ligne · démo
          </span>
        </div>
        <div className="bdl-profile-card__body">
          <DemoTag />
          <h2>
            Mélissa, 22 ans <span>✓</span>
          </h2>
          <p>⌖ Yaoundé · 12 km</p>
          <div className="bdl-chip-row">
            <span className="bdl-chip">Voyage</span>
            <span className="bdl-chip">Musique</span>
            <span className="bdl-chip">Gaming</span>
            <span className="bdl-chip">+2</span>
          </div>
          <h3>À propos de moi</h3>
          <p>
            Une fille simple, qui croit en l’amour vrai et qui adore les défis{' '}
            <span aria-hidden="true">♥</span>
          </p>
          <div className="bdl-profile-compatibility">
            <div>
              <span>Compatibilité indicative</span>
              <strong>—</strong>
            </div>
            <p>Le score apparaît après le calcul du moteur de matching.</p>
          </div>
          <a href="#matching" className="bdl-button bdl-button--primary">
            Découvrir le matching
          </a>
        </div>
      </section>
    </>
  );
}

type DemoMessage = { text: string; sent: boolean; time: string };

export function MessagesPage() {
  const [messages, setMessages] = useState<DemoMessage[]>([
    { text: 'Salut, ravie de faire ta connaissance !', sent: false, time: '10:42' },
    { text: 'Moi aussi, on commence par quel défi ?', sent: true, time: '10:45' },
  ]);
  const [draft, setDraft] = useState('');
  const send = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const text = draft.trim();
    if (!text) return;
    setMessages((current) => [
      ...current,
      {
        text,
        sent: true,
        time: new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }),
      },
    ]);
    setDraft('');
  };
  return (
    <>
      {demoNotice}
      <PageHeading
        eyebrow="MESSAGERIE"
        title="Messages"
        description="Une conversation privée est accessible uniquement après un matching mutuel."
      />
      <section className="bdl-chat-layout">
        <aside className="bdl-conversations">
          <h2>Conversations</h2>
          <a href="#messages" className="bdl-conversation is-active">
            <span className="bdl-conversation__avatar">M</span>
            <span>
              <strong>
                Mélissa <DemoTag />
              </strong>
              <small>Démo · Salut, ravie de…</small>
            </span>
            <i>1</i>
          </a>
          <p>Aucune conversation réelle : le service de messagerie n’est pas encore connecté.</p>
        </aside>
        <div className="bdl-chat">
          <header>
            <span className="bdl-conversation__avatar">M</span>
            <div>
              <strong>Mélissa · démonstration</strong>
              <small>Conversation fictive</small>
            </div>
          </header>
          <div className="bdl-chat__messages" aria-live="polite">
            {messages.map((message, index) => (
              <div
                key={`${message.time}-${index}`}
                className={`bdl-message${message.sent ? ' is-sent' : ''}`}
              >
                <p>{message.text}</p>
                <time>{message.time}</time>
              </div>
            ))}
          </div>
          <form className="bdl-chat__composer" onSubmit={send}>
            <label className="sr-only" htmlFor="demo-message">
              Écrire un message
            </label>
            <input
              id="demo-message"
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              placeholder="Écrire un message…"
              maxLength={500}
            />
            <button type="submit" disabled={!draft.trim()} aria-label="Envoyer le message">
              ➤
            </button>
          </form>
          <p className="bdl-chat__disclaimer">
            Envoi local uniquement · aucun message n’est transmis.
          </p>
        </div>
      </section>
    </>
  );
}

export function CouplePage() {
  return (
    <>
      {demoNotice}
      <PageHeading
        eyebrow="ESPACE COUPLE"
        title="Notre couple ♥"
        description="L’espace partagé des partenaires après acceptation mutuelle."
      />
      <section className="bdl-couple-card">
        <div className="bdl-couple-card__photo">
          <img src="/images/home/hero-couple.jpg" alt="Illustration de couple de démonstration" />
          <span className="bdl-couple-heart">♥</span>
        </div>
        <DemoTag />
        <h2>Votre espace couple</h2>
        <p>Ensemble depuis —</p>
        <p className="bdl-couple-card__muted">
          Les informations du couple apparaîtront après sa formation effective.
        </p>
        <div className="bdl-couple-metrics">
          <Metric icon="🔥" value="—" label="Streak" />
          <Metric icon="🌟" value="—" label="XP du couple" />
        </div>
        <div className="bdl-couple-actions">
          <a href="#messages">
            ▤<span>Messagerie</span>
          </a>
          <a href="#defis">
            ♜<span>Défis</span>
          </a>
          <a href="#cadeaux">
            ♕<span>Cadeaux</span>
          </a>
        </div>
      </section>
    </>
  );
}

const challengeList = [
  {
    title: 'Défi Couple Express',
    detail: 'Un défi de complicité à réaliser à deux.',
    date: 'Défi de démonstration',
    icon: '🏆',
    color: 'gold',
  },
  {
    title: 'Question surprise',
    detail: 'Découvrez vos façons de communiquer.',
    date: 'Format individuel',
    icon: '💬',
    color: 'pink',
  },
  {
    title: 'Le duo créatif',
    detail: 'Imaginez une réponse ensemble.',
    date: 'Défi en duo',
    icon: '✨',
    color: 'purple',
  },
];

export function ChallengesPage() {
  const [open, setOpen] = useState<string | null>(null);
  return (
    <>
      {demoNotice}
      <PageHeading
        eyebrow="JEUX & COMPÉTITIONS"
        title="Défis"
        description="Les défis officiels et leurs barèmes seront publiés avant ouverture."
      />
      <section className="bdl-card-grid">
        {challengeList.map((challenge) => (
          <article className="bdl-challenge-card" key={challenge.title}>
            <div className={`bdl-challenge-card__art is-${challenge.color}`} aria-hidden="true">
              {challenge.icon}
            </div>
            <div className="bdl-challenge-card__body">
              <DemoTag />
              <p className="bdl-card-eyebrow">{challenge.date}</p>
              <h2>{challenge.title}</h2>
              <p>{challenge.detail}</p>
              <button
                className="bdl-text-button"
                type="button"
                aria-expanded={open === challenge.title}
                onClick={() => setOpen(open === challenge.title ? null : challenge.title)}
              >
                {open === challenge.title ? 'Masquer les détails' : 'Voir les détails'}{' '}
                <span aria-hidden="true">→</span>
              </button>
              {open === challenge.title && (
                <div className="bdl-expanded-details" role="region">
                  <strong>Participation indisponible</strong>
                  <p>
                    Le défi n’est pas publié. Son barème et ses dates seront verrouillés avant son
                    ouverture.
                  </p>
                </div>
              )}
            </div>
          </article>
        ))}
      </section>
    </>
  );
}

export function EventsPage() {
  return (
    <>
      {demoNotice}
      <PageHeading
        eyebrow="RENDEZ-VOUS BDL"
        title="Événements"
        description="Lives et rendez-vous communautaires annoncés par l’équipe BDL."
      />
      <section className="bdl-event-list">
        <article className="bdl-event-card bdl-event-card--live">
          <div className="bdl-event-card__image">
            <img src="/images/home/hero-couple.jpg" alt="Illustration événement BDL" />
            <span>LIVE · DÉMO</span>
          </div>
          <div>
            <p className="bdl-card-eyebrow">LIVE HEBDOMADAIRE</p>
            <h2>Couples en Scène</h2>
            <p>Un format de divertissement prévu chaque semaine.</p>
            <p className="bdl-event-date">Date et horaire à confirmer</p>
            <button type="button" className="bdl-button bdl-button--primary" disabled>
              Inscription indisponible
            </button>
          </div>
        </article>
        <article className="bdl-event-card">
          <div className="bdl-event-card__date">
            <strong>—</strong>
            <span>À venir</span>
          </div>
          <div>
            <DemoTag />
            <h2>Défi Couple Express</h2>
            <p>Un événement sera publié avec ses conditions de participation.</p>
            <button type="button" className="bdl-button bdl-button--outline" disabled>
              Dates à confirmer
            </button>
          </div>
        </article>
      </section>
    </>
  );
}

const ranks = [
  { rank: '01', name: 'Couple A', points: '—', medal: '🥇' },
  { rank: '02', name: 'Couple B', points: '—', medal: '🥈' },
  { rank: '03', name: 'Couple C', points: '—', medal: '🥉' },
];

export function LeaderboardPage() {
  const [period, setPeriod] = useState('Semaine');
  return (
    <>
      {demoNotice}
      <PageHeading
        eyebrow="COMPÉTITION"
        title="Classement"
        description="Les classements sont calculés côté serveur à partir des scores validés."
      />
      <section className="bdl-leaderboard">
        <div className="bdl-leaderboard__header">
          <div>
            <DemoTag />
            <h2>Couples en scène</h2>
            <p>Points compétitifs hebdomadaires (PCH)</p>
          </div>
          <label>
            Période
            <select
              aria-label="Période du classement"
              value={period}
              onChange={(event) => setPeriod(event.target.value)}
            >
              <option>Semaine</option>
              <option>Saison</option>
              <option>VIP</option>
            </select>
          </label>
        </div>
        <div
          className="bdl-leaderboard__table"
          role="table"
          aria-label="Classement de démonstration"
        >
          <div className="bdl-leaderboard__row is-heading" role="row">
            <span>Rang</span>
            <span>Couple</span>
            <span>Points</span>
          </div>
          {ranks.map((rank) => (
            <div className="bdl-leaderboard__row" role="row" key={rank.rank}>
              <span>
                {rank.medal} {rank.rank}
              </span>
              <strong>
                {rank.name} <DemoTag />
              </strong>
              <span>{rank.points}</span>
            </div>
          ))}
        </div>
        <p className="bdl-leaderboard__empty">Aucun résultat officiel n’est disponible.</p>
      </section>
    </>
  );
}

const plans = [
  {
    name: 'Célibataire',
    price: '2 500',
    detail: 'Crédit de recherche · 30 jours après formation du couple',
    featured: false,
  },
  {
    name: 'Couple',
    price: '5 000',
    detail: 'Accès 30 jours pour les deux partenaires',
    featured: true,
  },
  {
    name: 'VIP',
    price: '10 000',
    detail: 'Avantages VIP non compétitifs · 30 jours pour deux',
    featured: false,
  },
];

export function SubscriptionPage() {
  return (
    <>
      {demoNotice}
      <PageHeading
        eyebrow="OFFRES BDL"
        title="Abonnement"
        description="Tarifs de référence du cahier des charges, sous réserve de validation des prestataires et conditions de lancement."
      />
      <div className="bdl-plan-grid">
        {plans.map((plan) => (
          <article
            className={`bdl-plan-card${plan.featured ? ' is-featured' : ''}`}
            key={plan.name}
          >
            <DemoTag />
            <p className="bdl-plan-card__eyebrow">OFFRE {plan.name.toUpperCase()}</p>
            <h2>{plan.name}</h2>
            <p className="bdl-plan-card__price">
              {plan.price}
              <small> FCFA</small>
            </p>
            <p className="bdl-plan-card__detail">{plan.detail}</p>
            <ul>
              <li>Profil et préférences</li>
              <li>Accès selon éligibilité</li>
              <li>Pas d’avantage compétitif VIP</li>
            </ul>
            <button type="button" className="bdl-button bdl-button--primary" disabled>
              Paiement non configuré
            </button>
          </article>
        ))}
      </div>
      <p className="bdl-inline-note">
        Aucun paiement n’est initié tant que les intégrations CamPay/Maviance ne sont pas
        configurées et vérifiées.
      </p>
    </>
  );
}

export function GiftsPage() {
  const gifts = [
    { name: 'Cœur', price: '100', icon: '♥' },
    { name: 'Rose', price: '250', icon: '🌹' },
    { name: 'Diamant', price: '1 000', icon: '💎' },
  ];
  return (
    <>
      {demoNotice}
      <PageHeading
        eyebrow="CADEAUX VIRTUELS"
        title="Envoyer un cadeau"
        description="Les cadeaux sont des achats numériques : ils ne donnent ni votes, ni XP, ni points compétitifs."
      />
      <div className="bdl-plan-grid">
        {gifts.map((gift) => (
          <article className="bdl-plan-card" key={gift.name}>
            <DemoTag />
            <span className="bdl-gift-icon" aria-hidden="true">
              {gift.icon}
            </span>
            <h2>{gift.name}</h2>
            <p className="bdl-plan-card__price">
              {gift.price}
              <small> FCFA</small>
            </p>
            <button type="button" className="bdl-button bdl-button--primary" disabled>
              Paiement non configuré
            </button>
          </article>
        ))}
      </div>
      <p className="bdl-inline-note">
        L’achat est désactivé jusqu’à l’intégration réelle du prestataire de paiement.
      </p>
    </>
  );
}

export function ConceptPage() {
  return (
    <>
      {demoNotice}
      <PageHeading
        eyebrow="L’UNIVERS BDL"
        title="Trouvez l’amour, vivez l’aventure !"
        description="Blind Date Live réunit rencontres consenties, défis à deux et événements communautaires."
      />
      <section className="bdl-concept-hero">
        <div>
          <h2>Une rencontre, une aventure</h2>
          <p>
            Créez un profil, partagez vos préférences et découvrez des propositions compatibles. La
            conversation s’ouvre après acceptation mutuelle.
          </p>
          <a href="#inscription" className="bdl-button bdl-button--primary">
            Commencer →
          </a>
        </div>
        <img src="/images/home/hero-couple.jpg" alt="Illustration du couple BDL" />
      </section>
      <section className="bdl-concept-steps">
        <article>
          <span>01</span>
          <h2>Faites connaissance</h2>
          <p>
            Complétez votre profil et vos préférences en gardant privées vos réponses sensibles.
          </p>
        </article>
        <article>
          <span>02</span>
          <h2>Acceptez à deux</h2>
          <p>Le couple se forme uniquement après accord mutuel et vérifications requises.</p>
        </article>
        <article>
          <span>03</span>
          <h2>Vivez l’aventure</h2>
          <p>Partagez des défis et participez aux événements lorsqu’ils seront ouverts.</p>
        </article>
      </section>
    </>
  );
}

export function LoadingPage() {
  return (
    <main className="bdl-loading-page">
      <div className="bdl-loading-card">
        <img src="/images/home/hero-couple.jpg" alt="Illustration BDL" />
        <span className="bdl-loading-heart" aria-hidden="true">
          ♡
        </span>
        <h1>Préparez-vous…</h1>
        <p>Une belle surprise vous attend ♥</p>
        <span className="bdl-loading-spinner" role="status" aria-label="Chargement" />
      </div>
    </main>
  );
}

export function ComponentStatesPage() {
  const [success, setSuccess] = useState(false);
  const [errorVisible, setErrorVisible] = useState(true);
  return (
    <>
      <div className="bdl-demo-notice">Aperçu des composants · interactions de démonstration</div>
      <PageHeading
        eyebrow="DESIGN SYSTEM BDL"
        title="Boutons & états"
        description="Variantes, états clavier, chargement et retours visuels."
      />
      <section className="bdl-component-gallery">
        <div>
          <h2>Actions</h2>
          <Button>Continuer →</Button>
          <Button variant="outline">Annuler</Button>
          <Button loading>Chargement…</Button>
          <Button variant="success" onClick={() => setSuccess((current) => !current)}>
            {success ? 'Succès !' : 'Confirmer'}
          </Button>
          <Button disabled>Désactivé</Button>
        </div>
        <div>
          <h2>Actions rapides</h2>
          <button
            className="bdl-round-action bdl-round-action--like"
            type="button"
            aria-label="Favori"
          >
            ♥
          </button>
          <button className="bdl-round-action" type="button" aria-label="Envoyer">
            ➤
          </button>
          <button className="bdl-round-action" type="button" aria-label="Cadeau">
            ♕
          </button>
        </div>
        <div>
          <h2>Notifications</h2>
          {success && (
            <p className="bdl-toast bdl-toast--success" role="status">
              ✓ Action terminée dans cet aperçu{' '}
              <button type="button" onClick={() => setSuccess(false)} aria-label="Fermer">
                ×
              </button>
            </p>
          )}
          {errorVisible && (
            <p className="bdl-toast bdl-toast--error" role="alert">
              ! Connexion indisponible{' '}
              <button type="button" onClick={() => setErrorVisible(false)} aria-label="Fermer">
                ×
              </button>
            </p>
          )}
          <button className="bdl-text-button" type="button" onClick={() => setErrorVisible(true)}>
            Réafficher l’erreur
          </button>
        </div>
      </section>
    </>
  );
}

type DemoNotification = { id: number; title: string; detail: string; read: boolean };

export function NotificationsPage() {
  const [notifications, setNotifications] = useState<DemoNotification[]>([
    {
      id: 1,
      title: 'Bienvenue dans votre aperçu BDL',
      detail: 'Ceci est une notification de démonstration.',
      read: false,
    },
    {
      id: 2,
      title: 'Les défis arrivent bientôt',
      detail: 'Les dates seront annoncées une fois le calendrier publié.',
      read: true,
    },
  ]);
  const unread = notifications.filter((item) => !item.read).length;
  return (
    <>
      {demoNotice}
      <PageHeading
        eyebrow="CENTRE DE NOTIFICATIONS"
        title="Notifications"
        description="Séparez les alertes de sécurité et de paiement des messages commerciaux."
      />
      <div className="bdl-notifications-actions">
        <span>{unread} non lue(s)</span>
        <button
          type="button"
          className="bdl-text-button"
          onClick={() =>
            setNotifications((items) => items.map((item) => ({ ...item, read: true })))
          }
        >
          Tout marquer comme lu
        </button>
      </div>
      <section className="bdl-notification-list">
        {notifications.map((item) => (
          <article className={`bdl-notification-card${item.read ? ' is-read' : ''}`} key={item.id}>
            <span aria-hidden="true">{item.read ? '♡' : '♥'}</span>
            <div>
              <DemoTag />
              <h2>{item.title}</h2>
              <p>{item.detail}</p>
            </div>
            <time>Démo</time>
          </article>
        ))}
      </section>
    </>
  );
}

export function SettingsPage() {
  const [preferences, setPreferences] = useState({
    email: false,
    push: true,
    readReceipts: true,
    discovery: true,
  });
  const toggle = (key: keyof typeof preferences) =>
    setPreferences((current) => ({ ...current, [key]: !current[key] }));
  const rows: { key: keyof typeof preferences; label: string; detail: string }[] = [
    {
      key: 'discovery',
      label: 'Profil visible dans la découverte',
      detail: 'Contrôle de démonstration, non enregistré côté serveur.',
    },
    {
      key: 'readReceipts',
      label: 'Confirmations de lecture',
      detail: 'Préférence locale temporaire.',
    },
    {
      key: 'push',
      label: 'Notifications push',
      detail: 'Le navigateur doit prendre en charge Web Push.',
    },
    {
      key: 'email',
      label: 'Messages commerciaux',
      detail: 'Les alertes de sécurité restent séparées.',
    },
  ];
  return (
    <>
      {demoNotice}
      <PageHeading
        eyebrow="VOTRE COMPTE"
        title="Paramètres"
        description="Préférences temporaires de démonstration ; les changements ne sont pas encore enregistrés."
      />
      <div className="bdl-settings-grid">
        <section className="bdl-settings-card">
          <h2>Préférences</h2>
          {rows.map((row) => (
            <label className="bdl-setting-row" key={row.key}>
              <span>
                <strong>{row.label}</strong>
                <small>{row.detail}</small>
              </span>
              <input
                type="checkbox"
                checked={preferences[row.key]}
                onChange={() => toggle(row.key)}
              />
            </label>
          ))}
        </section>
        <section className="bdl-settings-card">
          <h2>Compte & sécurité</h2>
          <a href="#profil" className="bdl-setting-link">
            <span>
              <strong>Profil</strong>
              <small>Consultez les informations de profil</small>
            </span>
            <span aria-hidden="true">→</span>
          </a>
          <a href="#connexion" className="bdl-setting-link">
            <span>
              <strong>Connexion et téléphone</strong>
              <small>Authentification non connectée</small>
            </span>
            <span aria-hidden="true">→</span>
          </a>
          <button type="button" className="bdl-setting-link" disabled>
            <span>
              <strong>Fermer le compte</strong>
              <small>Disponible avec le service de compte.</small>
            </span>
          </button>
        </section>
      </div>
    </>
  );
}

export type AuthMode = 'connexion' | 'inscription' | 'mot-de-passe-oublie' | 'reinitialisation';

const authConfig: Record<
  AuthMode,
  { title: string; description: string; endpoint: string; submit: string }
> = {
  connexion: {
    title: 'Ravi de vous revoir',
    description: 'Connectez-vous avec votre numéro de téléphone.',
    endpoint: '/auth/login',
    submit: 'Recevoir mon code',
  },
  inscription: {
    title: 'Rejoignez l’aventure',
    description: 'Créez votre compte BLIND DATE LIVE.',
    endpoint: '/auth/register',
    submit: 'Créer mon compte',
  },
  'mot-de-passe-oublie': {
    title: 'Récupérer mon accès',
    description: 'Recevez un code de vérification sur votre téléphone.',
    endpoint: '/auth/recovery',
    submit: 'Envoyer le code',
  },
  reinitialisation: {
    title: 'Réinitialiser mon accès',
    description: 'Saisissez le code reçu et choisissez un nouveau mot de passe.',
    endpoint: '/auth/reset-password',
    submit: 'Réinitialiser',
  },
};

export function AuthPage({ mode }: { mode: AuthMode }) {
  const [status, setStatus] = useState('');
  const [busy, setBusy] = useState(false);
  const config = authConfig[mode];
  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setBusy(true);
    setStatus('');
    const formData = new FormData(event.currentTarget);
    const payload = Object.fromEntries(formData.entries());
    try {
      const apiBase = import.meta.env.VITE_API_BASE_URL ?? '/api/v1';
      const response = await fetch(`${apiBase}${config.endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!response.ok || !response.headers.get('content-type')?.includes('application/json')) {
        throw new Error('API indisponible');
      }
      setStatus('La demande a été transmise au service de compte.');
    } catch {
      setStatus('Le service de compte n’est pas connecté. Aucun compte ni code n’a été créé.');
    } finally {
      setBusy(false);
    }
  };
  const birthDateMax = new Date(new Date().setFullYear(new Date().getFullYear() - 18))
    .toISOString()
    .slice(0, 10);
  const birthDateMin = new Date(new Date().setFullYear(new Date().getFullYear() - 30))
    .toISOString()
    .slice(0, 10);
  return (
    <main className="bdl-auth-page">
      <a href="#accueil" className="bdl-auth-page__brand">
        <img src="/src/assets/logo.png" alt="Blind Date Live" />
      </a>
      <section className="bdl-auth-card">
        <PageHeading
          eyebrow="ESPACE MEMBRE"
          title={config.title}
          description={config.description}
        />
        <form onSubmit={submit} className="bdl-form">
          {mode === 'inscription' && (
            <label>
              Prénom ou pseudonyme
              <input name="displayName" required minLength={2} maxLength={40} autoComplete="name" />
            </label>
          )}
          <label>
            Téléphone
            <input
              name="phone"
              type="tel"
              required
              autoComplete="tel"
              placeholder="+237 6XX XXX XXX"
              pattern="\+?[0-9 ()-]{8,20}"
            />
          </label>
          {mode === 'inscription' && (
            <label>
              Date de naissance (18 à 30 ans)
              <input name="birthDate" type="date" required min={birthDateMin} max={birthDateMax} />
            </label>
          )}
          {mode === 'reinitialisation' && (
            <>
              <label>
                Code reçu
                <input name="otp" inputMode="numeric" required minLength={4} maxLength={8} />
              </label>
              <label>
                Nouveau mot de passe
                <input
                  name="newPassword"
                  type="password"
                  required
                  minLength={12}
                  autoComplete="new-password"
                />
              </label>
            </>
          )}
          <label className="bdl-checkbox">
            <input name="termsAccepted" type="checkbox" required={mode === 'inscription'} />
            {mode === 'inscription'
              ? 'J’accepte les conditions et la politique de confidentialité.'
              : 'Je confirme être autorisé à accéder à ce compte.'}
          </label>
          <button type="submit" className="bdl-button bdl-button--primary" disabled={busy}>
            {busy ? 'Chargement…' : config.submit}
          </button>
          {status && (
            <p className="bdl-form__status" role="status">
              {status}
            </p>
          )}
        </form>
        <nav className="bdl-auth-links" aria-label="Aide de connexion">
          <a href="#connexion">Connexion</a>
          <a href="#inscription">Créer un compte</a>
          <a href="#mot-de-passe-oublie">Accès oublié ?</a>
          <a href="#reinitialisation">Réinitialisation</a>
        </nav>
        <p className="bdl-auth-note">
          Les vérifications d’âge et l’envoi OTP ne fonctionnent pas tant que l’API et le
          fournisseur SMS ne sont pas configurés.
        </p>
      </section>
    </main>
  );
}

export function NotFoundPage({ route }: { route: string }) {
  return (
    <main className="bdl-not-found">
      <span aria-hidden="true">♡</span>
      <p>Page introuvable</p>
      <h1>La route « {route || '(vide)'} » n’existe pas.</h1>
      <a href="#accueil" className="bdl-button bdl-button--primary">
        Retour à l’accueil
      </a>
    </main>
  );
}

export function PageCard({ children }: { children: ReactNode }) {
  return <div className="bdl-page-card">{children}</div>;
}
