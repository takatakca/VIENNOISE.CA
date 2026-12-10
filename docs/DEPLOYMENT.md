# VIENNOISE.CA — Deployment record

## Gâteaux Montréal et Viennoise · 10 décembre 2026 · accès de production

Les deux hôtes [viennoise.ca](https://viennoise.ca/) et [www.viennoise.ca](https://www.viennoise.ca/) répondent 200 sur la page d’attente avec `noindex, follow`. Le lien mène à [ON2GO](https://on2go.ca/restaurants/gateaux-montreal/). Les deux réponses à `/healthz` sont 404. Les six autres codes 404 ci-dessous proviennent du contrôle de 17 h 57. Ils n’ont pas été reconfirmés pendant ce passage. Les deux onglets de la console indiquaient une connexion requise. Leur ouverture a expiré. Aucune ressource, sauvegarde ni version en service n’a pu être attestée dans le panneau.

### Vérification de la cible et retour arrière

1. Dans la console autorisée, relever séparément pour chaque hôte la ressource, la source, la dernière image fonctionnelle et la règle de routage. Vérifier si le miroir partagé `static-sites` détient encore ces noms. Sauvegarder les règles et le contenu existants. Ne pas remplacer le miroir partagé.
2. En préproduction isolée, utiliser le [Dockerfile du dépôt](../Dockerfile) et transmettre le SHA du code construit dans l’argument de construction `SOURCE_COMMIT`. L’image Node écoute sur le port 3000. Vérifier `/healthz` avant de rattacher les domaines. La révision de fusion temporaire en CI est distincte de celle de la PR.
3. Garder la base de test et la base opérationnelle séparées. Le [guide PostgreSQL](DB_ROLLOUT.md) précise les migrations, le rôle limité et le locataire. Pour les essais, utiliser des services simulés ou des comptes de test sans débit, sans courriel, sans SMS, sans impression ni livreur réel. Vérifier le refus des paniers hors carte, une reprise après redémarrage et la seconde présentation du même webhook signé.
4. Pour la production, configurer `PUBLIC_SITE_URL=https://viennoise.ca`. Une navigation HTML sur www doit garder le chemin et les paramètres en basculant sur ce domaine avant la création du témoin de commande. Les contrôles de santé et les notifications des fournisseurs ne sont pas redirigés. La vérification du conteneur porte sur les deux hôtes simulés, y compris cette redirection.
5. Après résolution des décisions marchandes et autorisation de bascule, transférer uniquement les deux hôtes. Exécuter `node scripts/verify-viennoise.mjs --live "$SHA_DEPLOYE"`. Vérifier aussi les deux langues, la continuité panier et reçu sur mobile et ordinateur et l’absence de contenu d’une autre marque. Si un contrôle échoue, rétablir les deux règles précédentes et revérifier chaque domaine.

## Contrôle du 10 décembre 2026 à 17 h 57 HNE

Les deux accueils HTTPS renvoient la même page ON2GO de 1 952 octets, avec `noindex, follow`. SHA-256 du HTML `8b19c3450b5d7e6097748f670348d44cafd6b30f2e746c2b98f40c1bc7326b3b`. Les routes /menu, /order, /checkout, /contact, /robots.txt, /sitemap.xml et /healthz sont en 404. Le sous-domaine www a également répondu 404 à /healthz. ON2GO a donné 503 puis 200 sur deux nouvelles lectures. La console Coolify a expiré. Aucune ressource active propre à Viennoise n’a été confirmée.

La vérification d’exploitation nº 32 du 28 novembre rattache historiquement le domaine à `static-sites`, un miroir figé à la construction. Vérifier les affectations actuelles et sauvegarder les règles par domaine ainsi que l’image avant tout changement. Une modification du contenu de l’ancien hébergement ne garantit pas une mise à jour du miroir. Préparer une application Nitro dédiée sans toucher aux autres marques. Conserver le rattachement précédent pour pouvoir le restaurer.

### Vérifier une version

- Construire depuis le dépôt avec `bun install --frozen-lockfile` puis `NITRO_PRESET=node-server bun run build`. En dehors de Git, fournir le SHA exact au build via SOURCE_COMMIT. Un SHA ajouté au démarrage ne modifie plus le résultat de /healthz. La commande `npm start` lance le serveur Node fourni par Nitro.
- Dans le dépôt construit, `node scripts/verify-viennoise.mjs` lance en local le serveur isolé, sans variables de paiement ni base de données, et contrôle le SHA, la marque et les routes. Le SHA du commit de fusion temporaire d’une PR en CI peut différer de sa tête. Pour la production, utiliser uniquement le SHA de la version effectivement publiée.
- Après bascule, exécuter `node scripts/verify-viennoise.mjs --live "$SHA_DEPLOYE"`. Ce contrôle effectue uniquement des lectures HTTPS de viennoise.ca et www.viennoise.ca. Il échoue actuellement dès /healthz. Vérifier ensuite les deux langues, les prix, les liens externes, la caisse sans débit et le retour arrière.
- Le déploiement optionnel utilise VIENNOISE_DEPLOY_VIA_ACTIONS, VIENNOISE_COOLIFY_APPLICATION_UUID et le secret VIENNOISE_COOLIFY_API_TOKEN. Aucune variable activée ici. Le workflow exige le dépôt Viennoise, main, les deux domaines dédiés et le même SHA sur les deux réponses publiques. Le nom historique « PPPMTL CI » est celui du workflow de test du dépôt. Ne pas réutiliser de configuration marchande ou d’hébergement PPP.

### Historique avant la vérification du miroir

---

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