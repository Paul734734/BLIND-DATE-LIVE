# Roadmap BLIND DATE LIVE

Cette roadmap suit les phases 0 à 9 du cahier des charges. Chaque phase doit être découpée en changements relisibles, testée selon son périmètre, documentée et livrée avant d’ouvrir la phase suivante. Les dépendances externes ne sont déclarées actives qu’après vérification contractuelle et technique.

| Phase                                    | Livrables                                                                                                                                                                  | Critères de sortie                                                                                                                                   |
| ---------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| 0 — Audit et cadrage                     | Inventaire du dépôt et des assets ; comparaison des références ; architecture ; risques ; état de réalisation ; roadmap.                                                   | DOCX V3 comparé au Markdown ; décision de référence confirmée ; sources et état Git documentés.                                                      |
| 1 — Socle technique et identité visuelle | Structure web/API, configuration, migrations initiales, CI ; design system ; landing fidèle ; navigation responsive ; identité OTP, profils, rôles et back-office initial. | Tests de rendu et responsive aux largeurs cibles ; parcours public et auth fonctionnels ; API et migrations vérifiées ; sécurité des routes de base. |
| 2 — Paiements                            | Offres, commandes, CamPay/Maviance derrière adaptateurs, webhooks, idempotence, événements de paiement, registre financier et remboursements.                              | Scénarios d’échec/répétition/montant/devise vérifiés ; sandbox officielle si disponible ; aucune activation depuis le navigateur.                    |
| 3 — Matching                             | Questionnaires privés, compatibilité déterministe/versionnée, sélection et propositions, acceptation/refus réciproques, crédits célibataires.                              | Tests de seuils, exclusions, concurrence et données privées ; un seul matching actif cohérent par utilisateur.                                       |
| 4 — Espace couple                        | Profil couple, durée et éligibilité, chat, médias, WebSocket, notifications, blocage, signalement et dissolution.                                                          | Confidentialité inter-comptes testée ; reconnexion et archivage ; dissolution coupe les nouveaux messages et points compétitifs.                     |
| 5 — Compétitions                         | Défis et barèmes versionnés, ledger XP/PCH/PCS, classements, divisions, tournois, départages, qualifications et sélection live.                                            | Recettes REC-04 à REC-11 et simulation de saison ; aucun avantage VIP dans la compétition générale.                                                  |
| 6 — Lives et cadeaux                     | Lives, votes anti-fraude, scrutins gelés, cadeaux, ventilation financière, influenceurs et commissions.                                                                    | Recette doublons/anti-fraude ; cadeaux sans points/votes ; calculs sur net distribuable et transactions audités.                                     |
| 7 — Finale                               | Gestion des dix couples, jury, vote public, normalisation 60/40, sécurité, budgets, récompenses et historique.                                                             | Répétition opérationnelle ; fonds engagés disponibles ; consentements et résultats vérifiables.                                                      |
| 8 — Audit final et lancement             | Tests fonctionnels, sécurité et charge ; performance ; monitoring ; sauvegardes/restauration ; documentation et déploiement.                                               | Recette approuvée ; restauration éprouvée ; aucune clé de test ni intégration financière non validée en production.                                  |
| 9 — Préparation mobile                   | Contrats API documentés, composants/règles partagés et plan natif Android/iOS.                                                                                             | Décision budget/priorité ; les clients natifs réutilisent backend et règles métier sans déplacer la source de vérité.                                |

## Découpage opérationnel de la phase 1

1. Confirmer le cahier des charges et les assets validés.
2. Unifier les tokens et composants à partir de la maquette ; intégrer les écrans selon les tailles cibles 320 à 1920 px.
3. Finir la landing (navigation, concept, matching, jeux, lives, présentateurs, classements, offres, FAQ, témoignages, contact, inscription/connexion) sans métriques fictives ni ancres mortes.
4. Installer l'ossature API NestJS, les contrôles de configuration, health checks, PostgreSQL, migrations et tests de migration.
5. Construire OTP fournisseur abstrait, sessions, âge, profils, consentements, rôles et contrôle d'accès.
6. Construire les écrans PWA d'authentification et d'onboarding, puis les profils et questionnaires privés.
7. Établir les premières interfaces admin, audit et support sur données réelles API.
8. Vérifier la PWA, l'offline et les états réseau sans valider localement des opérations financières ou des scores.

## Gouvernance des changements

- Toute modification d'un tarif, barème, coefficient, délai, critère d'éligibilité, départage ou allocation est une décision versionnée, accompagnée de tests et d'une validation produit.
- Aucun identifiant fournisseur, contrat, diffusion TikTok, capacité de remboursement ou disponibilité SMS n'est présumé.
- Les tests et builds doivent être réellement exécutés ; leurs résultats et limites sont consignés dans `IMPLEMENTATION_STATUS.md`.
- Les éléments de travail locaux non suivis doivent être examinés avant toute intégration ou suppression.
