# VIENNOISE.CA — Deployment record

Mise à jour : 10 décembre 2026.

## État : aucun déploiement de production prouvé

- https://viennoise.ca/ affiche toujours « Notre nouveau site arrive bientôt » et un lien ON2GO.
- PR #1 ouverte et en brouillon; code applicatif sur taktak/clone-pppmtl-site, SHA vérifié c435f55a5325f0bd5944a6d5ad05ad2617d327af.
- La branche main ne contient pas l’application. Aucune fusion n’a eu lieu.
- CI #16 (48660025272) réussie; cela ne signifie pas que le site est déployé.
- Dernier relevé live : /menu, /order, /contact, /healthz, /sitemap.xml et /robots.txt signalés 404.

## Hébergement — faits et limites

Les notes historiques mentionnent Mochahost/cPanel. L’accès cPanel/2FA autorisé, le sous-domaine de staging, le runtime Node, l’état du SSL et l’accès rollback ne sont pas confirmés. Aucune cible de production Coolify propre à Viennoise n’est confirmée.

Le dépôt comporte un workflow optionnel deploy-coolify.yml. Le job dépend d’une variable explicite et d’un push CI réussi vers main; un run de pull request ne déploie pas. Ne pas activer ce chemin avant d’avoir prouvé que l’application Coolify, le domaine, les variables et le rollback appartiennent à Viennoise. Ne pas afficher ni lire des valeurs secrètes.

## Séquence réversible requise

1. Matt/opérateur identifie l’hôte exact et autorise l’accès par le canal sécurisé de l’hébergeur.
2. Vérifier staging, runtime Node, DNS, SSL, document root, noms de variables, PostgreSQL durable et sauvegardes.
3. Sauvegarder la page d’attente et la configuration; documenter la restauration.
4. Déployer le SHA CI-validé en staging. Tester accueil, /menu, /order, /contact, /healthz, sitemap, robots, métadonnées, images, FR/EN et mobile.
5. Tester panier/caisse en sandbox ou dry-run; confirmer absence de débit/commande réelle, la durabilité PostgreSQL et le traitement du webhook.
6. Après résolution Clover/adresse/prix et autorisation finale de Matt, basculer le domaine par la méthode réversible de l’hébergeur.
7. Vérifier immédiatement le SHA/version servi, HTTPS, routes, sitemap/robots et bonne destination de commande. En cas d’échec, restaurer la page d’attente et signaler l’état réel.

Aucun accès cPanel/2FA, DNS, secret, paiement, achat, commande réelle, fusion ou déploiement production n’a été effectué dans cette relève.