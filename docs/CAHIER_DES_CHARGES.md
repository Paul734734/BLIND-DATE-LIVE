**BLIND DATE LIVE**

**CAHIER DES CHARGES  
FONCTIONNEL, TECHNIQUE ET FINANCIER**

| **Version**          | 1.0 — consolidée                                                                           |
| -------------------- | ------------------------------------------------------------------------------------------ |
| **Statut**           | Décisions de cadrage validées, sous réserve des vérifications juridiques et contractuelles |
| **Marché initial**   | Cameroun                                                                                   |
| **Public cible**     | Personnes âgées de 18 à 30 ans                                                             |
| **Produit initial**  | Progressive Web App (PWA)                                                                  |
| **Évolution**        | Applications Android et iOS après financement                                              |
| **Devise et fuseau** | FCFA (XAF) — Africa/Douala                                                                 |
| **Date**             | 30 novembre 2026                                                                           |

*Document maître destiné à cadrer la conception, le développement, les tests, l'exploitation et le pilotage économique de Blind Date Live.*

# CONTRÔLE DU DOCUMENT

| **Élément**            | **Description**                                                                                                                                                                    |
| ---------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Objet                  | Définir précisément le produit, ses règles métier, ses contraintes techniques et ses mécanismes économiques.                                                                       |
| Destinataires          | Direction du projet, équipe produit, designers UX/UI, développeurs, finance, modération, production et partenaires.                                                                |
| Statut des règles      | Les choix confirmés par le porteur du projet sont intégrés comme règles de référence. Les obligations légales, tarifs fournisseurs et contrats restent à vérifier avant lancement. |
| Principe de changement | Toute modification d'une règle de paiement, de scoring, de qualification ou de récompense doit être versionnée, testée et approuvée.                                               |

## Sommaire

  - 1\. Vision et périmètre

  - 2\. Utilisateurs et rôles

  - 3\. Parcours et authentification

  - 4\. Abonnements et cycle de vie

  - 5\. Paiements et remboursements

  - 6\. Matching et intelligence artificielle

  - 7\. Espace couple et messagerie

  - 8\. Jeux, défis et moteur de compétition

  - 9\. Points, classements et divisions

  - 10\. Lives hebdomadaires

  - 11\. Votes, finale et récompenses

  - 12\. Cadeaux virtuels

  - 13\. Influenceurs et acquisition

  - 14\. Sécurité, modération et protection

  - 15\. PWA et expérience utilisateur

  - 16\. Administration et finance

  - 17\. Architecture technique et données

  - 18\. Exigences non fonctionnelles

  - 19\. Tests et critères de recette

  - 20\. Modèle économique et rentabilité

  - 21\. Exploitation et organisation

  - 22\. Risques et conformité

  - 23\. Feuille de route

  - Annexes : règles, formules et glossaire

# 1\. VISION, OBJECTIFS ET PÉRIMÈTRE

## 1.1 Présentation

Blind Date Live est une plateforme camerounaise de rencontres, de divertissement et de compétition. Elle met en relation des adultes sur la base de leurs profils et réponses à des questionnaires, puis leur propose des expériences communes : conversations privées, jeux, défis, tournois et événements audiovisuels.

Les couples les plus performants peuvent être sélectionnés pour des émissions hebdomadaires diffusées sur TikTok et se qualifier pour une finale de dix couples organisée à Douala.

## 1.2 Objectifs

  - Permettre des mises en relation consenties, avec une compatibilité cible d'au moins 90 % lorsque des profils appropriés sont disponibles.

  - Créer une expérience de couple active grâce aux jeux et défis.

  - Construire une compétition compréhensible, mesurable et équitable.

  - Développer une audience grâce aux lives, aux influenceurs et aux communautés.

  - Créer des revenus récurrents par abonnements et revenus complémentaires par cadeaux virtuels et partenariats.

  - Préparer dès le départ une architecture réutilisable par de futures applications mobiles.

## 1.3 Périmètre fonctionnel

| **Inclus dans le produit**                                                                                                                                                                  | **Hors périmètre initial / à traiter séparément**                                                                                                                                                                     |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| PWA publique et espace membre; matching; abonnements; paiement; messagerie de couple; jeux; classements; lives; votes; cadeaux virtuels; influenceurs; administration; finance; modération. | Application native dès la première version; système de paiement interne autonome; portefeuille retirable par les utilisateurs; diffusion vidéo propriétaire de type réseau social; garantie de trouver un partenaire. |

## 1.4 Principes non négociables

  - Le consentement mutuel gouverne la formation d'un couple.

  - Le statut VIP n'achète aucun avantage compétitif général.

  - Les cadeaux virtuels ne sont ni des votes ni des points.

  - Les résultats sont calculés par des règles fixes et auditables.

  - Aucun paiement n'est confirmé sur la seule base du navigateur ou d'une capture d'écran.

  - La sécurité et la confidentialité priment sur la croissance commerciale.

# 2\. UTILISATEURS, RÔLES ET DROITS

| **Rôle**                   | **Droits principaux**                                                                                                 | **Restrictions**                                                                |
| -------------------------- | --------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------- |
| Visiteur                   | Consulter la présentation, le fonctionnement, les lives annoncés, les règles publiques et les informations publiques. | Pas de participation aux défis, matching ou messagerie.                         |
| Membre célibataire         | Créer un profil, répondre aux questionnaires, payer et recevoir des propositions.                                     | Pas de conversation avec d'autres célibataires avant acceptation mutuelle.      |
| Membre en couple           | Messagerie privée, défis, classement, événements et gestion du couple.                                                | Participation compétitive conditionnée par l'éligibilité des deux partenaires.  |
| Couple VIP                 | Fonctionnalités classiques et avantages VIP non compétitifs.                                                          | Aucune priorité de live, aucun point supplémentaire dans le classement général. |
| Modérateur                 | Traiter les signalements, examiner les contenus et appliquer les sanctions autorisées.                                | Pas d'accès aux données financières non nécessaires.                            |
| Administrateur compétition | Configurer défis, barèmes, tournois et contrôles de résultats.                                                        | Toute correction doit être motivée et auditée.                                  |
| Finance                    | Consulter transactions, commissions, remboursements et budgets; exécuter les opérations autorisées.                   | Pas de modification des scores ou des décisions de modération.                  |
| Direction                  | Vue globale, validation des paramètres sensibles et budgets.                                                          | Actions sensibles journalisées.                                                 |
| Support                    | Assister les utilisateurs et consulter les informations strictement nécessaires.                                      | Pas d'accès aux documents d'identité complets par défaut.                       |

# 3\. INSCRIPTION, PROFIL ET AUTHENTIFICATION

## 3.1 Inscription

1.  Saisie du numéro de téléphone avec indicatif pays.

2.  Envoi et validation d'un OTP à durée limitée.

3.  Saisie du prénom ou pseudonyme, date de naissance, ville et informations de profil.

4.  Déclaration des préférences et attentes relationnelles.

5.  Acceptation des conditions et politique de confidentialité.

6.  Vérification complémentaire de l'âge et de l'identité selon le niveau de risque et avant les événements physiques.

## 3.2 Contrôles

  - Un numéro ne peut être associé qu'à un compte actif, sauf procédure exceptionnelle documentée.

  - Limitation des tentatives OTP et protection contre l'énumération de comptes.

  - Détection des inscriptions répétitives depuis des appareils ou environnements suspects, sans bannissement automatique fondé sur un seul signal.

  - Vérification renforcée avant tournage, rendez-vous financé ou déplacement.

  - Blocage des comptes déclarés mineurs.

## 3.3 Profil

Le profil contient les informations nécessaires à la mise en relation. Les réponses sensibles au questionnaire ne sont jamais affichées publiquement par défaut. L'utilisateur peut modifier les informations modifiables et demander la correction de ses données.

## 3.4 États du compte

| **État**              | **Signification**                                        |
| --------------------- | -------------------------------------------------------- |
| PENDING\_VERIFICATION | Compte créé, vérification incomplète.                    |
| ACTIVE                | Compte utilisable selon son abonnement.                  |
| RESTRICTED            | Accès limité à la suite d'un contrôle ou d'une sanction. |
| SUSPENDED             | Compte temporairement suspendu.                          |
| CLOSED                | Compte fermé selon une procédure encadrée.               |

# 4\. ABONNEMENTS ET CYCLE DE VIE

| **Offre**   | **Tarif**   | **Durée / bénéficiaires**                                                 | **Droits essentiels**                                                   |
| ----------- | ----------- | ------------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| Célibataire | 2 500 FCFA  | Crédit individuel; 30 jours à partir de la formation effective du couple. | Matching, puis fonctionnalités couple et compétitions après activation. |
| Couple      | 5 000 FCFA  | 30 jours pour deux personnes.                                             | Couple déjà constitué, fonctionnalités classiques.                      |
| VIP         | 10 000 FCFA | 30 jours pour deux personnes.                                             | Classique + espace, jeux et événements VIP, badge et classement VIP.    |

## 4.1 Crédit célibataire

Le paiement de 2 500 FCFA crée un crédit d'accès en attente. Il ne démarre pas le compte à rebours des 30 jours. Le système active simultanément les deux abonnements uniquement après confirmation des deux paiements, acceptation réciproque et validation de l'éligibilité.

## 4.2 Absence de partenaire

Délai de recherche de référence : 30 jours à compter du paiement initial. À l'issue de ce délai, l'utilisateur reçoit le choix de prolonger volontairement la recherche ou de demander le remboursement du crédit non consommé. La prolongation ne peut pas être imposée et les conditions doivent être affichées avant paiement.

## 4.3 Couple et VIP

Un partenaire invite l'autre. Après acceptation, le payeur peut régler le montant total pour le couple. Les deux comptes sont liés à un identifiant de couple unique. Un seul abonnement de couple peut être actif à la fois.

## 4.4 Expiration et renouvellement

  - Rappels proposés à J-5, J-2 et J-1, avec désactivation possible des rappels commerciaux.

  - Aucun prélèvement automatique sans consentement explicite.

  - Si un partenaire n'a pas renouvelé, le couple perd l'éligibilité aux compétitions jusqu'à régularisation des deux comptes.

  - Le compte, l'historique et les XP individuels restent conservés selon la politique de conservation.

  - La période de validité est calculée côté serveur en heure Africa/Douala; le stockage technique des dates est normalisé en UTC.

# 5\. PAIEMENTS, TRANSACTIONS ET REMBOURSEMENTS

## 5.1 Prestataires

Les intégrations prévues sont CamPay et Maviance, sous réserve de vérification de leurs offres, API, opérateurs pris en charge, frais, délais de règlement, procédures de remboursement et contrats marchands.

## 5.2 Parcours de paiement

7.  Le serveur crée une commande avec identifiant unique, montant, devise, offre et utilisateur ou couple concernés.

8.  Le serveur initie la demande auprès du prestataire choisi.

9.  L'utilisateur confirme sur son canal Mobile Money.

10. Le prestataire transmet le statut au serveur par callback/webhook ou mécanisme officiel équivalent.

11. Le backend vérifie la signature ou l'authenticité, l'identifiant, le montant, la devise et le bénéficiaire.

12. La transaction est inscrite dans le registre financier.

13. L'abonnement ou le crédit est activé une seule fois, après confirmation fiable.

## 5.3 États transactionnels

| **Statut**                     | **Comportement**                                                                             |
| ------------------------------ | -------------------------------------------------------------------------------------------- |
| CREATED                        | Commande créée, aucune confirmation reçue.                                                   |
| PENDING                        | Demande transmise, attente du prestataire.                                                   |
| SUCCESS                        | Paiement confirmé; activation possible après contrôles.                                      |
| FAILED / CANCELLED / EXPIRED   | Aucun droit ne doit être activé.                                                             |
| REFUNDED / PARTIALLY\_REFUNDED | Remboursement total ou partiel enregistré; ajustement comptable et des droits si nécessaire. |
| DISPUTED                       | Transaction contestée; examen manuel et gel des opérations concernées si nécessaire.         |

## 5.4 Sécurité et idempotence

  - Une notification répétée ne doit pas créer un deuxième abonnement ni une deuxième commission.

  - Le système doit vérifier les montants côté serveur et refuser toute divergence.

  - Les secrets API ne doivent jamais être présents dans le frontend.

  - Les événements de paiement sont conservés dans un journal append-only ou équivalent auditable.

  - Les remboursements ne sont déclenchés que par des rôles autorisés et selon les capacités du prestataire.

## 5.5 Politique de remboursement — règle de référence

| **Situation**                                                                | **Traitement de référence**                                                                                                                                                                                    |
| ---------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Crédit célibataire non utilisé après 30 jours sans partenaire                | Remboursement intégral du montant encaissé, sous déduction uniquement de frais légalement et contractuellement justifiés, clairement annoncés avant paiement; à défaut de base claire, remboursement intégral. |
| Paiement en double confirmé                                                  | Remboursement de la transaction excédentaire après vérification.                                                                                                                                               |
| Paiement réussi mais service non activé pour cause imputable à la plateforme | Correction prioritaire; si impossible dans un délai opérationnel raisonnable, remboursement intégral.                                                                                                          |
| Utilisateur ayant déjà commencé à utiliser la période de 30 jours            | Pas de remboursement automatique au prorata, sauf obligation légale, panne majeure imputable à la plateforme ou décision commerciale documentée.                                                               |
| Fraude ou contestation                                                       | Examen du dossier, suspension éventuelle des avantages contestés et décision motivée.                                                                                                                          |
| Cadeau virtuel déjà consommé ou livré                                        | Pas de remboursement automatique, sauf paiement non autorisé, double débit, erreur technique ou obligation légale.                                                                                             |

Délai de traitement interne cible : accusé de réception sous 48 heures ouvrées et décision sous 7 jours ouvrés lorsque les informations sont disponibles. Le délai réel de crédit dépend du prestataire. Cette politique devra être validée par un conseil juridique et alignée sur les contrats des opérateurs.

## 5.6 Registre financier

Chaque mouvement doit conserver : identifiant interne, référence prestataire, utilisateur/couple, montant brut, devise, frais, commission, taxes éventuelles, montant net, statut, dates, motif et administrateur ayant exécuté une action manuelle.

# 6\. MATCHING ET INTELLIGENCE ARTIFICIELLE

## 6.1 Questionnaire adaptatif

Les questions couvrent personnalité, valeurs, intérêts, habitudes, communication, attentes relationnelles, projets et préférences. Le questionnaire peut adapter les questions suivantes selon les réponses précédentes.

## 6.2 Score de compatibilité

Le moteur calcule un score de 0 à 100 %. Le seuil cible de proposition est de 90 %. Le score est une estimation d'affinité et ne constitue ni une garantie de relation ni une décision automatique sur la valeur d'une personne.

## 6.3 Règles de proposition

  - Les préférences déclarées et critères d'exclusion explicites sont respectés.

  - Une proposition ne révèle pas les données privées de l'autre profil avant acceptation mutuelle.

  - Les deux utilisateurs peuvent accepter ou refuser sans pénalité.

  - Une proposition expirée ou refusée est clôturée sans exposer le motif privé de l'autre personne.

  - Le moteur doit éviter de proposer simultanément un même utilisateur à plusieurs partenaires incompatibles avec l'état de matching.

## 6.4 Gouvernance de l'IA

L'IA peut générer des questions et suggérer des défis, mais elle ne peut pas modifier les règles officielles, attribuer librement des points, décider seule d'une sanction ou modifier une qualification. Les versions du modèle, prompts métier, pondérations et règles de scoring doivent être tracés. Les données des questionnaires ne doivent pas être transmises à des services tiers sans garanties contractuelles et information appropriée.

# 7\. ESPACE COUPLE ET MESSAGERIE

  - Conversation privée accessible uniquement aux deux partenaires et aux systèmes strictement autorisés pour sécurité et modération.

  - Messages texte, photos et notes vocales; indicateurs d'envoi et de lecture si activés.

  - Compression des médias, limites de taille et reprise d'envoi en cas de connexion instable.

  - Signalement et blocage accessibles depuis la conversation et le profil.

  - Aucune messagerie entre célibataires avant formation du couple.

## 7.1 Dissolution

À la dissolution, le couple passe à l'état DISSOLVED, la conversation est archivée et les nouveaux messages sont bloqués. Les XP individuels restent acquis; les points compétitifs du couple deviennent inactifs. Les résultats historiques restent consultables selon les droits de confidentialité. Les deux personnes peuvent recommencer un parcours de matching.

Si un couple qualifié pour la finale se sépare avant le début de la finale, la qualification est annulée et la place est attribuée au meilleur couple non qualifié du classement général, sous réserve de son éligibilité.

# 8\. JEUX, DÉFIS ET TOURNOIS

## 8.1 Cadence

| **Fréquence**       | **Activité**                                              |
| ------------------- | --------------------------------------------------------- |
| Quotidienne         | Mini-jeux facultatifs.                                    |
| Tous les deux jours | Défi officiel.                                            |
| Chaque semaine      | Tournoi principal et live TikTok.                         |
| Chaque mois         | Événement VIP.                                            |
| Par saison          | Saison de référence de dix semaines, suivie d'une finale. |

## 8.2 Types de défis

| **Type**    | **Fonctionnement**                               | **Notation**                                        |
| ----------- | ------------------------------------------------ | --------------------------------------------------- |
| Individuel  | Chaque partenaire répond séparément.             | Moyenne des deux performances, ramenée sur 100.     |
| Duo         | Les partenaires réalisent une activité ensemble. | Grille commune définie avant ouverture du défi.     |
| Surprise IA | Défi sélectionné ou formulé par IA.              | Barème verrouillé par le système avant publication. |
| Principal   | Épreuve déterminante du tournoi.                 | Coefficient de points compétitifs ×2.               |

## 8.3 Exigences de conception

  - Chaque défi possède un identifiant, une version, une date d'ouverture et de fermeture, une catégorie, un niveau, un barème et des critères d'éligibilité.

  - Les critères sont visibles avant participation, sauf éléments explicitement conçus comme surprise; les règles de points restent connues.

  - Les résultats sont calculés automatiquement lorsque possible; les évaluations humaines suivent une grille et nécessitent une trace.

  - Les défis vidéo imposent durée et taille maximales, compression et modération.

  - La diffusion publique d'une vidéo exige le consentement séparé et explicite des deux partenaires.

# 9\. RÈGLEMENT MATHÉMATIQUE : POINTS ET CLASSEMENTS

## 9.1 Définitions

| **Code** | **Nom**                          | **Utilité**                                                    | **Durée**                                          |
| -------- | -------------------------------- | -------------------------------------------------------------- | -------------------------------------------------- |
| XP       | Points d'expérience              | Progression individuelle, cumul permanent.                     | Ne diminuent jamais.                               |
| PCH      | Points compétitifs hebdomadaires | Classement de la semaine et sélection des six couples du live. | Remis à zéro chaque semaine.                       |
| PCS      | Points compétitifs de saison     | Classement général et places de finale restantes.              | Cumulés pendant toute la saison.                   |
| PVIP     | Classement VIP                   | Classement séparé des couples VIP.                             | Cycle défini par saison; aucune priorité générale. |

## 9.2 Barème XP

| **Événement**                              | **XP**                              |
| ------------------------------------------ | ----------------------------------- |
| Participation valide à un défi officiel    | \+10 par partenaire ayant participé |
| Réussite de l'objectif                     | \+20 par partenaire                 |
| Victoire du défi                           | \+30 par partenaire                 |
| Participation à un défi principal          | \+50 par partenaire                 |
| Victoire au tournoi hebdomadaire           | \+150 par partenaire                |
| Participation effective à un live officiel | \+100 par partenaire                |
| Inscription via code influenceur valide    | \+150 une seule fois par compte     |

Les XP sont attribués une seule fois par événement et par bénéficiaire. Les XP promotionnels ne sont jamais convertis en PCH ou PCS. Les actions répétitives, automatisées ou frauduleuses sont exclues.

## 9.3 Barème PCH — défi normal

| **Élément**              | **Points** |
| ------------------------ | ---------- |
| Participation valide     | \+5        |
| Objectif réussi          | \+10       |
| Victoire du défi         | \+15       |
| Maximum d'un défi normal | \+30       |

Les éléments sont cumulables. Exemple : participation seule = 5 PCH; participation + objectif = 15 PCH; participation + objectif + victoire = 30 PCH.

## 9.4 Défi principal

Le score calculé selon le barème normal est multiplié par 2. Exemple : 5 + 10 + 15 = 30; défi principal = 60 PCH. Le caractère principal et le coefficient sont affichés avant le début de l'épreuve.

## 9.5 Défis individuels

Chaque partenaire reçoit un score de performance sur 100. Le score du couple est la moyenne arithmétique des deux scores. Le barème de conversion en réussite et victoire est publié avant le défi. Les réponses ne sont pas comparées à des informations privées d'autres couples.

## 9.6 Défis en duo et surprises

Une grille de notation est créée avant le lancement. Elle précise les critères, pondérations, seuils de réussite et conditions de victoire. L'IA peut proposer le contenu, mais le barème est validé et verrouillé par le moteur de compétition.

## 9.7 PCS de saison

PCS = somme des PCH validés sur les défis de la saison, y compris les défis principaux pondérés. Le bonus de victoire hebdomadaire de 100 PCH est ajouté au classement hebdomadaire et au registre de saison une seule fois. Le système ne doit pas recompter un même résultat dans deux événements distincts.

## 9.8 Bonus du tournoi hebdomadaire

Le couple vainqueur reçoit +100 PCH et +150 XP par partenaire. Le bonus PCH est intégré une seule fois dans les totaux de la semaine et de la saison. Les récompenses financières ou expériences ne modifient pas les points.

## 9.9 Défaite, abandon et absence

| **Cas**                        | **Règle**                                                                                                            |
| ------------------------------ | -------------------------------------------------------------------------------------------------------------------- |
| Défaite normale                | Les points de participation et de réussite déjà acquis sont conservés.                                               |
| Défi commencé mais non terminé | Aucun point de victoire; les points de participation ne sont attribués que si le seuil de participation est atteint. |
| Absence injustifiée            | Aucun point pour le défi.                                                                                            |
| Incident technique reconnu     | Possibilité de reprise ou de neutralisation du défi pour les couples affectés.                                       |
| Fraude confirmée               | Résultat annulé, points retirés pour l'événement concerné et sanction proportionnée.                                 |

## 9.10 Classement hebdomadaire

Le classement hebdomadaire est ordonné par PCH décroissants. Il est remis à zéro au début de chaque semaine officielle, selon le calendrier serveur Africa/Douala. Il sert à sélectionner six couples pour le live.

## 9.11 Classement général de saison

Le classement général est ordonné par PCS décroissants. Il conserve les résultats sur les dix semaines. Il sert à départager les couples et à attribuer les places de finale non déjà obtenues par victoire hebdomadaire.

## 9.12 Classement VIP

Le classement VIP est visible dans l'espace VIP. Les couples VIP continuent de concourir dans le classement général avec exactement les mêmes règles que les couples classiques. Le classement VIP ne procure aucun bonus de PCH ou PCS.

## 9.13 Divisions et mouvements

| **Règle**          | **Décision validée**                                                     |
| ------------------ | ------------------------------------------------------------------------ |
| Divisions          | Bronze, Argent et Or.                                                    |
| Division initiale  | Tous les nouveaux couples commencent en Bronze.                          |
| Cycle              | Deux semaines.                                                           |
| Promotion          | Top 20 % des couples éligibles de chaque division.                       |
| Relégation         | Derniers 10 % des couples éligibles de chaque division.                  |
| Minimum d'activité | Au moins trois défis officiels terminés pendant le cycle.                |
| Classement général | Indépendant de la division; un couple Bronze peut dépasser un couple Or. |

Les pourcentages sont arrondis à l'entier le plus proche, avec un minimum d'une promotion si au moins cinq couples sont éligibles. Pour la relégation, un minimum d'une relégation est appliqué seulement si la division compte au moins dix couples éligibles. Les couples inactifs ne sont ni promus ni relégués sur la seule base de leur absence.

## 9.14 Départage

En cas d'égalité de PCH ou PCS, appliquer successivement : (1) nombre de victoires aux défis principaux; (2) nombre total de victoires; (3) nombre d'objectifs réussis; (4) meilleure performance au tournoi principal; (5) nombre de défis officiels terminés; (6) défi de départage standardisé, organisé par l'administration. Le statut VIP, l'ancienneté, le montant dépensé et les cadeaux reçus ne sont jamais des critères.

## 9.15 Éligibilité au live

Pour être sélectionnable, un couple doit : avoir deux comptes actifs, deux abonnements valides, un couple non dissous, les vérifications requises, aucune sanction bloquante et au moins trois défis officiels terminés pendant la semaine. Les six premiers couples éligibles du classement hebdomadaire sont retenus. Si l'un est inéligible, le suivant prend sa place automatiquement.

## 9.16 Qualification finale

14. Chaque victoire hebdomadaire donne une qualification automatique au couple gagnant.

15. Un couple qui gagne plusieurs semaines conserve ses victoires et récompenses mais ne réserve qu'une seule place en finale.

16. Les places restantes sont attribuées aux meilleurs couples non qualifiés du classement général de saison.

17. Une séparation avant la finale annule la qualification; la place revient au meilleur couple non qualifié.

18. Les dix couples doivent satisfaire les exigences d'identité, d'abonnement, de sécurité et de consentement à la production.

## 9.17 Clôture de saison

Les résultats sont gelés à la date de clôture, sauf contestation recevable ou correction documentée. Les classements sont archivés. Les XP restent permanents. Les PCS de la nouvelle saison repartent à zéro. Les règles et barèmes applicables à une saison doivent être publiés avant son démarrage.

# 10\. LIVES HEBDOMADAIRES

## 10.1 Format

Chaque live hebdomadaire présente six couples sélectionnés au mérite selon le classement hebdomadaire. Dylan et Michelle sont les présentateurs envisagés pour toute la saison et la finale, sous réserve de contrats signés.

| **Séquence**                                             | **Durée cible**     |
| -------------------------------------------------------- | ------------------- |
| Introduction                                             | 5 minutes           |
| Présentation des six couples (10 minutes maximum chacun) | 60 minutes          |
| Défis et animations                                      | 20 minutes          |
| Votes et résultats                                       | 10 minutes          |
| Durée totale cible                                       | 95 minutes / 1 h 35 |

## 10.2 Récompenses du gagnant

| **Statut du couple gagnant** | **Rendez-vous financé**         |
| ---------------------------- | ------------------------------- |
| Classique                    | Budget maximal de 50 000 FCFA.  |
| VIP                          | Budget maximal de 100 000 FCFA. |

Le budget est un plafond de prise en charge, non une somme versée automatiquement en espèces. Le rendez-vous est organisé par l'équipe, dans un lieu vérifié, après confirmation des deux participants.

## 10.3 Contrats des présentateurs

Les contrats devront préciser les dates, durée, répétitions, présence en finale, livrables promotionnels, droits à l'image, exclusivité éventuelle, rémunération fixe ou variable, frais, annulation, confidentialité et obligations de communication. Le nombre d'abonnés sur les réseaux sociaux ne constitue pas une garantie de conversion.

# 11\. VOTES, FINALE ET RÉCOMPENSES

## 11.1 Votes hebdomadaires

Les spectateurs peuvent voter sur TikTok Live et dans la PWA sans abonnement. Les cadeaux virtuels sont séparés des votes. Pour les votes in-app, une identité de compte vérifiée est requise.

## 11.2 Anti-fraude

  - Un compte vérifié ne peut émettre qu'un vote par scrutin et par catégorie.

  - Les votes sont horodatés et associés à un identifiant de scrutin.

  - Les protections contre comptes multiples, automatisation et rafales de requêtes sont activées.

  - Les votes suspects peuvent être placés en contrôle; toute exclusion doit être traçable.

  - Les résultats finaux sont gelés à l'heure de clôture et un journal de comptage est conservé.

  - Les votes TikTok sont comptabilisés séparément et ne sont intégrés que si leur méthode de mesure est vérifiable et annoncée.

## 11.3 Finale de dix couples

La finale se déroule à Douala sur sept jours dans une maison ou un espace spécialement aménagé. Chaque couple dispose d'une chambre séparée. Les caméras sont interdites dans les chambres et espaces privés. Les zones filmées sont clairement signalées et le consentement audiovisuel est recueilli séparément.

| **Jour** | **Activité indicative**                                   |
| -------- | --------------------------------------------------------- |
| 1        | Arrivée, installation, briefing sécurité et présentation. |
| 2        | Compatibilité et connaissance mutuelle.                   |
| 3        | Communication et confiance.                               |
| 4        | Défis physiques, intellectuels et créatifs adaptés.       |
| 5        | Grandes confrontations.                                   |
| 6        | Demi-finale et sélection du top 3.                        |
| 7        | Finale, votes et remise des prix.                         |

## 11.4 Pondération jury/public — décision confirmée

| **Composante** | **Pondération** |
| -------------- | --------------- |
| Jury           | 60 %            |
| Public         | 40 %            |
| Total          | 100 %           |

Score final = (score jury normalisé sur 100 × 0,60) + (score public normalisé sur 100 × 0,40). Les critères du jury et la méthode de normalisation des votes sont publiés avant la finale. Les cadeaux virtuels n'entrent jamais dans le calcul.

## 11.5 Récompenses envisagées

| **Rang**            | **Récompense de référence**                                     |
| ------------------- | --------------------------------------------------------------- |
| 1er                 | Séjour d'une semaine à Dubaï et 1 000 000 FCFA.                 |
| 2e                  | Séjour d'une semaine à Zanzibar.                                |
| 3e                  | Séjour d'une semaine à Kribi.                                   |
| 7 autres finalistes | Trophée, certificat, cadeaux partenaires ou avantages annoncés. |

Une aide au mariage de 1 000 000 FCFA a été évoquée comme projet complémentaire. Elle ne doit être annoncée qu'après validation des conditions, du financement et des modalités juridiques. Tous les voyages restent soumis aux contrats, visas, assurances, disponibilité et budget confirmé.

## 11.6 Jury

Le jury doit être sélectionné selon des critères publiés : compétence, impartialité, absence de conflit d'intérêts, confidentialité et disponibilité. Les notes sont consignées par critère et conservées pour audit.

# 12\. CADEAUX VIRTUELS ET MODÈLE DE RÉPARTITION

## 12.1 Catalogue

| **Cadeau** | **Prix public** |
| ---------- | --------------- |
| Cœur       | 100 FCFA        |
| Rose       | 250 FCFA        |
| Diamant    | 1 000 FCFA      |

## 12.2 Règles d'usage

Les cadeaux sont des achats numériques de soutien à un couple ou à un événement. Ils ne constituent ni un vote, ni un pari, ni un point de compétition, ni une garantie de récompense. Le bénéficiaire ne peut pas acheter de visibilité compétitive avec ces cadeaux.

## 12.3 Répartition financière confirmée comme règle de gestion

La répartition est calculée sur le montant net distribuable, après remboursements, taxes applicables et frais du prestataire de paiement effectivement facturés.

| **Affectation**                 | **Part du net distribuable** | **Utilisation**                                                                                   |
| ------------------------------- | ---------------------------- | ------------------------------------------------------------------------------------------------- |
| Plateforme                      | 70 %                         | Exploitation, support, hébergement, modération et marge de l'entreprise.                          |
| Production / événements         | 20 %                         | Financement des lives, captation, animation et frais opérationnels des événements.                |
| Fonds d'expériences des couples | 10 %                         | Expériences non compétitives ou avantages annoncés, selon règlement; aucun impact sur les scores. |

|                                                                                                                                                                                   |
| --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Règle anti-avantage —** Le fonds de 10 % ne peut jamais être converti en PCH, PCS, votes, accès prioritaire ou qualification. Son usage doit être public, plafonné et contrôlé. |

Les parts sont des affectations internes de revenus, pas des soldes retirable par les utilisateurs. Toute remise d'argent à un participant nécessitera un dispositif contractuel, fiscal et juridique distinct.

# 13\. INFLUENCEURS, CODES ET ACQUISITION

## 13.1 Codes

Chaque influenceur reçoit un code et un lien uniques. L'attribution est conservée lors de l'inscription et reliée aux paiements éligibles, sous réserve des règles anti-fraude.

## 13.2 Bonus

L'utilisateur qui s'inscrit avec un code valide reçoit 150 XP une seule fois. Aucun PCH ou PCS n'est accordé.

## 13.3 Commission — règle confirmée et paliers de performance

| **Palier mensuel de nouveaux abonnements payés et validés** | **Commission** |
| ----------------------------------------------------------- | -------------- |
| De 1 à 99                                                   | 15 %           |
| De 100 à 299                                                | 18 %           |
| 300 et plus                                                 | 20 %           |

Le palier est déterminé sur le nombre de nouveaux abonnements effectivement payés et non remboursés pendant le mois civil. Le taux s'applique aux transactions éligibles du mois, hors taxes collectées pour le compte de tiers et hors transactions remboursées. Les renouvellements ne sont pas commissionnés dans le modèle de base. Les contrats peuvent prévoir des exceptions écrites.

## 13.4 Exemple

| **Abonnement éligible** | **15 %**   | **18 %**   | **20 %**   |
| ----------------------- | ---------- | ---------- | ---------- |
| 2 500 FCFA              | 375 FCFA   | 450 FCFA   | 500 FCFA   |
| 5 000 FCFA              | 750 FCFA   | 900 FCFA   | 1 000 FCFA |
| 10 000 FCFA             | 1 500 FCFA | 1 800 FCFA | 2 000 FCFA |

Les paliers sont des propositions de gestion commerciale intégrées à cette version pour rendre la commission mesurable et incitative. Ils doivent être inscrits dans les contrats d'influenceurs avant campagne.

## 13.5 Objectifs

| **Échéance**                     | **Objectif**                                                 |
| -------------------------------- | ------------------------------------------------------------ |
| Après trois semaines de campagne | Au moins 1 500 utilisateurs payants.                         |
| Avant le lancement du show       | Plus de 2 500 couples payants, soit plus de 5 000 personnes. |

Le tableau de bord distingue inscriptions, utilisateurs payants, crédits célibataires en attente, couples formés, couples actifs, renouvellements et conversions par influenceur. Les objectifs sont des cibles, pas des garanties.

# 14\. SÉCURITÉ, MODÉRATION ET PROTECTION

## 14.1 Signalement

Un signalement est disponible depuis les profils, conversations et contenus. Catégories : insultes, menaces, harcèlement, faux profil, arnaque, usurpation, contenu inapproprié et comportement dangereux.

## 14.2 Sanctions

| **Niveau** | **Mesure indicative**                                 |
| ---------- | ----------------------------------------------------- |
| 1          | Avertissement et rappel des règles.                   |
| 2          | Restriction ou suspension temporaire.                 |
| 3          | Suspension prolongée après examen.                    |
| 4          | Exclusion définitive pour faits graves ou répétition. |

La gravité peut justifier une suspension immédiate à titre conservatoire. Une décision définitive doit être motivée, enregistrée et assortie d'un mécanisme de contestation raisonnable.

## 14.3 Rendez-vous physiques

  - Rendez-vous financés organisés et supervisés par l'équipe Blind Date Live.

  - Lieu public, vérifié et adapté; confirmation mutuelle des deux participants.

  - Contact d'assistance communiqué avant le rendez-vous.

  - Code de conduite, procédure d'urgence et personne référente.

  - Aucune obligation de participer; possibilité d'annuler sans pression.

  - Évaluation des risques et vérification renforcée avant déplacement.

## 14.4 Protection des données

Collecter uniquement les données nécessaires. Limiter les accès par rôle. Chiffrer les communications et protéger les données au repos. Définir des durées de conservation, procédures de rectification, suppression, export et réponse aux incidents. Les documents d'identité doivent être isolés des données ordinaires du profil.

# 15\. PWA ET EXPÉRIENCE UTILISATEUR

## 15.1 Objectif

La PWA est le produit initial. Elle doit être installable facultativement depuis le navigateur et offrir une expérience proche d'une application, sans imposer le téléchargement.

## 15.2 Exigences prioritaires

  - Mobile-first, responsive de 320 px à grands écrans.

  - Poids initial minimal; chargement différé des images, vidéos et modules non essentiels.

  - Compression des images et médias; choix de qualité vidéo adapté au réseau.

  - Aucune lecture automatique avec le son.

  - Cache des ressources statiques et affichage des informations déjà consultées lorsque possible.

  - Reprise contrôlée après perte de réseau; les opérations financières et compétitives sont toujours confirmées côté serveur.

  - Notifications configurables par catégorie; les messages commerciaux sont séparés des alertes de sécurité et de paiement.

  - Invite d'installation non intrusive et affichée au moment opportun.

  - Détection des capacités du navigateur; solution de repli si push, caméra ou arrière-plan ne sont pas disponibles.

  - Tests sur Android d'entrée de gamme et Safari iOS.

## 15.3 Limites PWA

Les notifications push, l'exécution en arrière-plan, la caméra, l'envoi de fichiers et certaines API varient selon les navigateurs. La plateforme ne doit jamais dépendre d'une fonction native non garantie. Le passage à l'application mobile pourra améliorer ces fonctions sans changer les règles métier.

## 15.4 Accès public

Les visiteurs peuvent découvrir le concept, les présentateurs, le calendrier public, les règles, les classements publics et les informations sur les événements. L'inscription et l'abonnement sont nécessaires pour participer aux défis, former un couple et utiliser la messagerie.

# 16\. ADMINISTRATION ET GESTION FINANCIÈRE

## 16.1 Modules du back-office

| **Module**    | **Fonctions**                                                                    |
| ------------- | -------------------------------------------------------------------------------- |
| Utilisateurs  | Recherche, vérification, statut, historique et gestion des demandes.             |
| Couples       | Création, activation, séparation, historique et éligibilité.                     |
| Matching      | Questionnaires, paramètres, propositions et métriques.                           |
| Compétitions  | Défis, barèmes, résultats, points, classements, divisions et qualifications.     |
| Lives         | Six couples sélectionnés, planning, présentateurs, votes et résultats.           |
| Contenus      | Jeux, questions, vidéos, notifications et annonces.                              |
| Influenceurs  | Codes, conversions, paliers, commissions et paiements.                           |
| Modération    | Signalements, dossiers, sanctions, recours et journal.                           |
| Finance       | Encaissements, frais, remboursements, commissions, dépenses, budgets et exports. |
| Configuration | Paramètres versionnés, rôles, permissions et journaux.                           |

## 16.2 Tableau de bord financier

Le tableau de bord présente revenus abonnements, cadeaux virtuels, frais de paiement, commissions, remboursements, dépenses des rendez-vous, production, finale, récompenses, sponsors, solde bancaire rapproché et revenu net. Exports Excel/PDF, graphiques et filtres par période, offre, prestataire et campagne.

## 16.3 Formule de pilotage

|                                                                                                                                                                                                                                                                                      |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Revenu net opérationnel —** Encaissements confirmés − remboursements − frais de paiement − commissions influenceurs − coûts variables de service − dépenses opérationnelles enregistrées. Les taxes et provisions obligatoires sont isolées avant calcul du résultat distribuable. |

## 16.4 Contrôles internes

  - Séparation des rôles : une même personne ne doit pas créer, approuver et payer une dépense importante sans contrôle.

  - Journal non modifiable des actions financières sensibles.

  - Rapprochement périodique entre transactions prestataires et registre interne.

  - Validation à deux niveaux pour remboursements ou paiements de récompenses dépassant un seuil fixé par la direction.

  - Exports horodatés et conservation des justificatifs.

# 17\. ARCHITECTURE TECHNIQUE ET DONNÉES

## 17.1 Stack proposée

| **Composant**   | **Technologie envisagée**         | **Rôle**                                               |
| --------------- | --------------------------------- | ------------------------------------------------------ |
| Frontend PWA    | React + TypeScript                | Interface publique et espace membre.                   |
| UI              | Tailwind CSS                      | Design system responsive.                              |
| Backend         | NestJS / TypeScript               | API et règles métier.                                  |
| Base de données | PostgreSQL                        | Données transactionnelles et métier.                   |
| Cache / files   | Redis                             | Cache, limitation, tâches asynchrones.                 |
| Temps réel      | WebSockets                        | Messagerie et événements en direct dans l'application. |
| IA              | API de modèles d'IA               | Questionnaires adaptatifs et propositions de défis.    |
| Paiements       | CamPay et Maviance                | Mobile Money, sous réserve de validation fournisseur.  |
| Notifications   | FCM et mécanismes web compatibles | Push et notifications.                                 |
| Médias          | Stockage objet compatible S3      | Photos, vocaux et vidéos.                              |
| Déploiement     | Docker + cloud                    | Environnements, déploiement et montée en charge.       |

## 17.2 Domaines métier

Le backend est organisé en modules séparés : Auth, Users, Profiles, Matching, Subscriptions, Payments, Couples, Messaging, Challenges, Scoring, Leaderboards, Divisions, Tournaments, Lives, Voting, Gifts, Influencers, Moderation, Finance, Notifications et Admin.

## 17.3 Entités principales

| **Entité**            | **Champs/relations essentiels**                                          |
| --------------------- | ------------------------------------------------------------------------ |
| User                  | id, téléphone, date naissance, statut, vérification, préférences, dates. |
| Couple                | id, user\_a, user\_b, statut, date formation, date dissolution.          |
| Subscription          | id, bénéficiaire, offre, période, statut, commande.                      |
| Payment               | id, commande, prestataire, référence, montant, devise, statut, callback. |
| MatchProposal         | id, utilisateurs, score, version modèle, statut, dates.                  |
| Challenge             | id, type, saison, barème, coefficient, dates, version.                   |
| ChallengeAttempt      | id, couple, réponses, score, validation, preuve.                         |
| ScoreLedger           | id, couple/user, type de points, delta, événement source, motif.         |
| LeaderboardSnapshot   | période, classement, score, date de calcul.                              |
| Qualification         | couple, événement source, date, statut, motif.                           |
| Vote                  | scrutin, votant, candidat, timestamp, statut anti-fraude.                |
| GiftTransaction       | donateur, destinataire, cadeau, paiement, allocation.                    |
| InfluencerAttribution | code, utilisateur, date, transaction éligible.                           |
| ModerationCase        | signalement, catégorie, preuve, statut, décision.                        |
| FinanceEntry          | type, montant, frais, commission, justificatif, approbation.             |

## 17.4 API et sécurité

  - API versionnées, documentées et validées par schémas.

  - Authentification sécurisée, permissions par rôle et vérification de propriété des ressources.

  - Rate limiting, protection CSRF/XSS/SQLi selon contexte, validation serveur et secrets hors code.

  - Webhooks authentifiés, idempotence et journalisation.

  - Sauvegardes chiffrées, restauration testée et plan de reprise.

  - Environnements séparés : développement, staging et production.

# 18\. EXIGENCES NON FONCTIONNELLES

| **Domaine**   | **Exigence de référence**                                                                                                                |
| ------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| Performance   | Cible p75 LCP ≤ 2,5 s sur connexion 4G représentative pour les pages essentielles, hors contenus lourds; mesurer sur appareils modestes. |
| Disponibilité | Cible initiale 99,5 % mensuelle pour les services cœur, hors maintenance annoncée et dépendances tierces.                                |
| Sécurité      | HTTPS, contrôle d'accès, chiffrement des secrets, journaux d'audit, sauvegardes et tests de vulnérabilité.                               |
| Accessibilité | Contrastes lisibles, zones tactiles adaptées, formulaires compréhensibles et navigation clavier de base.                                 |
| Compatibilité | Chrome Android, Firefox, Safari iOS et navigateurs desktop récents.                                                                      |
| Évolutivité   | Services backend indépendants du frontend; possibilité d'applications mobiles futures.                                                   |
| Résilience    | Gestion des erreurs réseau, files de tâches, reprise des opérations non financières et confirmation serveur.                             |
| Observabilité | Logs structurés, métriques, alertes, suivi erreurs et suivi des webhooks.                                                                |

# 19\. TESTS ET CRITÈRES DE RECETTE

## 19.1 Tests fonctionnels

  - Inscription, OTP, âge, profil et connexion.

  - Matching, acceptation mutuelle, refus et absence de partenaire.

  - Paiement des trois offres, confirmation, échec, expiration, remboursement et renouvellement.

  - Activation des deux abonnements d'un couple et blocage si un seul partenaire est actif.

  - Messagerie, pièces jointes, blocage et signalement.

  - Défis individuels, duo, surprise et principal.

  - Calcul XP, PCH, PCS, divisions, départages et classements.

  - Sélection des six couples, qualification finale et repechage.

  - Votes, anti-fraude, cadeaux et ventilation financière.

  - Commissions d'influenceurs et paliers.

  - Administration, permissions, exports et journal d'audit.

## 19.2 Scénarios de recette critiques

| **ID** | **Scénario**                                | **Résultat attendu**                                                 |
| ------ | ------------------------------------------- | -------------------------------------------------------------------- |
| REC-01 | Webhook de paiement reçu deux fois          | Une seule transaction comptabilisée et une seule activation.         |
| REC-02 | Un seul des deux célibataires a payé        | Aucun abonnement couple activé.                                      |
| REC-03 | Les deux ont payé et accepté                | Deux abonnements de 30 jours activés simultanément.                  |
| REC-04 | Un partenaire expire                        | Couple inéligible aux compétitions jusqu'au renouvellement des deux. |
| REC-05 | Défi principal remporté                     | Points du barème normal multipliés par deux.                         |
| REC-06 | Couple VIP gagne un défi général            | Même barème que tout autre couple; aucun bonus VIP.                  |
| REC-07 | Couple envoie un cadeau                     | Transaction enregistrée; aucun vote ni point attribué.               |
| REC-08 | Couple gagne plusieurs semaines             | Victoires conservées; une seule place de finaliste.                  |
| REC-09 | Couple qualifié se sépare                   | Qualification annulée et place attribuée au meilleur non qualifié.   |
| REC-10 | Égalité de classement                       | Départage appliqué dans l'ordre publié.                              |
| REC-11 | Compte inéligible parmi les six premiers    | Le suivant éligible est sélectionné automatiquement.                 |
| REC-12 | Vote répété par même compte au même scrutin | Vote supplémentaire refusé.                                          |

## 19.3 Tests de sécurité et charge

Effectuer des tests d'accès horizontal, de manipulation des points, de faux callbacks, de répétition de transaction, d'abus OTP, d'automatisation de votes, d'accès aux conversations tierces, d'accès aux documents d'identité, ainsi que des tests de charge sur authentification, classements, messagerie et événements live.

# 20\. MODÈLE ÉCONOMIQUE, RENTABILITÉ ET GARDE-FOUS

## 20.1 Sources de revenus

  - Abonnements célibataires, couples et VIP.

  - Cadeaux virtuels, selon répartition définie.

  - Sponsoring et partenariats.

  - Partenariats de production et opérations commerciales clairement identifiés.

## 20.2 Coûts à intégrer

  - Frais Mobile Money et frais de règlement.

  - Commissions influenceurs.

  - Remboursements et litiges.

  - SMS/OTP, hébergement, stockage, IA et bande passante.

  - Support et modération.

  - Rendez-vous gagnants et événements VIP.

  - Production des lives et finale.

  - Récompenses, voyages, assurances, sécurité et logistique.

  - Taxes, comptabilité, frais juridiques et réserve de trésorerie.

## 20.3 Règle de rentabilité

Les dépenses variables liées aux récompenses ne doivent être engagées qu'après encaissement confirmé et vérification du budget disponible. Les récompenses majeures doivent être couvertes par une réserve dédiée, un sponsor contractualisé ou des fonds déjà disponibles.

## 20.4 Réserve recommandée

Avant d'engager la finale, constituer une réserve couvrant 100 % des engagements contractuels déjà annoncés et une marge de sécurité d'au moins 10 % sur le budget prévisionnel de production. Cette réserve ne doit pas être comptée comme revenu libre.

## 20.5 Simulation unitaire indicative

| **Offre**   | **Prix encaissé** | **Commission influenceur à 15 %** | **Reste avant frais prestataire, taxes et coûts** |
| ----------- | ----------------- | --------------------------------- | ------------------------------------------------- |
| Célibataire | 2 500             | 375                               | 2 125                                             |
| Couple      | 5 000             | 750                               | 4 250                                             |
| VIP         | 10 000            | 1 500                             | 8 500                                             |

Ces calculs sont des exemples avant frais de paiement, taxes, remboursements et coûts de service. Ils ne constituent pas une marge nette. Les coûts réels de CamPay/Maviance et les obligations fiscales doivent être intégrés dans le modèle financier avant de fixer les prix définitifs.

## 20.6 Seuil de rentabilité

Le seuil de rentabilité doit être calculé à partir des coûts fixes mensuels et de la contribution nette moyenne par abonnement. Formule : nombre d'abonnements nécessaires = coûts fixes mensuels ÷ contribution nette moyenne par abonnement. La contribution nette doit déduire frais de paiement, commissions, coûts variables, remboursements attendus et provisions applicables.

Aucun seuil chiffré définitif ne doit être publié tant que les frais fournisseurs, le mix réel d'offres, les coûts d'acquisition, les taux de conversion et les coûts opérationnels ne sont pas validés par des devis et données de campagne.

## 20.7 Indicateurs économiques

| **Indicateur**              | **Définition**                                                              |
| --------------------------- | --------------------------------------------------------------------------- |
| CAC                         | Dépenses d'acquisition ÷ nouveaux clients payants.                          |
| ARPPU                       | Revenu encaissé des abonnés ÷ nombre d'abonnés payants.                     |
| Taux de conversion          | Abonnés payants ÷ visiteurs ou inscrits, selon le funnel choisi.            |
| Taux de formation de couple | Couples formés ÷ célibataires payants en attente.                           |
| Taux de renouvellement      | Abonnements renouvelés ÷ abonnements arrivés à échéance.                    |
| Marge contributive          | Revenu net après coûts variables directs.                                   |
| Trésorerie disponible       | Fonds réellement disponibles après engagements, remboursements et réserves. |

# 21\. EXPLOITATION, SUPPORT ET GOUVERNANCE

## 21.1 Équipe opérationnelle minimale

  - Direction produit et opérations.

  - Responsable technique / développeurs.

  - Responsable finance et rapprochement.

  - Équipe support utilisateurs.

  - Équipe modération et sécurité.

  - Responsable compétition et validation des défis.

  - Responsable production des lives et événements.

## 21.2 Support

Un centre d'aide doit traiter les demandes de compte, paiement, matching, abonnement, sécurité et compétition. Chaque demande reçoit un identifiant, une priorité, un statut et une trace de résolution. Les incidents de sécurité et de paiement sont prioritaires.

## 21.3 Gestion des incidents

Prévoir une procédure de détection, qualification, confinement, communication, correction et retour d'expérience. Les incidents affectant les paiements, données personnelles, scores ou qualifications doivent déclencher une revue formelle.

# 22\. RISQUES, CONFORMITÉ ET CONDITIONS DE LANCEMENT

| **Risque**                          | **Mesure de maîtrise**                                                                                |
| ----------------------------------- | ----------------------------------------------------------------------------------------------------- |
| Faible conversion des abonnés       | Tester le parcours, mesurer le funnel et ajuster les campagnes avant d'engager les coûts de finale.   |
| Absence de matching                 | Délai de recherche, information claire et remboursement du crédit non consommé.                       |
| Fraude au paiement                  | Webhooks authentifiés, idempotence, rapprochement et journal d'audit.                                 |
| Manipulation des classements        | Scoring côté serveur, barèmes verrouillés, ledger immuable et recours.                                |
| Harcèlement ou danger physique      | Modération, vérification, signalement, blocage, lieux sûrs et protocole d'urgence.                    |
| Dépassement budgétaire              | Budget approuvé, réserve, contrats et dépenses conditionnées à la trésorerie.                         |
| Dépendance aux plateformes sociales | Ne pas dépendre exclusivement de TikTok; maintenir un canal propriétaire et un calendrier alternatif. |
| Limites PWA                         | Détection de capacités et parcours de repli; application mobile ultérieure.                           |
| Données personnelles                | Minimisation, contrôle d'accès, sécurité, durées de conservation et conformité juridique.             |

Avant lancement, faire vérifier par des professionnels compétents au Cameroun les règles applicables aux abonnements, concours et récompenses, paiements, fiscalité, données personnelles, droit à l'image, contrats d'influenceurs, voyages et événements. Ce cahier des charges ne remplace pas un avis juridique.

# 23\. FEUILLE DE ROUTE DE RÉALISATION

| **Phase**            | **Livrables**                                                                      | **Condition de sortie**                        |
| -------------------- | ---------------------------------------------------------------------------------- | ---------------------------------------------- |
| 0 — Cadrage final    | Cahier des charges, règles, maquettes, modèle économique, contrats types.          | Règles métier et parcours approuvés.           |
| 1 — Socle            | PWA publique, comptes, OTP, profils, rôles et back-office initial.                 | Recette inscription et sécurité.               |
| 2 — Paiements        | Offres, commandes, CamPay/Maviance, registre et remboursements.                    | Tests réels de paiement et rapprochement.      |
| 3 — Matching         | Questionnaires, moteur de compatibilité, acceptation mutuelle et formation couple. | Tests de matching et cas limites.              |
| 4 — Espace couple    | Chat, médias, notifications, blocage et signalement.                               | Tests confidentialité et réseau instable.      |
| 5 — Compétitions     | Défis, XP, PCH, PCS, divisions, classements et qualification.                      | Simulation complète d'une saison.              |
| 6 — Lives et cadeaux | Sélection, votes, cadeaux, commissions et tableaux de bord.                        | Tests anti-fraude et finance.                  |
| 7 — Finale           | Gestion des finalistes, jury, votes, production et budgets.                        | Financement, contrats, sécurité et répétition. |
| 8 — Lancement        | Audit, tests charge, support, monitoring et déploiement progressif.                | Validation de recette et plan de secours.      |
| 9 — Mobile           | Applications Android/iOS réutilisant le backend.                                   | Budget et priorisation validés.                |

## 23.1 Livrables attendus des prestataires

  - Code source et dépôt versionné appartenant au projet selon contrat.

  - Documentation d'architecture et API.

  - Schéma de base de données et migrations.

  - Maquettes et design system.

  - Tests automatisés et rapports de recette.

  - Procédures de déploiement et sauvegarde.

  - Documentation d'administration et de support.

  - Inventaire des services tiers, coûts, clés et contrats.

  - Plan de transfert de compétences et réversibilité.

# ANNEXE A — PARAMÈTRES DE RÉFÉRENCE VALIDÉS

| **Sujet**                 | **Règle de référence**                                                             |
| ------------------------- | ---------------------------------------------------------------------------------- |
| PWA                       | Lancement en PWA, application mobile après financement.                            |
| Âge                       | 18 à 30 ans.                                                                       |
| Matching                  | Compatibilité cible 90 %, acceptation mutuelle.                                    |
| Abonnements               | 2 500 célibataire; 5 000 couple; 10 000 VIP par mois.                              |
| Défis                     | Défi officiel tous les deux jours; tournoi chaque semaine.                         |
| Points                    | XP permanents; PCH hebdomadaires; PCS saisonniers.                                 |
| Divisions                 | Bronze, Argent, Or; cycle de deux semaines.                                        |
| Promotion / relégation    | Top 20 % / derniers 10 % avec au moins trois défis.                                |
| Défi principal            | Coefficient ×2.                                                                    |
| Bonus victoire tournoi    | 100 PCH et 150 XP par partenaire.                                                  |
| Live                      | Six couples; dix minutes maximum chacun; durée cible 1 h 35.                       |
| Éligibilité live          | Au moins trois défis officiels terminés dans la semaine.                           |
| Finale                    | Dix couples, sept jours, Douala.                                                   |
| Jury / public             | 60 % / 40 %.                                                                       |
| Départage                 | Défis principaux, victoires, objectifs, tournoi, participation, défi de départage. |
| Influenceurs              | 150 XP au filleul; commission 15/18/20 % selon palier.                             |
| Cadeaux                   | Cœur 100; Rose 250; Diamant 1 000 FCFA.                                            |
| Répartition cadeaux       | 70 % plateforme, 20 % production, 10 % fonds d'expériences, sur net distribuable.  |
| Remboursement célibataire | Crédit non consommé après 30 jours : remboursement selon règles précisées.         |
| Sécurité                  | OTP, âge, vérification renforcée, signalement, blocage et modération.              |

# ANNEXE B — FORMULES

  - XP individuel = somme des XP validés pour les événements auxquels l'utilisateur a participé.

  - PCH d'un défi normal = participation (5) + objectif réussi (10) + victoire (15), éléments cumulables.

  - PCH d'un défi principal = PCH du défi normal × 2.

  - Score défi individuel du couple = (score A + score B) ÷ 2.

  - PCS du couple = somme des points compétitifs de saison validés, sans double comptage.

  - Score finale = (jury × 0,60) + (public × 0,40), les deux scores étant normalisés sur 100.

  - Commission influenceur = montant éligible payé × taux du palier applicable.

  - Net distribuable cadeaux = encaissements cadeaux confirmés − remboursements − taxes applicables − frais prestataire.

  - Allocation plateforme = net distribuable × 70 %.

  - Allocation production = net distribuable × 20 %.

  - Fonds expériences = net distribuable × 10 %.

  - Seuil de rentabilité en abonnements = coûts fixes mensuels ÷ contribution nette moyenne par abonnement.

# ANNEXE C — GLOSSAIRE

| **Terme**        | **Définition**                                                                   |
| ---------------- | -------------------------------------------------------------------------------- |
| PWA              | Progressive Web App : application web installable depuis un navigateur.          |
| OTP              | Code à usage unique servant à vérifier un numéro ou une connexion.               |
| XP               | Points d'expérience individuels et permanents.                                   |
| PCH              | Points compétitifs hebdomadaires.                                                |
| PCS              | Points compétitifs cumulés sur une saison.                                       |
| Webhook          | Notification serveur à serveur envoyée par un prestataire.                       |
| Idempotence      | Garantie qu'une même opération répétée ne produit pas plusieurs effets.          |
| Net distribuable | Montant restant après déductions prévues avant répartition.                      |
| Recette          | Ensemble des tests qui démontrent que le produit respecte le cahier des charges. |

# VALIDATION DU DOCUMENT

Cette version 3.0 consolide les décisions du porteur de projet et fixe des règles opérationnelles de référence. Les intégrations de paiement, obligations légales, contrats, budgets de production et coûts fournisseurs doivent être confirmés avant engagement financier ou ouverture au public.

|  |  |
|  |  |
|  |  |
|  |  |
|  |  |
|  |  |
