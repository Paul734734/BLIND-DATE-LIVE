# Sprint 21 — Questionnaire adaptatif et versionné

## Référence fonctionnelle

Cahier des charges §6 :

- Les questions couvrent personnalité, valeurs, intérêts, habitudes, communication, attentes relationnelles, projets et préférences.
- Le questionnaire peut adapter les questions suivantes selon les réponses précédentes.
- Le score de compatibilité est compris entre 0 et 100 %, avec un seuil cible de proposition de 90 %.
- Les préférences et critères d'exclusion explicites doivent être respectés.
- Les réponses sensibles ne sont pas exposées publiquement et ne sont pas envoyées à un service tiers sans garanties et information appropriées.

## Livré

- Modèles Prisma pour versions de questionnaire et réponses privées.
- Versions immuables après publication, statut brouillon/publié/archivé et une seule version publiée à la fois.
- Interface d'administration réservée à Direction et Super Admin pour créer, modifier et publier une version.
- Types de questions : texte, choix unique, choix multiples, booléen et échelle.
- Catégories alignées sur le cahier des charges : personnalité, valeurs, intérêts, habitudes, communication, attentes relationnelles, projets et préférences.
- Conditions adaptatives basées sur une réponse précédente.
- Validation serveur des IDs, options, types, réponses obligatoires, conditions et taille des données.
- Sauvegarde de progression et validation finale d'une soumission.
- Une soumission terminée est verrouillée pour sa version ; une nouvelle version permet un nouveau questionnaire.
- API membre privée et écran PWA Matching raccordé à l'API.
- Tests HTTP de visibilité conditionnelle, champs obligatoires, finalisation, verrouillage et contrôle des rôles.

## Confidentialité et gouvernance

- Les réponses ne sont accessibles qu'à leur propriétaire et aux rôles explicitement autorisés dans les futurs outils métier.
- Les journaux d'audit ne contiennent ni le texte des réponses ni les valeurs privées.
- Aucun modèle d'IA externe n'est appelé.
- Le système n'invente pas une banque de questions définitive : les questions concrètes sont créées et publiées par la Direction dans le back-office.
- La version, le contenu et les réponses restent traçables.

## Limites et suite

- Le score de compatibilité 0–100, les pondérations, exclusions, propositions, acceptations réciproques et refus restent dans le sprint moteur de matching.
- Aucune proposition n'est générée automatiquement à ce stade.
- Les critères stockés dans MatchingPreference devront être reliés au moteur après validation de leur schéma métier.
- La banque officielle de questions devra être renseignée par la Direction avant le lancement du matching.

## Critères de sortie

- [ ] Migration validée et appliquée sur PostgreSQL vierge.
- [ ] TypeScript, lint, tests et build backend réussis.
- [ ] Tests HTTP questionnaire et RBAC réussis.
- [ ] Frontend formaté, typé, testé et buildé.
- [ ] Vérification responsive et accessibilité sur les tailles cibles.
