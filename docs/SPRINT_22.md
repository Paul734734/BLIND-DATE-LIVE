# Sprint 22 — Moteur de matching et propositions réciproques

## Référence fonctionnelle

Cahier des charges §6 :

- Score de compatibilité sur 100 %.
- Seuil cible de proposition : 90 %.
- Respect des critères d'exclusion explicites.
- Proposition soumise à l'accord des deux membres.
- Refus sans pénalité.
- Une personne ne doit pas être réservée dans plusieurs propositions simultanées.
- Les informations d'identification ne sont révélées qu'après accord mutuel.

## Calcul déterministe versionné

- La Direction ou le Super Admin configure une version de pondérations par catégorie.
- La somme des pondérations doit être égale à 100.
- Le seuil est fixé à 90 conformément au cahier des charges.
- Choix unique et booléen : 100 si identiques, 0 sinon.
- Choix multiples : indice de Jaccard.
- Échelle numérique : proximité linéaire entre minimum et maximum.
- Texte libre : non scoré automatiquement.
- Les catégories sans réponse comparable sont exclues du dénominateur ; les autres pondérations sont renormalisées.
- Aucun score n'est calculé sans réponse comparable.

## Livré

- Modèles PostgreSQL pour versions de scoring, propositions, réservations de matching et couples.
- Une seule version de scoring publiée à la fois ; versions précédentes archivées.
- API d'administration réservée à Direction et Super Admin : créer, publier, lister les pondérations et lancer un cycle.
- Calcul déterministe 0–100 et seuil strict de 90.
- Respect des exclusions explicites via `excludedUserIds` dans les préférences privées.
- Sélection gloutonne ordonnée par score pour ne réserver chaque membre qu'une seule fois par cycle.
- Réservation unique en base pour empêcher les propositions simultanées à plusieurs personnes.
- Acceptation ou refus individuel, sans pénalité.
- Couple formé uniquement après les deux acceptations, dans une transaction.
- Identité de l'autre membre masquée avant acceptation mutuelle.
- Écran Matching affichant le score, les actions accepter/refuser et le couple après formation.
- Tests unitaires des formules et tests HTTP du cycle, des exclusions et des acceptations réciproques.

## Gouvernance

- Aucune pondération métier n'est publiée par défaut : la Direction doit configurer et publier le modèle.
- Aucun modèle IA n'est utilisé pour décider d'une compatibilité.
- Aucun matching automatique n'est lancé tant qu'un modèle de scoring et un questionnaire sont publiés.
- Le cycle est déclenché par l'API d'administration ; aucun cron n'est activé.
- Une paire rejetée ne peut pas être reproposée avec la même version de scoring ; une nouvelle version crée une nouvelle base d'évaluation.
- Le refus ne crée ni pénalité ni cooldown.

## Limites et suite

- Les événements, abonnements, chat, cadeaux et activités du couple restent dans leurs sprints dédiés.
- La dissolution du couple et la libération des réservations seront livrées avec les règles de vie du couple.
- Les notifications de nouvelle proposition et de réponse réciproque restent à connecter au système push.
- L'interface visuelle du back-office de pondération n'est pas encore livrée ; l'API d'administration est prête.

## Critères de sortie

- [ ] Migration validée sur PostgreSQL vierge.
- [ ] Prisma generate/validate, typecheck, tests et build backend réussis.
- [ ] Tests frontend, lint, format et build réussis.
- [ ] Vérification des parcours de proposition sur deux comptes réels de test.
- [ ] Vérification de l'absence de fuite d'identité avant accord mutuel.
