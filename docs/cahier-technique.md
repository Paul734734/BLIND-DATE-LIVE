**BLIND DATE LIVE**

CAHIER DES CHARGES  
TECHNIQUE & EXÉCUTIONNEL

Spécification de référence pour construire la PWA complète, fonctionnelle et prête à être déployée

Version 1.0 — 1er décembre 2026  
Marché initial : Cameroun • Devise : XAF • Fuseau : Africa/Douala  
Produit : Progressive Web App responsive

<img src="media/image1.png" style="width:6.7in;height:4.46667in" />

**DOCUMENT MAÎTRE À FOURNIR À UNE IA DE DÉVELOPPEMENT OU À UNE ÉQUIPE TECHNIQUE**

# 0. INSTRUCTIONS IMPÉRATIVES AU CODEUR / À L’IA

Tu dois construire le produit complet décrit dans ce document. Tu n'es pas chargé de produire une simple démonstration, une landing page isolée, un prototype figma-like ou un squelette CRUD. Tu dois livrer une application réellement exécutable, connectée à une base de données, sécurisée, testée, documentée et déployable.

- Respecter le cahier des charges fonctionnel V3 de Blind Date Live et la maquette visuelle fournie. En cas de divergence, les règles métier V3 gouvernent le comportement; la maquette gouverne l'apparence et la hiérarchie visuelle.

- Ne pas remplacer une fonctionnalité demandée par un bouton factice, une alerte temporaire, des données codées en dur ou une simulation présentée comme réelle.

- Ne jamais inventer les identifiants, secrets, clés API, prix fournisseurs, contrats ou validations légales. Prévoir des variables d'environnement et des adaptateurs configurables.

- Ne pas supprimer silencieusement un module jugé complexe. Si une intégration externe exige des accès non fournis, livrer l'adaptateur, le mode sandbox, les écrans d'état et la procédure de configuration; marquer clairement la fonctionnalité comme non activable en production tant que les accès ne sont pas configurés.

- Développer par modules complets et faire fonctionner chaque parcours de bout en bout avant de passer au suivant.

- Ne pas créer de microservices prématurément. Utiliser un monolithe modulaire backend avec frontières métier explicites.

- Tout état financier, compétitif, d'abonnement, de couple, de vote et de qualification doit être calculé et validé côté serveur.

- Créer les tests automatisés, les migrations, les données de démonstration isolées de la production, le fichier .env.example, les scripts Docker et la documentation.

- Ne jamais utiliser de visuels de personnes générés par IA pour remplacer les photographies de couples prévues. Utiliser des images photographiques licites, avec autorisations et crédits suivis.

- Ne pas déclarer le projet prêt à la production tant que les critères de recette, sécurité, paiement, sauvegarde et conformité ne sont pas validés.

## Définition du résultat attendu

À la livraison, un nouvel utilisateur doit pouvoir découvrir le service, créer et vérifier un compte adulte, compléter son profil, payer une offre, recevoir une proposition de matching, accepter ou refuser, former un couple avec consentement réciproque, utiliser son espace couple, participer aux défis, consulter ses scores et classements, recevoir les notifications prévues et utiliser les autres fonctions autorisées par son statut. Les équipes internes doivent pouvoir administrer les opérations avec des droits séparés et des journaux d'audit.

# 1. SOURCES DE VÉRITÉ ET PÉRIMÈTRE

## 1.1 Documents de référence

- Cahier des charges fonctionnel, technique et financier Blind Date Live V3.0, daté du 30 novembre 2026 : source de vérité pour les règles métier, tarifs, scoring, paiements, rôles, sécurité, finance et feuille de route.

- Maquette visuelle jointe (1536 × 1024) : référence de la direction artistique, du layout desktop/tablette/mobile et des composants illustrés.

- Le présent document : traduction exécutable des deux sources en architecture, comportements d'interface, API, données, traitements, tests et règles de livraison.

## 1.2 Produit et public

Blind Date Live est une plateforme camerounaise de rencontres, divertissement et compétition pour personnes âgées de 18 à 30 ans. Le produit initial est une PWA. Les applications Android et iOS sont une évolution ultérieure réutilisant le backend.

La plateforme ne doit jamais accepter un compte mineur. La vérification d'âge, les contrôles et la procédure de traitement des profils suspects doivent être conçus avant ouverture publique.

## 1.3 Inclus dans la première PWA

- Site public et pages de présentation.

- Inscription, OTP, authentification, profils et préférences.

- Matching, propositions, acceptation mutuelle et création de couple.

- Abonnements, commandes, paiements Mobile Money, remboursements et registre financier.

- Espace couple, messagerie, médias, blocage et signalement.

- Jeux, défis, tournois, XP, PCH, PCS, divisions et classements.

- Lives hebdomadaires, votes, finale, jury et récompenses administrables.

- Cadeaux virtuels, ventilation comptable et historique.

- Codes influenceurs, attribution et commissions.

- Back-office : utilisateurs, matching, compétition, modération, finance, contenus et configuration.

## 1.4 Hors périmètre initial

Applications natives dès le jour 1; portefeuille utilisateur retirable; réseau vidéo propriétaire; promesse de trouver obligatoirement un partenaire. La diffusion live peut s'appuyer sur TikTok ou un fournisseur externe; la PWA conserve le calendrier, les pages d'événements et les résultats.

# 2. DIRECTION ARTISTIQUE ET REPRODUCTION DE LA MAQUETTE

## 2.1 Lecture de la maquette

La maquette comporte cinq familles visuelles : (1) écran d'accueil desktop avec hero photographique, navigation horizontale et indicateurs; (2) écran mobile de découverte/entrée avec logo, slogan, CTA et visuel de couple; (3) tableau de bord tablette avec sidebar, recherche, notifications, bannière live, raccourcis et événements; (4) écrans matching, profil détaillé et espace couple; (5) composants de boutons, états de chargement, succès, erreur et écran de préparation.

## 2.2 Tokens visuels

| **Token**       | **Valeur de départ** | **Usage**                                      |
|-----------------|----------------------|------------------------------------------------|
| Violet profond  | \#4B087A / \#54118A  | CTA principal, navigation active, titres forts |
| Violet primaire | \#7625B9             | Liens, actions, icônes actives                 |
| Lavande         | \#E9D1F5             | Surfaces, fonds de cartes et panneaux          |
| Rose clair      | \#F8E5F6             | Fonds doux, accents secondaires                |
| Fond principal  | \#FCF7FF             | Arrière-plan général                           |
| Texte principal | \#29123A             | Titres et contenus                             |
| Succès          | \#DDF7E6 / \#167A45  | Confirmation et validation                     |
| Erreur          | \#FCE4EC / \#B42352  | Alertes et erreurs                             |
| Rayons          | 16–24 px             | Cartes et panneaux; boutons 999 px si pill     |
| Ombres          | diffuses et légères  | Élévation des cartes, sans surcharger          |

Les couleurs exactes doivent être centralisées dans des variables CSS/Tailwind. Ne pas disperser des valeurs hexadécimales arbitraires dans les composants.

## 2.3 Typographie et composition

- Utiliser une police sans-serif contemporaine, lisible et disponible localement (ex. Inter ou Manrope); prévoir une police de logo distincte uniquement si les droits sont disponibles.

- Hiérarchie claire : grand slogan de hero, titres de section courts, textes secondaires plus discrets.

- Beaucoup d'espace blanc; cartes arrondies; dégradés subtils; éléments décoratifs en forme de cœur utilisés avec modération.

- Icônes cohérentes issues d'une bibliothèque unique (Lucide ou équivalent), jamais mélanger plusieurs styles.

- Les animations doivent soutenir la compréhension : transitions de route, apparition de cartes, feedback d'action, skeleton loading. Respecter prefers-reduced-motion.

## 2.4 Layout par appareil

| **Appareil**         | **Structure attendue**                                                        | **Navigation**                                                                        |
|----------------------|-------------------------------------------------------------------------------|---------------------------------------------------------------------------------------|
| Desktop ≥ 1200 px    | Hero et contenu pleine largeur; dashboard en grille; sidebar si espace membre | Navbar haute sur site public; sidebar dans dashboard                                  |
| Tablette 768–1199 px | Grille 2 colonnes selon contenu; sidebar compacte ou tiroir                   | Sidebar rétractable; barre supérieure                                                 |
| Mobile 320–767 px    | Une colonne, cartes pleine largeur, formulaires empilés                       | Bottom navigation pour les 5 destinations principales; sous-navigation contextualisée |

Sur mobile, utiliser une bottom navigation stable avec Accueil, Matching, Messages, Défis et Profil. Les autres rubriques (Événements, Classement, Mon Couple, Abonnement, Paramètres) restent accessibles depuis Accueil/Profil et les raccourcis contextuels. Ne pas transformer l'application en site mobile avec hamburger comme navigation principale.

## 2.5 Photographies et médias 4K

- Sources possibles : banques d'images sous licence commerciale (Unsplash, Pexels, Adobe Stock ou fournisseur contractuel). Vérifier les conditions de chaque image et les droits à l'image; une photo visible publiquement n'est pas automatiquement libre d'utilisation.

- Créer un registre des assets : fichier, source, URL d'origine, licence, date d'acquisition, modèle/autorisation si applicable, auteur/crédit, usage autorisé.

- Préférer des photos authentiques de couples adultes, naturelles, chaleureuses et diversifiées; cadrage horizontal pour hero desktop, vertical pour profils mobiles, carrés pour avatars/cartes.

- Acquérir des originaux haute résolution (4K ou plus lorsque disponible), mais ne jamais servir le fichier brut à tous les appareils. Générer AVIF/WebP et tailles responsives (ex. 480, 768, 1280, 1920 px), avec srcset, lazy loading et placeholder flouté.

- Stocker les médias dans un bucket privé/public selon leur sensibilité; images de profil contrôlées par permissions; médias privés accessibles via URL signée à durée limitée.

- Ne pas hotlinker les images depuis les sites sources en production. Ne pas aspirer des photos de réseaux sociaux. Les images de démonstration doivent être clairement séparées des images réelles des membres.

# 3. STACK TECHNIQUE OFFICIELLE

| **Couche**      | **Technologie retenue**                                    | **Règle d'implémentation**                                              |
|-----------------|------------------------------------------------------------|-------------------------------------------------------------------------|
| Frontend        | React + TypeScript + Vite                                  | SPA/PWA, composants typés, routes protégées                             |
| Style/UI        | Tailwind CSS + shadcn/ui + Radix                           | Design system personnalisé; ne pas conserver le style shadcn par défaut |
| Animations      | Framer Motion                                              | Animations courtes, accessibles, non bloquantes                         |
| État serveur    | TanStack Query                                             | Cache, invalidation, retry contrôlé                                     |
| État local      | Zustand ou Context ciblé                                   | Uniquement état UI/session léger                                        |
| Formulaires     | React Hook Form + Zod                                      | Validation client et validation serveur                                 |
| Backend         | NestJS + TypeScript                                        | Monolithe modulaire, REST /api/v1                                       |
| Base de données | PostgreSQL                                                 | Données métier transactionnelles                                        |
| ORM/migrations  | Prisma                                                     | Migrations versionnées; transactions explicites                         |
| Cache/queues    | Redis + BullMQ                                             | OTP, notifications, médias, tâches planifiées                           |
| Temps réel      | Socket.IO via NestJS Gateway                               | Chat, présence, événements et notifications                             |
| Fichiers        | Stockage objet S3 compatible                               | Photos, pièces jointes, vocaux, vidéos                                  |
| Paiements       | CamPay + Maviance                                          | Adaptateurs interchangeables; sandbox puis production                   |
| Notifications   | FCM + Web Push + email/SMS provider                        | Canaux selon disponibilité et consentement                              |
| Tests           | Vitest, React Testing Library, Jest, Supertest, Playwright | Unitaires, intégration, E2E                                             |
| Infra           | Docker + CI/CD                                             | Dev, staging et production séparés                                      |

## 3.1 Choix d'architecture

Le backend est un monolithe modulaire. Chaque module possède ses contrôleurs, services, règles, DTO, permissions et tests. Les modules communiquent par interfaces/services ou événements internes; ils ne doivent pas écrire directement dans les tables d'un autre domaine sans passer par son service métier.

## 3.2 Pourquoi cette stack

Elle conserve la proposition React/TypeScript, NestJS, PostgreSQL, Redis, WebSockets, stockage S3 et Docker du cahier V3, tout en ajoutant les outils pratiques pour produire une PWA maintenable : Vite, TanStack Query, Prisma, BullMQ, tests E2E et un design system contrôlé.

## 3.3 Règles de versions

Fixer les versions majeures dans package.json et le lockfile. Éviter les dépendances flottantes. Documenter les mises à jour majeures et exécuter la suite de tests avant toute mise à niveau.

# 4. ARCHITECTURE GLOBALE ET FLUX

Navigateur PWA → CDN/WAF/HTTPS → Frontend React → API NestJS → PostgreSQL. Redis sert au cache, aux limites de débit, à la présence et aux files BullMQ. NestJS dialogue avec les fournisseurs externes via adaptateurs (paiement, OTP, IA, stockage, notifications). Les médias sont envoyés directement ou via URL signée vers le stockage objet. Les webhooks fournisseurs reviennent au backend et sont authentifiés avant toute modification métier.

## 4.1 Contextes métier

| **Module**             | **Responsabilité principale**                                        |
|------------------------|----------------------------------------------------------------------|
| Identity & Access      | Comptes, OTP, sessions, rôles, permissions, vérification âge         |
| Profiles               | Profil public, préférences, questionnaire, photos et confidentialité |
| Matching               | Compatibilité, propositions, acceptations/refus, file d'attente      |
| Couples                | Lien de couple, consentements, statut, dissolution                   |
| Subscriptions          | Offres, périodes, renouvellement, éligibilité                        |
| Payments & Finance     | Commandes, webhooks, remboursements, ledger, rapprochement           |
| Messaging              | Conversations, messages, médias, blocage et signalements             |
| Challenges & Games     | Défis, tentatives, barèmes, validation                               |
| Scoring & Leaderboards | XP, PCH, PCS, snapshots, divisions, départages                       |
| Events & Lives         | Calendrier, sélection, live, présentateurs, résultats                |
| Voting & Finale        | Scrutins, anti-fraude, jury, finale, qualifications                  |
| Gifts                  | Catalogue, achats, livraison, allocation 70/20/10                    |
| Influencers            | Codes, attribution, conversions et commissions                       |
| Moderation & Safety    | Signalements, dossiers, sanctions, recours                           |
| Notifications          | Préférences, templates, dispatch et historique                       |
| Admin & Audit          | Back-office, permissions, journaux et configuration                  |

## 4.2 Événements métier

Émettre des événements internes explicites (PaymentConfirmed, SubscriptionActivated, MatchAccepted, CoupleFormed, ChallengeSubmitted, ScoreAwarded, VoteCast, GiftDelivered, ReportCreated, CoupleDissolved). Les consommateurs de queues doivent être idempotents. Toute opération critique doit avoir un identifiant d'événement et une trace corrélable.

## 4.3 Transactions

Utiliser les transactions PostgreSQL pour les opérations multi-tables sensibles : formation d'un couple, activation simultanée des deux abonnements, attribution de points, traitement d'un paiement, livraison d'un cadeau et qualification. Verrouiller les lignes ou utiliser des contraintes uniques pour éviter les courses concurrentes.

# 5. STRUCTURE DU DÉPÔT ET CONVENTIONS

Monorepo recommandé avec pnpm workspaces et Turborepo (ou Nx si l'équipe le maîtrise).

blind-date-live/  
apps/  
web/ \# PWA React  
api/ \# NestJS  
worker/ \# workers BullMQ (ou bootstrap worker de l'API)  
packages/  
contracts/ \# schémas Zod/DTO partagés sans couplage métier  
ui/ \# design system partagé  
config/ \# eslint, tsconfig, tailwind  
infra/  
docker/  
nginx/  
scripts/  
docs/  
architecture/  
api/  
runbooks/  
decisions/  
prisma/  
schema.prisma  
migrations/  
seed/  
.github/workflows/  
.env.example  
docker-compose.yml  
pnpm-workspace.yaml  
README.md

## 5.1 Conventions

- Noms de fichiers et fonctions cohérents; TypeScript strict; pas de any sans justification.

- Les composants React sont organisés par domaine, pas uniquement par type de fichier.

- Les appels API passent par un client central qui gère base URL, tokens, erreurs et correlation ID.

- Les contrôleurs NestJS restent minces; règles métier dans services/use cases.

- Chaque endpoint documenté via OpenAPI/Swagger.

- Pas de secrets dans Git, dans le frontend ou dans les logs.

- Toute migration de schéma doit être réversible ou accompagnée d'un plan de restauration.

# 6. ROUTES FRONTEND ET NAVIGATION

| **Route**          | **Accès**            | **Contenu / comportement**                                  |
|--------------------|----------------------|-------------------------------------------------------------|
| /                  | Public               | Landing page fidèle au hero de la maquette                  |
| /decouvrir         | Public               | Présentation du concept, fonctionnement, règles et sécurité |
| /evenements        | Public               | Calendrier public, événements et lives annoncés             |
| /classement        | Public/selon détail  | Classement public filtrable; données publiques uniquement   |
| /reglement         | Public               | Règles de compétition, scoring, votes et cadeaux            |
| /auth/inscription  | Public               | Téléphone, OTP, date de naissance, conditions               |
| /auth/connexion    | Public               | Connexion sécurisée                                         |
| /onboarding/profil | Authentifié          | Profil, photos, ville, préférences, questionnaire           |
| /app               | Membre               | Dashboard personnalisé selon statut                         |
| /app/matching      | Célibataire éligible | Questionnaire, recherche, propositions, accept/refuse       |
| /app/profil/:id    | Membre autorisé      | Profil public limité; pas de données sensibles              |
| /app/messages      | Couple actif         | Liste des conversations autorisées et chat                  |
| /app/couple        | Couple               | Profil couple, durée, streak, XP, actions                   |
| /app/defis         | Couple éligible      | Défis disponibles, détail, participation, historique        |
| /app/evenements    | Membre               | Événements, lives, inscriptions/éligibilité                 |
| /app/classement    | Membre               | Classements général, hebdo, divisions, VIP                  |
| /app/abonnement    | Authentifié          | Offres, état, paiement, renouvellement                      |
| /app/cadeaux       | Membre               | Catalogue et historique cadeaux                             |
| /app/notifications | Authentifié          | Centre de notifications                                     |
| /app/parametres    | Authentifié          | Compte, confidentialité, sécurité, préférences              |
| /app/aide          | Authentifié          | Tickets support, FAQ, signalement                           |
| /admin/\*          | Rôle interne         | Back-office selon permissions                               |

## 6.1 Règles de navigation

- Rediriger un visiteur non connecté vers connexion lorsqu'il ouvre une route privée, en conservant la destination demandée.

- Un utilisateur célibataire sans paiement valide voit les écrans de découverte et d'abonnement, pas les fonctions couple.

- Un utilisateur ayant payé mais sans partenaire voit l'état « recherche en cours », le délai restant et les choix prévus à 30 jours.

- Un couple dont un seul abonnement est actif conserve l'accès autorisé à ses données mais perd l'éligibilité compétitive jusqu'à régularisation des deux.

- Un compte suspendu ou restreint voit une page expliquant le statut et le canal de recours, sans accès aux actions bloquées.

- Les rôles internes utilisent un espace d'administration distinct, protégé par MFA recommandé et audit.

# 7. ÉCRANS ET COMPORTEMENTS UX À DÉVELOPPER

## 7.1 Landing page

- Navbar : logo BDL, Accueil, Découvrir, Compétitions, Événements, Classement, recherche, notifications si connecté, avatar.

- Hero : slogan « Trouvez l'amour, vivez l'aventure ! », sous-texte, CTA Commencer et Découvrir, photo de couple adulte, éléments graphiques cœurs.

- Bandeau de preuve sociale : statistiques uniquement si calculées depuis des données réelles et autorisées. En développement, afficher des valeurs explicitement fictives uniquement en environnement démo; jamais en production.

- Sections : fonctionnement en étapes, matching, défis, lives, classement, sécurité, FAQ, CTA final, footer légal.

- Le CTA Commencer conduit au parcours d'inscription; Découvrir fait défiler ou ouvre la page concept.

## 7.2 Dashboard membre

- Accueil personnalisé avec salutation, état du compte et abonnement.

- Bannière live si un événement est planifié/en direct; bouton Voir le live ouvre le lien officiel configuré.

- Raccourcis Matching, Défis, Classement, Mon Couple selon droits.

- Événements à venir avec date, statut et CTA cohérent.

- Résumé XP, PCH/PCS et division seulement si ces valeurs sont disponibles; afficher un état vide explicatif sinon.

- Panneau d'alertes de compte, paiement, renouvellement et sécurité.

## 7.3 Matching

- Le questionnaire est progressif, sauvegardé et reprenable; afficher progression et catégories.

- Ne jamais montrer les réponses privées d'un autre membre.

- La proposition présente les informations autorisées, le score de compatibilité expliqué comme estimation, et les actions Accepter / Passer.

- Aucune conversation n'est ouverte avant acceptation réciproque.

- Une acceptation unilatérale passe en attente; seule la deuxième acceptation déclenche la formation du couple après vérifications métier.

- Un refus clôt la proposition sans divulguer le motif privé à l'autre personne.

- État de recherche : illustration/animation de cœurs ou mascotte autorisée, progression réelle, pas de faux pourcentage dynamique.

## 7.4 Carte profil

- Photo principale et galerie contrôlée, prénom/pseudonyme, âge calculé à partir de date de naissance, ville, distance approximative si géolocalisation consentie.

- Badges de vérification et disponibilité uniquement si fondés.

- Centres d'intérêt sous forme de tags; bio; informations que l'utilisateur a choisi de rendre publiques.

- Actions : accepter/passer si proposition active; signaler; bloquer; ouvrir détails.

- Ne pas afficher téléphone, date de naissance complète, réponses sensibles, adresse exacte ou identifiants privés.

## 7.5 Espace couple

- Hero avec visuel commun autorisé ou composition de deux avatars, nom du couple, date de formation et durée.

- Cartes Streak et XP du couple/individuels selon la définition métier réellement adoptée; ne pas confondre XP individuel et PCH/PCS compétitifs.

- Raccourcis Messagerie, Défis, Cadeaux; état abonnement des deux partenaires.

- Afficher l'historique de défis, progression, récompenses et informations de dissolution.

- Menu de gestion : paramètres de confidentialité, signalement, blocage, demande de séparation et confirmation explicite.

## 7.6 Messagerie

- Conversation accessible seulement aux deux membres du couple actif ou archivé selon les règles de consultation.

- Texte, photo et note vocale; indicateurs d'envoi/lecture si activés; upload avec limites, scan et URLs signées.

- Socket temps réel avec accusé de réception; si offline, file d'envoi locale prudente et reprise après reconnexion.

- Signalement et blocage visibles dans la conversation.

- À la dissolution : conversation archivée, nouveaux messages interdits; historique accessible selon droits et politique de conservation.

- Ne pas promettre un chiffrement de bout en bout si l'architecture ne l'implémente pas réellement. Chiffrement transport TLS et au repos obligatoires.

## 7.7 Défis et jeux

- Liste des défis avec catégorie, niveau, dates d'ouverture/fermeture, statut, barème visible, durée, mode individuel/duo/surprise/principal.

- Détail du défi : consignes, critères, exemples éventuels, consentements média et bouton Participer.

- Soumission individuelle ou commune selon type; confirmation avant envoi; reçu de soumission.

- Évaluation automatique ou humaine selon grille verrouillée avant ouverture; trace de l'évaluateur et motif de correction.

- Après clôture, afficher résultat, XP/PCH obtenus, détail des critères et procédure de contestation si prévue.

- Défi principal visuellement identifié et coefficient ×2 affiché avant participation.

## 7.8 Classements

- Onglets Hebdomadaire, Saison/Général, Divisions, VIP.

- Filtres période/saison/division; pagination ou chargement progressif.

- Rang, nom du couple, score applicable, division et statut d'éligibilité public.

- PCH remis à zéro selon calendrier officiel hebdomadaire; PCS cumulé sur saison; XP permanent.

- VIP ne donne aucun bonus dans le classement général et le classement VIP reste séparé.

- Afficher la date de dernière mise à jour et les règles de départage.

## 7.9 Événements et lives

- Liste d'événements, date/heure Africa/Douala, type, statut, description et conditions.

- Six couples éligibles sélectionnés automatiquement pour le live hebdomadaire; liste figée et auditée.

- La diffusion vidéo est intégrée par lien ou SDK d'un fournisseur, pas par un faux lecteur.

- Le CTA Voir le live est activé uniquement si URL et statut sont valides.

- Après l'événement : résultats, gagnant, bonus attribués, replay si droits disponibles.

## 7.10 Abonnements et paiement

- Présenter les trois offres et les droits exacts; prix V3 : Célibataire 2 500 FCFA, Couple 5 000 FCFA, VIP 10 000 FCFA pour 30 jours.

- Parcours de paiement avec choix fournisseur, résumé commande, état en attente, succès, échec, expiration et aide.

- Ne jamais activer un droit depuis une réponse frontend ou capture d'écran. Attendre webhook authentifié et contrôles backend.

- Pour le crédit célibataire, le délai de 30 jours démarre au paiement initial pour la période de recherche; le compte à rebours de l'abonnement de 30 jours ne démarre qu'à formation effective du couple selon la règle V3.

- Si aucun partenaire après 30 jours, proposer explicitement prolongation volontaire ou remboursement du crédit non consommé.

- Pas de prélèvement automatique sans consentement explicite. Rappels J-5, J-2, J-1 configurables.

## 7.11 Cadeaux

- Catalogue : Cœur 100 FCFA, Rose 250 FCFA, Diamant 1 000 FCFA.

- Achat, confirmation serveur, livraison au destinataire/événement et historique.

- Les cadeaux ne sont jamais des votes, des points, un pari ou un avantage de qualification.

- Afficher l'allocation financière à titre de transparence, pas comme solde retirable.

## 7.12 États UI obligatoires

| **État**   | **Comportement**                                                                              |
|------------|-----------------------------------------------------------------------------------------------|
| Loading    | Skeleton cohérent avec la forme finale; bouton désactivé et spinner si action en cours        |
| Empty      | Illustration légère, explication de la raison, CTA utile si possible                          |
| Success    | Confirmation claire, action suivante et référence si transaction                              |
| Error      | Message compréhensible, code de support/correlation ID si utile, possibilité de réessayer     |
| Offline    | Bandeau réseau perdu; lecture cache si sûr; opérations critiques bloquées jusqu'à reconnexion |
| Disabled   | Raison affichée ou accessible; pas de bouton silencieusement inactif                          |
| Restricted | Statut et explication; actions interdites masquées ou désactivées avec recours                |
| Expired    | État d'abonnement/défi/vote explicite avec date et options autorisées                         |

# 8. AUTHENTIFICATION, COMPTES ET SÉCURITÉ D'ACCÈS

## 8.1 Inscription

- Saisie du numéro avec indicatif international; normalisation E.164.

- OTP envoyé par fournisseur configuré, durée de vie courte, limite de tentatives, délai anti-spam.

- Validation OTP côté serveur; aucun code OTP en clair dans les logs.

- Collecte prénom/pseudonyme, date de naissance, ville, informations de profil, préférences, consentements et acceptation des conditions.

- Blocage des moins de 18 ans; contrôle renforcé selon risque et avant événement physique.

- Création du compte en état PENDING_VERIFICATION puis ACTIVE après contrôles nécessaires.

## 8.2 Sessions

Utiliser des access tokens courts et refresh tokens rotatifs, stockés de façon sûre (cookie HttpOnly/Secure/SameSite si architecture cookie; jamais dans localStorage si évitable). Révoquer les sessions à la déconnexion, au changement de numéro, à une suspension ou à une compromission.

## 8.3 Rôles et permissions

| **Rôle**          | **Droits essentiels**                                                          |
|-------------------|--------------------------------------------------------------------------------|
| Visitor           | Informations publiques uniquement                                              |
| Member Single     | Profil, questionnaire, abonnement, propositions                                |
| Member Couple     | Messagerie, défis, classement, événements selon éligibilité                    |
| VIP Couple        | Fonctions VIP non compétitives; aucune priorité générale                       |
| Moderator         | Signalements et sanctions autorisées; pas de finance                           |
| Competition Admin | Défis, barèmes, résultats, classements; actions auditées                       |
| Finance           | Transactions, commissions, remboursements autorisés; pas de scoring/modération |
| Support           | Assistance et données strictement nécessaires                                  |
| Direction         | Paramètres sensibles, budgets et vue globale; actions sensibles journalisées   |

Implémenter RBAC avec permissions fines et vérification de propriété de ressource. Le frontend masque les actions interdites mais le backend demeure l'autorité.

# 9. RÈGLES MÉTIER : MATCHING ET FORMATION DU COUPLE

## 9.1 Questionnaire

Questionnaire couvrant personnalité, valeurs, intérêts, habitudes, communication, attentes relationnelles, projets et préférences. Les questions suivantes peuvent dépendre des réponses précédentes. Versionner questions, options, pondérations et modèle.

## 9.2 Score

Le moteur retourne un score de 0 à 100 %. Le seuil cible de proposition est 90 % lorsque des profils appropriés sont disponibles. Ce score est une estimation d'affinité, pas une garantie. Le moteur respecte les préférences et critères d'exclusion explicites.

## 9.3 Formation

- Créer une MatchProposal avec deux utilisateurs, score, version de modèle, statut et expiration.

- Accepter/refuser sans pénalité; ne pas exposer le motif privé.

- Créer le Couple seulement après deux acceptations, contrôles de disponibilité, vérification et transaction atomique.

- Empêcher un utilisateur d'être simultanément engagé dans plusieurs couples actifs.

- Aucune messagerie célibataire-célibataire avant formation.

- Enregistrer le consentement, les horodatages et la version des conditions applicables.

## 9.4 Absence de partenaire

Après 30 jours depuis paiement initial, proposer prolongation volontaire ou remboursement du crédit non consommé. Ne pas prolonger automatiquement. Les frais éventuellement déduits doivent avoir une base légale et contractuelle claire, annoncée avant paiement; à défaut, remboursement intégral selon V3.

# 10. ABONNEMENTS ET CYCLE DE VIE

| **Offre**   | **Prix**    | **Bénéficiaires** | **Règles**                                                                                                                       |
|-------------|-------------|-------------------|----------------------------------------------------------------------------------------------------------------------------------|
| Célibataire | 2 500 FCFA  | Crédit individuel | 30 jours de recherche à partir du paiement; abonnement 30 jours activé après couple formé et deux paiements/acceptations valides |
| Couple      | 5 000 FCFA  | Deux personnes    | 30 jours pour couple constitué                                                                                                   |
| VIP         | 10 000 FCFA | Deux personnes    | Classique + espace/jeux/événements VIP; badge et classement VIP, aucun bonus général                                             |

- Un seul abonnement Couple actif par couple.

- Rappels J-5, J-2, J-1; possibilité de désactiver les rappels commerciaux.

- Pas d'auto-renouvellement sans consentement explicite.

- Si un partenaire n'a pas renouvelé, le couple perd l'éligibilité compétition jusqu'à régularisation des deux.

- Historique et XP individuels conservés selon politique de conservation.

- Dates métier en Africa/Douala; stockage UTC en base.

# 11. PAIEMENTS ET REGISTRE FINANCIER

## 11.1 Architecture d'adaptateurs

Définir une interface PaymentProvider avec createPayment, verifyWebhook, fetchStatus, refund et capabilities. CamPayProvider et MavianceProvider implémentent cette interface. Un choix fournisseur ne doit pas contaminer les services métier.

## 11.2 Flux de paiement

- Créer côté serveur une commande unique avec montant, devise XAF, offre, bénéficiaire et référence interne.

- Initier paiement auprès du fournisseur et enregistrer CREATED/PENDING.

- Recevoir callback/webhook; vérifier signature ou mécanisme officiel, référence, montant, devise, bénéficiaire et statut.

- Appliquer idempotence via identifiant événement fournisseur et contrainte unique.

- Écrire Payment et FinanceEntry; publier PaymentConfirmed une seule fois.

- Activer crédit/abonnement uniquement après confirmation fiable et contrôles d'éligibilité.

- Rapprocher périodiquement les transactions locales avec l'état fournisseur.

## 11.3 Statuts

| **Statut**                  | **Effet**                                                  |
|-----------------------------|------------------------------------------------------------|
| CREATED                     | Commande créée, aucune confirmation                        |
| PENDING                     | En attente du fournisseur; aucun droit actif               |
| SUCCESS                     | Paiement confirmé; activation après contrôles              |
| FAILED/CANCELLED/EXPIRED    | Aucun droit activé                                         |
| REFUNDED/PARTIALLY_REFUNDED | Remboursement enregistré et droits ajustés selon politique |
| DISPUTED                    | Examen manuel; gel des opérations concernées si nécessaire |

## 11.4 Remboursements

- Crédit célibataire non utilisé après 30 jours sans partenaire : remboursement selon les conditions V3 et le droit applicable.

- Paiement double confirmé : rembourser la transaction excédentaire.

- Paiement réussi mais service non activé : correction prioritaire; remboursement intégral si correction impossible dans un délai raisonnable.

- Période déjà utilisée : pas de prorata automatique sauf obligation légale, panne majeure ou décision documentée.

- Cadeau livré/consommé : pas de remboursement automatique sauf paiement non autorisé, double débit, erreur technique ou obligation légale.

- Accusé réception cible sous 48 h ouvrées; décision cible sous 7 jours ouvrés si dossier complet.

## 11.5 Registre

Conserver identifiant interne, référence prestataire, utilisateur/couple, montant brut, devise, frais, commission, taxes, net, statut, dates, motif et administrateur de toute action manuelle. Journal append-only ou mécanisme équivalent auditable.

# 12. MESSAGERIE, TEMPS RÉEL ET MÉDIAS

- NestJS WebSocket Gateway avec Socket.IO; authentification du socket et contrôle d'appartenance à chaque conversation.

- Événements : message:new, message:delivered, message:read, typing:start/stop, presence:update, notification:new.

- La persistance PostgreSQL est la source de vérité; Socket.IO ne sert qu'au transport.

- Redis adapter pour multi-instance; limiter fréquence et taille des événements.

- Uploads via URL signée; vérifier MIME réel, taille, extension, malware et permissions; supprimer les métadonnées EXIF sensibles des images publiques.

- Compresser images et audio; quotas par utilisateur et politiques de conservation.

- Si réseau instable, conserver localement un brouillon et permettre la reprise sans double envoi grâce à clientMessageId unique.

- À dissolution, bloquer les nouveaux messages; archiver selon droits et conservation.

# 13. DÉFIS, TOURNOIS ET MOTEUR DE SCORING

## 13.1 Cadence

| **Fréquence**       | **Activité**                     |
|---------------------|----------------------------------|
| Quotidienne         | Mini-jeux facultatifs            |
| Tous les deux jours | Défi officiel                    |
| Hebdomadaire        | Tournoi principal et live TikTok |
| Mensuelle           | Événement VIP                    |
| Saison              | 10 semaines puis finale          |

## 13.2 Types

- Individuel : chaque partenaire répond séparément; score couple = moyenne arithmétique des deux performances sur 100.

- Duo : activité commune avec grille publiée avant lancement.

- Surprise IA : contenu suggéré par IA, barème validé/verrouillé par le moteur avant publication.

- Principal : épreuve déterminante, coefficient PCH ×2 annoncé avant le début.

## 13.3 XP

| **Événement**                              | **XP**                         |
|--------------------------------------------|--------------------------------|
| Participation valide à un défi officiel    | +10 par partenaire participant |
| Réussite de l'objectif                     | +20 par partenaire             |
| Victoire du défi                           | +30 par partenaire             |
| Participation à un défi principal          | +50 par partenaire             |
| Victoire au tournoi hebdomadaire           | +150 par partenaire            |
| Participation effective à un live officiel | +100 par partenaire            |
| Inscription via code influenceur valide    | +150 une seule fois par compte |

XP attribués une seule fois par événement et bénéficiaire. Les XP promotionnels ne sont jamais convertis en PCH/PCS. Les actions automatisées ou frauduleuses sont exclues.

## 13.4 PCH défi normal

| **Élément**          | **Points** |
|----------------------|------------|
| Participation valide | +5         |
| Objectif réussi      | +10        |
| Victoire             | +15        |
| Maximum              | +30        |

Les éléments sont cumulables. Participation seule = 5; participation + objectif = 15; participation + objectif + victoire = 30. Défi principal = score normal ×2.

## 13.5 PCS et bonus

PCS = somme des PCH validés pendant la saison, défis principaux pondérés compris. Le bonus de victoire hebdomadaire est +100 PCH et +150 XP par partenaire; il est ajouté une seule fois au total hebdomadaire et au registre saisonnier.

## 13.6 Défaite, abandon, absence

- Défaite normale : points de participation/réussite déjà acquis conservés.

- Défi commencé non terminé : aucun point de victoire; participation seulement si seuil atteint.

- Absence injustifiée : aucun point.

- Incident technique reconnu : reprise ou neutralisation pour les couples affectés.

- Fraude confirmée : résultat annulé, points de l'événement retirés et sanction proportionnée.

## 13.7 Classements et divisions

- Classement hebdomadaire par PCH décroissants, remis à zéro selon calendrier serveur Africa/Douala; sélection de six couples.

- Classement général par PCS décroissants sur dix semaines.

- Classement VIP séparé; aucun bonus ou priorité dans le général.

- Divisions Bronze, Argent, Or; nouveaux couples en Bronze; cycle de deux semaines.

- Promotion : top 20 % des couples éligibles; relégation : derniers 10 %; au moins trois défis officiels terminés pendant le cycle.

- Arrondis : promotion minimum une si au moins cinq couples éligibles; relégation minimum une uniquement si au moins dix couples éligibles.

- Couples inactifs non promus/relégués sur la seule base de leur absence.

## 13.8 Départage

Ordre impératif : (1) victoires aux défis principaux; (2) nombre total de victoires; (3) objectifs réussis; (4) meilleure performance au tournoi principal; (5) défis officiels terminés; (6) défi standardisé de départage. VIP, ancienneté, montant dépensé et cadeaux reçus ne sont jamais des critères.

## 13.9 Éligibilité live

Deux comptes actifs, deux abonnements valides, couple non dissous, vérifications requises, aucune sanction bloquante et au moins trois défis officiels terminés pendant la semaine. Sélectionner les six premiers couples éligibles; remplacer automatiquement un inéligible par le suivant.

## 13.10 Qualification finale

- Chaque victoire hebdomadaire donne une qualification automatique.

- Plusieurs victoires conservent les récompenses mais ne réservent qu'une place en finale.

- Places restantes attribuées aux meilleurs non qualifiés du classement général.

- Séparation avant finale : qualification annulée; place au meilleur non qualifié.

- Dix couples doivent satisfaire identité, abonnement, sécurité et consentement de production.

- Clôture : geler résultats sauf contestation recevable/correction documentée; archiver classements; XP permanents; PCS remis à zéro à la nouvelle saison.

# 14. LIVES, VOTES, FINALE ET RÉCOMPENSES

## 14.1 Live hebdomadaire

Six couples; introduction 5 min, présentation 60 min maximum (10 min par couple), défis/animations 20 min, votes/résultats 10 min; durée cible 95 minutes. Les présentateurs envisagés (Dylan et Michelle) ne sont activés qu'après contrats signés.

## 14.2 Récompense live

Couple classique : rendez-vous financé dans un plafond de 50 000 FCFA. Couple VIP : plafond 100 000 FCFA. Il s'agit d'un plafond de prise en charge, pas d'un versement automatique. L'équipe organise le rendez-vous dans un lieu vérifié après confirmation mutuelle.

## 14.3 Votes

- Spectateurs peuvent voter sur TikTok Live et dans la PWA sans abonnement; vote in-app nécessite identité de compte vérifiée.

- Un compte vérifié : un vote par scrutin et catégorie.

- Horodatage, identifiant scrutin, contrôles multi-comptes/automatisation/rafales.

- Votes suspects placés en contrôle; exclusion traçable.

- Geler résultats à clôture; conserver journal de comptage.

- Votes TikTok séparés; intégration uniquement si méthode de mesure vérifiable et annoncée.

## 14.4 Finale

Finale à Douala sur sept jours, dix couples, chambres séparées; aucune caméra dans chambres et espaces privés. Zones filmées signalées; consentement audiovisuel séparé. Planning indicatif : jour 1 installation/sécurité; jour 2 compatibilité; jour 3 communication/confiance; jour 4 défis adaptés; jour 5 confrontations; jour 6 demi-finale/top 3; jour 7 finale et remise des prix.

## 14.5 Score final

Score final = (score jury normalisé sur 100 × 0,60) + (score public normalisé sur 100 × 0,40). Les critères jury et normalisation des votes sont publiés avant finale. Les cadeaux ne comptent jamais.

## 14.6 Récompenses envisagées

- 1er : séjour d'une semaine à Dubaï et 1 000 000 FCFA.

- 2e : séjour d'une semaine à Zanzibar.

- 3e : séjour d'une semaine à Kribi.

- Sept autres finalistes : trophée, certificat, cadeaux partenaires ou avantages annoncés.

- Aide au mariage de 1 000 000 FCFA : ne pas annoncer avant validation financement, conditions et modalités juridiques.

- Voyages soumis aux contrats, visas, assurances, disponibilité et budget confirmé.

# 15. CADEAUX VIRTUELS ET VENTILATION

| **Cadeau** | **Prix public** |
|------------|-----------------|
| Cœur       | 100 FCFA        |
| Rose       | 250 FCFA        |
| Diamant    | 1 000 FCFA      |

Net distribuable = encaissements confirmés − remboursements − taxes applicables − frais réellement facturés par le prestataire.

| **Affectation**         | **Part** | **Usage**                                             |
|-------------------------|----------|-------------------------------------------------------|
| Plateforme              | 70 %     | Exploitation, support, hébergement, modération, marge |
| Production / événements | 20 %     | Lives, captation, animation, opérations               |
| Fonds d'expériences     | 10 %     | Expériences non compétitives annoncées                |

Les allocations sont des affectations internes, pas des soldes retirable par les membres. Le fonds 10 % ne peut jamais être converti en PCH, PCS, votes, priorité ou qualification. Toute remise d'argent à un participant exige un dispositif juridique, fiscal et contractuel distinct.

# 16. INFLUENCEURS ET ACQUISITION

- Code et lien uniques par influenceur; attribution reliée à l'inscription et aux paiements éligibles.

- Filleul : +150 XP une seule fois; aucun PCH/PCS.

- Commission sur nouveaux abonnements payés et non remboursés du mois civil : 1–99 = 15 %; 100–299 = 18 %; 300+ = 20 %.

- Taux appliqué aux transactions éligibles du mois, hors taxes tiers et transactions remboursées; renouvellements non commissionnés dans le modèle de base.

- Dashboard : clics, inscriptions, payants, crédits en attente, couples formés/actifs, conversions, commissions dues/payées.

- Prévoir contrat, validation des codes, anti-auto-parrainage, détection de fraude et historique de calcul.

# 17. ADMINISTRATION ET BACK-OFFICE

| **Espace**    | **Fonctions minimales**                                                               |
|---------------|---------------------------------------------------------------------------------------|
| Vue générale  | KPI utilisateurs, couples, abonnements, revenus, événements, alertes                  |
| Utilisateurs  | Recherche, fiche, vérification, statut, historique, demandes                          |
| Couples       | Création, activation, séparation, historique, éligibilité                             |
| Matching      | Questionnaires, pondérations, propositions, métriques                                 |
| Compétitions  | Défis, barèmes, tentatives, résultats, scores, classements, divisions, qualifications |
| Lives         | Sélection des six couples, planning, présentateurs, votes, résultats                  |
| Contenus      | Jeux, questions, médias, notifications, annonces                                      |
| Influenceurs  | Codes, conversions, paliers, commissions, paiements                                   |
| Modération    | Signalements, preuves, dossiers, sanctions, recours                                   |
| Finance       | Encaissements, frais, remboursements, commissions, dépenses, budgets, exports         |
| Configuration | Rôles, permissions, paramètres versionnés, intégrations, journaux                     |

## 17.1 Contrôles internes

- Séparation des rôles : une même personne ne crée, approuve et paie pas seule une dépense importante.

- Journal non modifiable des actions financières et compétitives sensibles.

- Rapprochement périodique prestataires/registre.

- Double validation au-delà de seuils configurés pour remboursements/récompenses.

- Exports horodatés et justificatifs conservés.

- Le support ne voit que les données nécessaires; modération sans accès financier injustifié.

# 18. MODÈLE DE DONNÉES ET ENTITÉS

Créer des UUID, createdAt/updatedAt, contraintes, index, clés étrangères et règles de suppression adaptées. Les données financières et de scoring sont historisées; éviter les mises à jour destructives.

| **Entité**            | **Champs/relations essentiels**                                              |
|-----------------------|------------------------------------------------------------------------------|
| User                  | id, phone, birthDate, displayName, city, status, verifiedAt, createdAt       |
| UserSession           | userId, refreshTokenHash, device, expiresAt, revokedAt                       |
| Profile               | userId, bio, gender/pronouns si nécessaire et légal, visibility, preferences |
| ProfilePhoto          | userId, objectKey, moderationStatus, visibility, order                       |
| QuestionnaireVersion  | version, questions, scoringConfig, publishedAt                               |
| QuestionnaireAnswer   | userId, versionId, answer, visibility, updatedAt                             |
| MatchProposal         | userA, userB, score, modelVersion, status, expiresAt, acceptedAt             |
| Couple                | id, userA, userB, status, formedAt, dissolvedAt                              |
| Subscription          | beneficiary, offer, periodStart, periodEnd, status, orderId                  |
| PaymentOrder          | id, user/couple, amount, currency, provider, status, idempotencyKey          |
| PaymentEvent          | providerEventId, orderId, signatureValid, payloadRedacted, processedAt       |
| Refund                | paymentId, amount, reason, status, approvedBy                                |
| Conversation          | coupleId, status, archivedAt                                                 |
| Message               | conversationId, senderId, clientMessageId, type, body/objectKey, sentAt      |
| Challenge             | type, seasonId, rubricVersion, coefficient, opensAt, closesAt, status        |
| ChallengeAttempt      | challengeId, coupleId/userId, answers, score, validation, evidence           |
| ScoreLedger           | beneficiary, scoreType, delta, sourceEventId, reason, createdAt              |
| LeaderboardSnapshot   | period, division, rank, beneficiary, score, calculatedAt                     |
| Qualification         | coupleId, sourceEventId, status, reason, createdAt                           |
| Vote                  | pollId, voterId, candidateId, category, timestamp, fraudStatus               |
| GiftTransaction       | sender, recipient/event, giftType, paymentId, allocations                    |
| Influencer            | userId, code, commissionTier                                                 |
| InfluencerAttribution | code, referredUser, attributedAt, eligiblePaymentId                          |
| ModerationCase        | reporter, target, category, evidence, status, decision                       |
| FinanceEntry          | type, amount, fees, commission, tax, reference, approver                     |
| Notification          | userId, type, payload, readAt, channelStatus                                 |
| AuditLog              | actor, action, entity, entityId, before/after redacted, timestamp            |

## 18.1 Contraintes de données critiques

- Un seul couple actif par utilisateur; contrainte/transaction serveur.

- Un seul vote par utilisateur et scrutin/catégorie; contrainte unique.

- Un seul événement de score traité par bénéficiaire/type; clé idempotente.

- Référence webhook fournisseur unique.

- Montants en entier XAF (pas float); devise explicite.

- Dates UTC en stockage; affichage Africa/Douala.

- Ne pas stocker de documents d'identité dans le bucket public; métadonnées sensibles isolées.

# 19. API REST ET CONTRATS

Préfixe /api/v1. JSON; pagination cursor ou page; validation DTO; erreurs normalisées {code, message, details?, correlationId}. Générer OpenAPI et documenter les permissions.

| **Domaine**   | **Endpoints indicatifs**                                                                                                  |
|---------------|---------------------------------------------------------------------------------------------------------------------------|
| Auth          | POST /auth/otp/request; POST /auth/otp/verify; POST /auth/refresh; POST /auth/logout                                      |
| Profile       | GET/PATCH /me/profile; POST /me/photos/presign; DELETE /me/photos/:id                                                     |
| Matching      | GET /matching/questionnaire; PUT /matching/answers; GET /matching/proposals; POST /matching/proposals/:id/accept\|decline |
| Couple        | GET /couples/me; POST /couples/:id/dissolve; GET /couples/:id/history                                                     |
| Subscription  | GET /subscriptions/offers; GET /subscriptions/me; POST /subscriptions/checkout                                            |
| Payments      | POST /payments/orders; GET /payments/orders/:id; POST /webhooks/campay; POST /webhooks/maviance                           |
| Messaging     | GET /conversations; GET /conversations/:id/messages; POST /conversations/:id/messages; POST /messages/:id/report          |
| Challenges    | GET /challenges; GET /challenges/:id; POST /challenges/:id/attempts; POST /attempts/:id/submit                            |
| Leaderboard   | GET /leaderboards/weekly; GET /leaderboards/season; GET /leaderboards/divisions; GET /leaderboards/vip                    |
| Events        | GET /events; GET /events/:id; GET /lives/current                                                                          |
| Votes         | GET /polls/:id; POST /polls/:id/votes                                                                                     |
| Gifts         | GET /gifts/catalog; POST /gifts/orders; GET /gifts/history                                                                |
| Influencers   | GET /influencers/dashboard; GET /influencers/commissions                                                                  |
| Moderation    | POST /reports; POST /blocks; GET /me/blocks                                                                               |
| Notifications | GET /notifications; PATCH /notifications/:id/read                                                                         |
| Admin         | /admin/users; /admin/challenges; /admin/finance; /admin/moderation; /admin/config                                         |

Les routes indicatives doivent être finalisées dans OpenAPI. Les webhooks ne doivent pas être exposés via des endpoints génériques non authentifiés. Pour les actions mutantes sensibles, exiger idempotency-key et audit.

# 20. IA : USAGES CONTRÔLÉS

- IA utilisée pour aider à générer des questions adaptatives, suggestions de défis et aide conversationnelle non décisionnelle si validée.

- L'IA ne modifie jamais les règles officielles, barèmes, scores, sanctions, paiements, votes ou qualifications.

- Toute suggestion IA est soumise à validation humaine/administrateur avant publication lorsqu'elle touche à la compétition.

- Versionner fournisseur, modèle, prompt, paramètres, date et sortie utile; minimiser les données envoyées.

- Ne pas transmettre les réponses sensibles à un fournisseur tiers sans garanties contractuelles et information adaptée.

- Prévoir un mode sans IA : questionnaire statique et catalogue de défis validés afin que la plateforme continue de fonctionner en cas de panne fournisseur.

# 21. NOTIFICATIONS ET TÂCHES EN ARRIÈRE-PLAN

| **Job**                | **Déclencheur**                     | **Comportement**                                              |
|------------------------|-------------------------------------|---------------------------------------------------------------|
| OTP dispatch           | Demande OTP                         | Envoi via provider, rate limit, expiration                    |
| Subscription reminders | Cron quotidien                      | J-5/J-2/J-1 selon préférences                                 |
| Search expiry          | Crédit célibataire atteint 30 jours | Notifier et proposer prolongation/remboursement               |
| Challenge open/close   | Dates défi                          | Changer statut, notifier, clôturer soumissions                |
| Scoring finalize       | Validation défi                     | Attribuer ledger idempotent, recalculer classements           |
| Weekly reset           | Calendrier hebdomadaire             | Créer période PCH suivante et snapshots; conserver historique |
| Division cycle         | Toutes les 2 semaines               | Calcul promotion/relégation et notifications                  |
| Live eligibility       | Fin de période                      | Sélectionner six couples éligibles et journaliser             |
| Payment reconciliation | Périodique                          | Comparer fournisseur et registre interne                      |
| Media processing       | Upload terminé                      | Scan, métadonnées, thumbnails, transcodage                    |
| Notification dispatch  | Événement métier                    | Push/email/SMS selon préférences                              |
| Data retention         | Cron planifié                       | Purger/anonymiser selon politique validée                     |

Tous les jobs doivent être rejouables, idempotents, observables, avec retries bornés, dead-letter queue et alertes en cas d'échec. Utiliser le fuseau Africa/Douala pour les calendriers métier.

# 22. PWA, PERFORMANCE ET ACCESSIBILITÉ

- Mobile-first, responsive à partir de 320 px.

- Manifest, icônes, thème, écran d'installation non intrusif, service worker avec stratégie de cache documentée.

- Mettre en cache les ressources statiques et certaines données publiques; ne jamais mettre en cache les réponses privées sensibles ou les données financières de manière non contrôlée.

- LCP p75 ≤ 2,5 s sur pages essentielles en connexion 4G représentative, hors contenus lourds.

- Images AVIF/WebP responsives, lazy loading, code splitting, routes lazy, compression Brotli/Gzip.

- Aucune lecture audio automatique.

- Reprise contrôlée après perte réseau; les paiements et scores restent confirmés serveur.

- Tests Android entrée de gamme et Safari iOS; fallback si push/caméra/arrière-plan indisponible.

- Disponibilité cible 99,5 % mensuelle pour services cœur, hors maintenance annoncée et dépendances tierces.

- Contrastes WCAG AA autant que possible, labels, focus clavier, zones tactiles ≥ 44 px, textes d'erreur associés aux champs.

# 23. SÉCURITÉ, CONFIDENTIALITÉ ET MODÉRATION

- HTTPS partout; HSTS; secrets en gestionnaire sécurisé; chiffrement au repos des bases/sauvegardes et stockage privé.

- Validation serveur; ORM paramétré; protection XSS, CSRF selon mode auth, injection, SSRF, upload malveillant et brute force.

- Rate limiting par IP, compte, numéro et endpoint; protection OTP, login, vote et cadeaux.

- RBAC + vérification d'accès à chaque ressource; tests d'accès horizontal/IDOR.

- Journaux structurés sans OTP, tokens, contenu privé ou données sensibles en clair.

- Sauvegardes chiffrées; restauration testée; plan de reprise.

- Signalement : insultes, menaces, harcèlement, faux profil, arnaque, usurpation, contenu inapproprié, comportement dangereux.

- Sanctions : niveau 1 avertissement; niveau 2 restriction/suspension temporaire; niveau 3 suspension prolongée après examen; niveau 4 exclusion définitive pour faits graves/répétition.

- Décision motivée, enregistrée, recours raisonnable; suspension conservatoire possible si gravité.

- Rendez-vous physiques : lieu public vérifié, confirmation mutuelle, contact d'assistance, code de conduite, procédure d'urgence et possibilité d'annuler sans pression.

- Minimisation des données, durées de conservation, rectification, suppression, export, réponse aux incidents; documents d'identité isolés.

Avant ouverture au public, faire valider par des professionnels compétents au Cameroun les règles applicables aux données personnelles, abonnements, concours/récompenses, paiements, fiscalité, droit à l'image, contrats influenceurs, voyages et événements. Ce cahier ne remplace pas un avis juridique.

# 24. TESTS ET CRITÈRES DE RECETTE

## 24.1 Couverture obligatoire

- Tests unitaires des règles de matching, abonnement, scoring, division, commission, vote et allocation cadeau.

- Tests intégration PostgreSQL/Redis et webhooks simulés avec signatures valides/invalides.

- Tests E2E Playwright des parcours inscription, paiement sandbox, matching, couple, chat, défi, classement, vote et admin.

- Tests responsive visuels desktop/tablette/mobile par captures comparatives.

- Tests accessibilité et performance.

- Tests charge auth, classements, chat, votes et webhooks.

- Tests sécurité accès horizontal, manipulation scores, faux callback, replay transaction, abus OTP, automatisation votes, accès conversation et fichiers identité.

## 24.2 Scénarios critiques de V3

| **ID** | **Scénario**                         | **Résultat attendu**                                           |
|--------|--------------------------------------|----------------------------------------------------------------|
| REC-01 | Webhook paiement reçu deux fois      | Une transaction et une activation seulement                    |
| REC-02 | Un seul des deux célibataires a payé | Aucun abonnement couple activé                                 |
| REC-03 | Les deux ont payé et accepté         | Deux abonnements 30 jours activés simultanément                |
| REC-04 | Un partenaire expire                 | Couple inéligible compétition jusqu'au renouvellement des deux |
| REC-05 | Défi principal remporté              | Points du barème normal ×2                                     |
| REC-06 | Couple VIP gagne défi général        | Même barème; aucun bonus VIP                                   |
| REC-07 | Couple envoie un cadeau              | Transaction enregistrée; aucun vote/point                      |
| REC-08 | Couple gagne plusieurs semaines      | Victoires conservées; une seule place finale                   |
| REC-09 | Couple qualifié se sépare            | Qualification annulée; place au meilleur non qualifié          |
| REC-10 | Égalité classement                   | Départage dans l'ordre publié                                  |
| REC-11 | Couple inéligible dans top 6         | Suivant éligible sélectionné                                   |
| REC-12 | Vote répété même compte même scrutin | Vote supplémentaire refusé                                     |

## 24.3 Définition of Done

- Chaque écran est implémenté et responsive; aucun lien mort.

- Chaque bouton déclenche une action réelle ou est clairement désactivé avec raison.

- Tous les formulaires ont validation, erreurs, états de chargement et confirmation.

- Les opérations critiques ont tests, logs, idempotence et contrôle serveur.

- Les pages ont états loading/empty/error/offline/success.

- La documentation de lancement permet à un autre développeur de démarrer le projet.

- Aucune clé secrète ni donnée réelle de test dans le dépôt.

- Rapport de tests et liste des limites/intégrations non activées remis.

# 25. ENVIRONNEMENTS, DÉPLOIEMENT ET EXPLOITATION

| **Environnement** | **Usage**                            | **Données**                                         |
|-------------------|--------------------------------------|-----------------------------------------------------|
| Local             | Développement Docker                 | Données synthétiques uniquement                     |
| CI                | Tests automatiques                   | Fixtures jetables                                   |
| Staging           | Recette complète et sandbox paiement | Comptes de test, aucune donnée réelle non autorisée |
| Production        | Service public                       | Données réelles, monitoring, accès restreints       |

## 25.1 Variables d'environnement

Fournir .env.example documenté, sans valeur secrète : DATABASE_URL, REDIS_URL, JWT_ACCESS_SECRET, JWT_REFRESH_SECRET, OTP_PROVIDER, OTP_API_KEY, CAMPAY_CLIENT_ID/SECRET, MAVIANCE\_\*, S3_ENDPOINT/BUCKET/ACCESS_KEY/SECRET_KEY, AI_PROVIDER/API_KEY, WEB_PUSH_KEYS, SMTP\_\*, FRONTEND_URL, API_URL, SENTRY_DSN et variables de monitoring.

## 25.2 CI/CD

- À chaque pull request : lint, typecheck, tests unitaires, tests intégration, build frontend/backend, scan dépendances et secrets.

- Déploiement staging après merge sur branche d'intégration; recette manuelle avant production.

- Migrations exécutées avec sauvegarde et stratégie de rollback; éviter migrations destructives non compatibles.

- Déploiement progressif/rollback documenté; health checks API, DB, Redis et workers.

- Alertes pour erreurs 5xx, jobs échoués, webhook en retard, paiement désynchronisé, taux OTP anormal et indisponibilité.

## 25.3 Sauvegarde et reprise

Sauvegardes PostgreSQL chiffrées quotidiennes au minimum, rétention définie, sauvegarde objet selon politique; restauration testée régulièrement. Définir RPO/RTO avec l'hébergeur et l'équipe. Documenter procédure de reprise et responsables.

# 26. FEUILLE DE ROUTE D'IMPLÉMENTATION

| **Phase**                   | **Livrables terminés avant passage**                                              |
|-----------------------------|-----------------------------------------------------------------------------------|
| 0 — Cadrage & design system | Tokens, composants, routes, modèles de données, ADR, parcours et règles confirmés |
| 1 — Socle & identité        | PWA, landing, auth OTP, vérification âge, profil, RBAC, back-office initial       |
| 2 — Paiements               | Offres, commandes, CamPay/Maviance sandbox, webhooks, registre, remboursement     |
| 3 — Matching                | Questionnaire, scoring, propositions, consentement, formation couple              |
| 4 — Espace couple           | Chat, médias, notifications, blocage, signalement, dissolution                    |
| 5 — Compétitions            | Défis, scoring, XP/PCH/PCS, divisions, classements, simulation saison             |
| 6 — Lives & cadeaux         | Sélection six couples, votes, anti-fraude, cadeaux, influenceurs, finance         |
| 7 — Finale                  | Jury, normalisation, finalistes, récompenses, budget et sécurité événement        |
| 8 — Préproduction           | Audit, charge, tests E2E, monitoring, support, conformité, recette                |
| 9 — Production              | Ouverture progressive, support et suivi des indicateurs                           |
| 10 — Applications natives   | Après financement; réutiliser API et règles métier                                |

## 26.1 Règle de livraison

Ne pas présenter la phase comme terminée sur la base de maquettes ou de composants seuls. Chaque phase doit être testée dans un environnement intégré avec critères de sortie vérifiables.

# 27. LIVRABLES OBLIGATOIRES

- Dépôt Git complet avec historique et README.

- PWA compilable et installable, code source frontend.

- API NestJS complète et code source backend.

- Workers, queues et tâches planifiées.

- Schéma Prisma, migrations et seed de démonstration.

- Contrats OpenAPI et collection d'exemples API.

- Design system et inventaire de composants.

- Bibliothèque d'assets avec sources/licences/crédits.

- Dockerfiles, docker-compose, CI/CD et fichiers d'environnement exemples.

- Tests unitaires, intégration, E2E et rapport de couverture.

- Documentation d'administration, support, paiements, modération, sauvegarde et incident.

- Liste des fournisseurs, coûts à confirmer, clés nécessaires et procédures d'activation.

- Liste des éléments non activés en production avec motif, dépendance et responsable.

- Plan de transfert de compétences et réversibilité.

# 28. PROMPT DE PILOTAGE À COPIER DANS L'IA DE DÉVELOPPEMENT

Tu es l'architecte logiciel senior, product designer et ingénieur full-stack responsable de livrer Blind Date Live en production. Lis intégralement le présent cahier des charges ainsi que le cahier fonctionnel V3 et la maquette visuelle jointe. Ces documents sont les sources de vérité.  
  
Tu dois construire une vraie PWA complète, non un prototype. Stack obligatoire : React + TypeScript + Vite, Tailwind CSS + shadcn/ui personnalisé, Framer Motion, TanStack Query, NestJS + TypeScript, PostgreSQL + Prisma, Redis + BullMQ, Socket.IO, stockage S3 compatible, Docker et CI/CD.  
  
Respecte la direction artistique de la maquette : violet profond/lavande/rose, grands visuels photographiques sous licence de couples adultes, cartes arrondies, profondeur légère, dashboard desktop/tablette, bottom navigation mobile. Ne remplace pas les photos par des illustrations IA. Crée un registre de licences et optimise les fichiers.  
  
Respecte toutes les règles métier V3 : âge 18–30 et blocage mineurs; OTP; consentement mutuel; offres 2 500/5 000/10 000 FCFA; paiement confirmé exclusivement côté serveur; matching cible 90 %; chat uniquement après couple formé; XP/PCH/PCS; défis principaux ×2; divisions; six couples au live; finale dix couples; jury/public 60/40; cadeaux séparés des votes et points; allocation cadeaux 70/20/10; influenceurs 15/18/20 %; sécurité et audit.  
  
Avant de coder, inspecte le dépôt, écris un plan d'exécution et un ADR d'architecture. Ensuite implémente par vertical slices complètes. Pour chaque module : base de données/migration, backend, permissions, frontend, états loading/empty/error/success/offline, tests et documentation. N'utilise jamais de données codées en dur pour simuler une opération réelle. Si un accès fournisseur manque, implémente l'adaptateur et le sandbox; documente la configuration et bloque proprement la mise en production de cette intégration.  
  
Ne laisse aucun bouton mort, aucune route vide, aucun TODO critique. Les actions financières, de scoring, vote et qualification sont atomiques, idempotentes et calculées côté serveur. Fournis Docker, .env.example, migrations, seed démo isolé, OpenAPI, tests unitaires/intégration/E2E, CI, monitoring, sauvegardes et procédures de déploiement.  
  
Ne prétends pas que l'application est prête à la production tant que les tests, audits, paiements réels, conformité juridique, sécurité, sauvegardes et critères de recette ne sont pas validés. Commence par un inventaire du dépôt et un plan de travail priorisé; ne supprime ni ne réécris des fichiers existants sans les analyser.

# 29. POINTS À ARBITRER AVANT LE GEL DE PRODUCTION

Les choix suivants ne sont pas suffisamment déterminés dans les sources. L'IA doit les isoler en configuration ou demander validation; elle ne doit pas inventer une politique définitive.

- Fournisseurs exacts OTP/SMS/email et leurs contrats/tarifs au Cameroun.

- Accès marchands, API, frais, délais et procédures réelles CamPay/Maviance.

- Règle détaillée de calcul du score de compatibilité : pondérations, seuils, critères éliminatoires, équité et gestion de faible volume.

- Politique précise de vérification d'âge/identité, prestataire, stockage, rétention et accès.

- Politique de conservation/suppression des messages, médias, comptes fermés et preuves de modération.

- Calendrier officiel de semaine, saison et heure de clôture; le fuseau de référence est Africa/Douala.

- Barèmes de conversion des scores individuels en réussite/victoire et grilles de notation duo.

- Définition de streak affichée sur la maquette (la V3 donne XP/PCH/PCS mais ne fixe pas la formule du streak).

- Fournisseur de diffusion live, disponibilité des replays et méthode vérifiable de comptabilisation TikTok.

- Modalités de jury, conflits d'intérêts, recours et normalisation des votes publics.

- Budget réel de la finale, réserve, sponsors, contrats, assurances, voyages et récompenses.

- Seuils de double approbation finance, SLA support et capacité d'hébergement.

# 30. VALIDATION FINALE

Le cahier technique V1.0 complète le cahier fonctionnel V3.0. Il ne modifie pas les décisions métier confirmées. Les éléments non précisés sont identifiés comme arbitrages et doivent être approuvés avant activation. La production est autorisée uniquement après validation de la recette, sécurité, conformité, fournisseurs, coûts et capacité opérationnelle.

Fin du document — BLIND DATE LIVE.
