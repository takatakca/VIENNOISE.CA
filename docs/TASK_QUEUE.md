# VIENNOISE.CA — Task queue

Mise à jour : 10 décembre 2026. Périmètre : takatakca/VIENNOISE.CA uniquement.

## Décisions Matt / opérateur marchand

1. Contrôler avec l’opérateur l’application de R-60 au marchand On2GO.CA partagé, dont [la vitrine officielle](https://www.clover.com/online-ordering/6280) affiche encore le 6284 au lieu du 6280. Ne pas renommer les identifiants internes. Le routage de Saint-Léonard doit être prouvé séparément.
2. Corriger avec l’opérateur le supplément partagé des entiers après contrôle des quatre saveurs actives. Consulter [le relevé](VIENNOISE-VISUELS-PRIX.md). Après rapprochement, actualiser le snapshot et vérifier en préproduction le retour du choix entier à 60,00 $.
3. Le titre « Desserts (17) » du catalogue v3 couvre 16 fiches réelles dont deux formats. Confirmer la sélection éventuelle des quatre autres produits (cheesecakes Oreo et Fraise, crêpe, gaufre). Aucun article entier distinct et aucun Chocolat Chips à ajouter.
4. Le tarif de succursale du catalogue v3 est établi. Confirmer l’application des tarifs de plateforme aux différents canaux du site avant de les utiliser. Aucun trio ou combo sur ces desserts.
5. Fournir le texte officiel de l’offre, les conditions et dates FR/EN. Laisser /offers protégé d’ici là.
6. Confirmer l’existence et les règles de fidélité. Laisser /rewards protégé d’ici là.
7. Confirmer l’adresse publique et les cuisines à afficher sur le site et les données structurées.
8. Décider si la section « Même cuisine » peut identifier PPP et les autres marques.
9. Confirmer les heures et la disponibilité Uber Eats NDG dans le compte marchand.
10. Si Interac est voulu, fournir les informations du créancier vérifiées et terminer l’intégration BMO par voie sécurisée. Le code n’utilise plus de nom PPP par défaut.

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