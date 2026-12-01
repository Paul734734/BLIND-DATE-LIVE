const offers = [
  { name: 'Célibataire', price: '2 500 FCFA', detail: 'Crédit de recherche. Les 30 jours démarrent à la formation effective du couple.' },
  { name: 'Couple', price: '5 000 FCFA', detail: 'Accès de 30 jours pour les deux partenaires.' },
  { name: 'VIP', price: '10 000 FCFA', detail: 'Avantages dédiés à deux, sans avantage compétitif.' },
];

const questions = [
  { title: 'À qui s’adresse BLIND DATE LIVE ?', answer: 'La plateforme est conçue pour des personnes âgées de 18 à 30 ans. Les comptes mineurs sont exclus.' },
  { title: 'Quand le couple est-il formé ?', answer: 'Uniquement après une acceptation mutuelle et les vérifications nécessaires. Aucun message privé ne s’ouvre avant cette étape.' },
  { title: 'Le statut VIP augmente-t-il les scores ?', answer: 'Non. Le statut VIP ne donne aucun point ni avantage dans les classements compétitifs généraux.' },
  { title: 'Comment fonctionnent les paiements ?', answer: 'Les moyens de paiement seront activés après configuration et vérification des prestataires. Aucun achat n’est disponible dans cet aperçu.' },
];

export function HomeSections() {
  return (
    <div className="bdl-home-sections">
      <section className="bdl-public-section" id="section-concept">
        <p className="bdl-public-section__eyebrow">L’UNIVERS BDL</p>
        <h2>Une rencontre, une aventure</h2>
        <p className="bdl-public-section__lead">BLIND DATE LIVE rassemble des rencontres consenties, des défis à deux et des événements pour vivre une expérience commune.</p>
        <div className="bdl-public-cards">
          <article><span aria-hidden="true">♡</span><h3>Un matching attentif</h3><p>Des préférences et des valeurs guident des propositions compatibles. Le score reste une indication, pas une promesse.</p></article>
          <article id="section-defis"><span aria-hidden="true">♜</span><h3>Des défis à partager</h3><p>Des formats individuels et en duo, avec règles et barèmes annoncés avant leur ouverture.</p></article>
          <article id="section-evenements"><span aria-hidden="true">✦</span><h3>Des événements en direct</h3><p>Des lives et rendez-vous communautaires annoncés quand leur calendrier est confirmé.</p></article>
        </div>
      </section>

      <section className="bdl-public-section bdl-public-section--soft" id="section-fonctionnement">
        <p className="bdl-public-section__eyebrow">COMMENT ÇA MARCHE</p>
        <h2>Votre aventure en trois étapes</h2>
        <div className="bdl-step-grid">
          <article><strong>01</strong><h3>Créez votre profil</h3><p>Présentez-vous et partagez vos préférences en gardant les réponses sensibles privées.</p></article>
          <article><strong>02</strong><h3>Acceptez à deux</h3><p>Une conversation commence seulement après le consentement mutuel.</p></article>
          <article><strong>03</strong><h3>Vivez l’expérience</h3><p>Découvrez les défis, progressez ensemble et rejoignez les événements accessibles.</p></article>
        </div>
      </section>

      <section className="bdl-public-section" id="section-matching">
        <p className="bdl-public-section__eyebrow">MATCHING</p>
        <div className="bdl-public-feature"><div><h2>Une compatibilité construite sur vos réponses</h2><p>Le moteur compare vos attentes et préférences. Les données sensibles ne sont pas rendues publiques et les propositions ne déclenchent aucune conversation sans accord des deux personnes.</p><a className="bdl-button bdl-button--primary" href="#inscription">Commencer →</a></div><div className="bdl-public-feature__visual"><img src="/images/home/profile-demo.jpg" alt="Illustration d’un profil de démonstration" /><span aria-hidden="true">♡</span></div></div>
      </section>

      <section className="bdl-public-section bdl-public-section--soft" id="section-classement">
        <p className="bdl-public-section__eyebrow">OFFRES DE RÉFÉRENCE</p>
        <h2>Choisissez votre formule</h2>
        <div className="bdl-offer-grid">{offers.map((offer) => <article key={offer.name}><p>{offer.name}</p><strong>{offer.price}</strong><span>{offer.detail}</span><a href="#abonnement">En savoir plus →</a></article>)}</div>
      </section>

      <section className="bdl-public-section" id="section-faq">
        <p className="bdl-public-section__eyebrow">QUESTIONS FRÉQUENTES</p>
        <h2>À savoir avant de commencer</h2>
        <div className="bdl-faq">{questions.map((question) => <details key={question.title}><summary>{question.title}</summary><p>{question.answer}</p></details>)}</div>
      </section>

      <section className="bdl-public-contact" id="section-contact"><div><p className="bdl-public-section__eyebrow">RESTONS EN CONTACT</p><h2>Une question ?</h2><p>Le centre de support sera accessible avant l’ouverture des comptes et des paiements.</p></div><a className="bdl-button bdl-button--outline" href="#connexion">Accéder à l’espace membre</a></section>
      <footer className="bdl-public-footer"><a href="#accueil">BLIND DATE LIVE</a><span>Rencontres consenties · Données protégées · 18–30 ans</span><a href="#section-faq">Questions fréquentes</a></footer>
    </div>
  );
}
