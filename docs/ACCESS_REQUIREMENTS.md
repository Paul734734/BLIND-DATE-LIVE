# Accès et éléments à préparer pour les intégrations

Aucun secret ne doit être envoyé dans une conversation. Les clés seront ajoutées au moment utile dans les secrets GitHub Actions et les variables d'environnement de l'hébergeur.

## 1. SMS et OTP — à préparer pour le sprint fournisseur

Décision à prendre : choisir un prestataire qui dessert réellement le Cameroun et permet l'envoi transactionnel OTP vers MTN et Orange.

À obtenir auprès du prestataire choisi :

- Compte professionnel vérifié et documentation API officielle.
- Identifiants sandbox/test et, plus tard, identifiants production.
- Sender ID ou nom d'expéditeur approuvé, si requis.
- Tarifs, couverture opérateurs, délais, quotas et règles anti-fraude.
- Procédure de passage sandbox → production.

Ne pas acheter de crédits avant d'avoir comparé la couverture, les prix et les conditions.

## 2. Paiements Mobile Money — CamPay et Maviance

Pour chaque prestataire retenu :

- Compte marchand et dossier KYC de l'entreprise.
- Accès sandbox, identifiant marchand et clés API de test.
- Documentation officielle des signatures/webhooks et procédure de vérification serveur.
- Liste des opérateurs et moyens de paiement pris en charge.
- Frais, délais de règlement, règles de remboursement et coordonnées de règlement.
- URL HTTPS de callback à enregistrer chez le prestataire.

Documents d'entreprise généralement demandés par les prestataires : justificatifs d'immatriculation et d'identification fiscale, identité du représentant légal et coordonnées bancaires. La liste exacte dépendra du contrat du prestataire.

## 3. Stockage privé des photos, vocaux et médias

Choisir un stockage objet compatible S3 (par exemple Cloudflare R2 ou AWS S3), puis préparer :

- Compte projet, bucket privé, région et endpoint.
- Access key et secret key dédiés à l'application.
- Quotas, règles de rétention/suppression et configuration CORS.
- Aucun accès public direct aux médias privés ; l'API délivrera des URL signées temporaires.

## 4. Notifications push

Créer un projet Firebase et préparer :

- Configuration de l'application Web.
- Clés Web Push/VAPID.
- Compte de service serveur pour l'envoi FCM, conservé comme secret.
- Domaines autorisés et politique de notification.

## 5. Hébergement et domaine de production

À décider avant le déploiement :

- Nom de domaine et accès DNS.
- Hébergement HTTPS pour le frontend et l'API.
- PostgreSQL managé avec sauvegardes/restauration.
- Redis managé si les files et traitements asynchrones sont activés.
- Variables d'environnement et secrets distincts pour staging et production.
- Politique de sauvegarde, région d'hébergement, RPO/RTO et supervision.

## 6. Lives, influenceurs et opérations

À préparer avant la phase Lives :

- Compte TikTok officiel de la marque et liens de diffusion des événements.
- Autorisations d'image/voix et consentements des participants.
- Contrats et règles de commission des influenceurs.
- Procédure de versement des commissions et justificatifs de rapprochement.

## 7. Conformité et documents produit

Avant ouverture au public :

- Conditions générales et politique de confidentialité finalisées.
- Politique de conservation, suppression et export des données.
- Règles publiques des compétitions, votes, cadeaux et remboursements.
- Procédures de signalement, blocage, modération et recours.
- Vérification juridique des obligations camerounaises applicables.

## Ce qui est nécessaire maintenant

Aucun compte externe n'est nécessaire pour continuer le développement local des écrans et des règles métier. Le premier choix à faire au moment du branchement réel sera le fournisseur SMS ; les accès CamPay/Maviance seront demandés avant le sprint paiements. Les secrets seront intégrés directement dans les environnements sécurisés, jamais dans le dépôt Git.
