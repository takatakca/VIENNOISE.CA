# VIENNOISE.CA — Task queue

Mise à jour : 10 décembre 2026. Périmètre : takatakca/VIENNOISE.CA uniquement.

## Décisions Matt / opérateur marchand

1. Contrôler avec l’opérateur l’application de R-60 au marchand On2GO.CA partagé, dont [la vitrine officielle](https://www.clover.com/online-ordering/6280) affiche encore le 6284 au lieu du 6280. Ne pas renommer les identifiants internes. Le routage de Saint-Léonard doit être prouvé séparément.
2. Corriger avec l’opérateur le supplément partagé des entiers après contrôle des quatre saveurs actives. Consulter [le relevé](VIENNOISE-VISUELS-PRIX.md). Après rapprochement, actualiser le snapshot et vérifier en préproduction le retour du choix entier à 60,00 $.
3. Le titre « Desserts (17) » du catalogue v3 couvre 16 fiches réelles dont deux formats. Confirmer la sélection éventuelle des quatre autres produits (cheesecakes Oreo et Fraise, crêpe, gaufre). Aucun article entier distinct et aucun Chocolat Chips à ajouter.
4. [Tarifs web](DECISIONS.md) confirmés pour le ramassage et la livraison. Valider en préproduction les extras au montant fixe, les frais et les zones de livraison. Ne modifier ni les prix du comptoir ni les plateformes depuis ce dépôt.
5. L’offre Too Good To Go est identifiée. Vérifier dans l’application une éventuelle fiche propre à la marque avant de publier un lien direct. Les liens actuels ciblent les applications officielles.
6. Confirmer l’existence et les règles de fidélité. Laisser /rewards protégé d’ici là.
7. Adresses et heures de marque confirmées. Vérifier séparément chaque caisse et ses canaux.
8. Conserver la section « Même cuisine » comme demandé. Pour les gâteaux sur mesure, confirmer la capacité et les détails de chaque demande par téléphone.
9. Confirmer les heures et la disponibilité Uber Eats NDG dans le compte marchand.
10. Si Interac est voulu, fournir les informations du créancier vérifiées et terminer l’intégration BMO par voie sécurisée. Le code n’utilise plus de nom PPP par défaut.

### Points à confirmer pour Gâteaux Montréal le 10 décembre

- **Livraison sur le site** — [La configuration](../src/config/delivery.ts) applique 5 $ à douze secteurs postaux de NDG, selon une décision prise pour PPP. Obtenir la confirmation de la zone, des frais et du canal de prix propres à Viennoise avant toute activation réelle. Aucun changement de tarif dans cette reprise.
- **Heures des cuisines** — [ON2GO](https://on2go.ca/restaurants/gateaux-montreal/) indique 16 h à 3 h à NDG et 9 h à 21 h à Saint-Léonard. Les fiches Uber affichent [16 h 30 à 3 h 15 à NDG](https://www.ubereats.com/ca-fr/store/gateaux-montreal-ndg/wg1V8WYaVtax2715JCO3dw) et [11 h à 23 h à Saint-Léonard](https://www.ubereats.com/ca-fr/store/gateaux-montreal-saint-leonard/1OAMUJcfXrSvotSCMfmKSA). Vérifier séparément les horaires publics, les horaires de livraison et le routage de chaque caisse.
- **Prix du Gâteau Oréo** — Les dix prix de pointes de la PR concordent avec le maître v3. Neuf concordent avec ON2GO. L’article `9PZ89C9Y5VJA0` vaut 7,99 $ au comptoir dans le maître et dans la PR. Le prix du [fichier de référence de Food Hub](https://github.com/takatakca/foodhubca/blob/62508bb3a0d2a5d044a52cc61652af6068daae5a/data/public/directory-seed.json) et de la vitrine ON2GO est de 8,00 $. Contrôler la source active de l’annuaire et la correspondance avec O’Crêpe avant toute correction partagée. Le prix de plateforme indiqué pour ce gâteau est de 9,60 $. Le cheesecake Oreo est un autre article.

## Accès et déploiement

11. Vérifier dans Coolify le miroir partagé static-sites, les hôtes exacts et la cible Nitro dédiée de préproduction. Vérifier runtime Node, DNS, SSL, document root, variables et rollback. Aucun secret ne doit être partagé dans le chat ou commité.
12. Identifier un staging pour essais sans débit réel. Valider affichage prix/produits, panier, PostgreSQL durable, session Clover et webhook signé en sandbox/dry-run uniquement.
13. Une fois les décisions résolues : sauvegarder la page d’attente et la configuration, déployer le SHA CI-validé en staging, tester routes/liens, puis publier de manière réversible avec autorisation de Matt et confirmer le SHA réellement servi.

## Réalisé sur la branche

- Logo officiel et dix visuels intégrés.
- Recherche/menu limités aux dix produits de marque.
- Parcours local et accessibilité consignés dans AGENT_HANDOFF.md.
- CI #16 verte sur c435f55a5325f0bd5944a6d5ad05ad2617d327af, dont PostgreSQL/isolation.
- Benchmark Mlles Gâteaux consigné dans COMPETITOR-MLLES-GATEAUX.md.

Aucun point n’autorise l’achat, le paiement, les commandes réelles, la modification de comptes marchands externes ou l’envoi d’un courriel.