# Intégrations externes — éléments à fournir avant activation

Ne jamais envoyer de mot de passe, code OTP, clé API ou secret marchand dans une conversation ou dans GitHub. Les secrets seront saisis dans le gestionnaire de secrets de l'hébergeur.

## SMS / OTP

À décider et fournir : fournisseur SMS retenu pour le Cameroun, compte professionnel vérifié, Sender ID approuvé si nécessaire, documentation API officielle, URL sandbox et identifiants sandbox, opérateurs couverts, tarifs, quotas et contact support.

À intégrer par l'équipe : adaptateur du fournisseur, vérification des callbacks éventuels, tests de succès/échec/délai/doublon/quota, puis secrets en staging et production.

État : le flux OTP est préparé. Le mode console local affiche le code uniquement dans le terminal et est interdit en production. Aucun SMS réel n'est envoyé.

## Paiements Mobile Money — CamPay et/ou Maviance

À décider et fournir : prestataire retenu en premier, entité juridique porteuse du compte marchand, justificatifs KYC, identifiants sandbox, documentation API versionnée, URL sandbox, opérateurs/devise autorisés, authentification des webhooks, frais, règlements, plafonds, annulations, remboursements et contact support.

À intégrer par l'équipe : création de commande serveur, adaptateur prestataire, webhook authentifié, idempotence, registre financier append-only, rapprochement et tests sandbox (succès, refus, timeout, doublon, montant/devise erronés, remboursement). Aucun abonnement ne sera activé sur la seule base du navigateur.

État : aucun prestataire de paiement n'est connecté et aucune transaction n'est présentée comme réelle.

## Hébergement et domaine

À fournir : domaine final et accès DNS, hébergeur API/PostgreSQL/Redis, région d'hébergement, URLs HTTPS PWA/API, gestionnaire de secrets, sauvegardes, rétention et objectifs RPO/RTO.

## Stockage des médias

À décider : fournisseur S3 compatible, région et bucket privé, clés limitées, quotas, politique de cycle de vie et coûts. L'équipe implémentera les URL signées, validation MIME/taille, contrôle d'accès et suppression.

## Notifications push

À fournir : domaine HTTPS, compte développeur/projet, choix de solution push web et clés VAPID ou équivalent, politique de consentement.

## Validation produit et juridique

À valider : CGU et politique de confidentialité définitives, modération et recours, durées de conservation, suppression de compte, vérification renforcée avant événements physiques, règles camerounaises applicables aux concours/votes/cadeaux/remboursements/commissions/fiscalité, contact support officiel.

## Transmission sécurisée

Ne jamais transmettre de secrets dans le chat, par email non sécurisé, ticket public ou commit. Après choix du fournisseur, l'équipe donnera les noms exacts des variables à renseigner dans le gestionnaire de secrets. Les clés de production ne seront demandées qu'après validation du sandbox.
