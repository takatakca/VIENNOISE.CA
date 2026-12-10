# VIENNOISE.CA — Task queue

Mise à jour : 10 décembre 2026. Périmètre : takatakca/VIENNOISE.CA uniquement.

## Décisions Matt / opérateur marchand

1. Identifier la fiche Clover Gâteaux Montréal correspondant au 6280 avenue Somerled. La vitrine publique affiche 6284. Confirmer le point de vente et l’URL officielle.
2. Réconcilier les cheesecakes entiers Amaretto (CN917JJCM514Y) et Pistache (6JV0JDXBMS79A) : calcul Clover 66,58 $, catalogue maître v3 60,00 $. Aucun changement de prix sans validation.
3. Confirmer les ajouts à faire parmi les 17 lignes Desserts du maître v3, au-delà des dix produits actuels.
4. Confirmer les prix par canal : prix de base Clover, multiplicateurs ramassage/livraison, DUO/TRIO/COMBO.
5. Fournir le texte officiel de l’offre, les conditions et dates FR/EN. Laisser /offers protégé d’ici là.
6. Confirmer l’existence et les règles de fidélité. Laisser /rewards protégé d’ici là.
7. Confirmer l’adresse publique et les cuisines à afficher sur le site et les données structurées.
8. Décider si la section « Même cuisine » peut identifier PPP et les autres marques.
9. Confirmer les heures et la disponibilité Uber Eats NDG dans le compte marchand.
10. Si Interac est voulu, fournir les informations du créancier vérifiées et terminer l’intégration BMO par voie sécurisée. Le code n’utilise plus de nom PPP par défaut.

## Accès et déploiement

11. Fournir l’accès sécurisé autorisé à Mochahost/cPanel ou identifier la cible précise de staging/production. Vérifier runtime Node, DNS, SSL, document root, variables et rollback. Aucun secret ne doit être partagé dans le chat ou commité.
12. Identifier un staging pour essais sans débit réel. Valider affichage prix/produits, panier, PostgreSQL durable, session Clover et webhook signé en sandbox/dry-run uniquement.
13. Une fois les décisions résolues : sauvegarder la page d’attente et la configuration, déployer le SHA CI-validé en staging, tester routes/liens, puis publier de manière réversible avec autorisation de Matt et confirmer le SHA réellement servi.

## Réalisé sur la branche

- Logo officiel et dix visuels intégrés.
- Recherche/menu limités aux dix produits de marque.
- Parcours local et accessibilité consignés dans AGENT_HANDOFF.md.
- CI #16 verte sur c435f55a5325f0bd5944a6d5ad05ad2617d327af, dont PostgreSQL/isolation.
- Benchmark Mlles Gâteaux consigné dans COMPETITOR-MLLES-GATEAUX.md.

Aucun point n’autorise l’achat, le paiement, les commandes réelles, la modification de comptes marchands externes ou l’envoi d’un courriel.