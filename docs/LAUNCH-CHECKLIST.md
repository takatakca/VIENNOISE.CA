# VIENNOISE — liste de lancement (mise à jour 2026-12-10)

## Mise à jour du relevé — 10 décembre 2026

**Statut : NON FINALISÉ / NON LIVE.**

### Contrôles achevés sur la branche PR
- Logo officiel intégré à public/brand/la-viennoise.png; les dix références actuellement publiées ont leurs visuels correspondants.
- Recherche, panier, ramassage, navigation et métadonnées de la marque corrigés dans la PR.
- Parcours local et contrôles d’accessibilité consignés dans AGENT_HANDOFF.md; tests PostgreSQL couverts séparément en CI.
- GitHub Actions #16, run 48660025272 sur SHA c435f55a5325f0bd5944a6d5ad05ad2617d327af : SUCCESS pour qualité/build/lint/tests et PostgreSQL/isolation.
- Le domaine https://viennoise.ca/ sert encore « Notre nouveau site arrive bientôt » et un lien ON2GO. Les dernières vérifications de routes consignées rapportent 404. Aucune preuve du SHA de la PR en production.

### Blocages de lancement
1. Rapprocher l’adresse de comptoir 6280 de la marque et 6284 affichée par Clover; confirmer la fiche et l’URL officielles.
2. Arbitrer 66,58 $ Clover contre 60,00 $ maître v3 pour chacun des deux cheesecakes entiers.
3. Sélectionner les ajouts parmi les 17 lignes Desserts du maître; la carte actuelle n’en publie que dix.
4. Confirmer les règles de prix par canal et les promotions DUO/TRIO/COMBO.
5. Obtenir l’offre officielle et ses dates; confirmer oui/non les règles de fidélité.
6. Confirmer l’adresse commerciale, les cuisines à afficher et la section « Même cuisine ».
7. Confirmer/corriger dans le compte marchand les heures et la disponibilité Uber Eats NDG.
8. Obtenir la cible de préproduction et l’accès autorisé à l’hébergement, vérifier runtime, SSL, sauvegarde et rollback.

### Résolu depuis les anciens relevés
- Logo officiel intégré.
- Dix visuels des produits courants intégrés.
- Défaut PPP du nom de créancier BMO retiré; configuration explicite requise.
- CI de la tête courante verte au run #16.

**Ne pas annoncer 100 %** tant que les décisions marchandes, la cible d’hébergement, le déploiement réversible et la preuve live avec routes et commande sans débit réel ne sont pas établis.

---

Signé Taktak (Claude). Statut : **NON FINALISÉ**. Rien n'est déployé, rien n'est fusionné, aucun achat. Le déploiement et la fusion attendent le « oui » de Matt.

## Relevé du 10 décembre 2026 en fin d’après-midi

Le logo Drive a été intégré et les dix visuels jaunes ont été inspectés, associés aux produits et intégrés au menu de la PR #1. Les sept exports haute résolution et les trois aperçus sont identifiés par produit dans [le relevé des prix et visuels](VIENNOISE-VISUELS-PRIX.md). La CI [48658577950](https://github.com/takatakca/VIENNOISE.CA/actions/runs/48658577950) est verte au commit `f87ed361`.

Clover 6280 ouvre la vitrine On2GO à l’adresse affichée **6284** avenue Somerled. Les dix desserts y figurent. Les deux cheesecakes entiers reviennent à **66,58 $**, contre **60,00 $** au catalogue maître v3. L’adresse, le rattachement et le tarif entier sont à réconcilier avant le lancement. Le code liste aussi Hochelaga dans l’en-tête et les données structurées, sans horaire confirmé. Le nombre de cuisines à afficher demeure à arbitrer avec les sources propres à la marque.

Le domaine affiche la page d’attente et pointe vers l’annuaire ON2GO. Le menu, le contact, le paiement, le fichier robots et le sitemap renvoient HTTP 404 sur le domaine lors de cette passe. En local, le serveur construit pour viennoise.ca sert ces routes. Le créancier BMO demandé dans la liste ci-dessous reste à confirmer. Le repli automatique sur le créancier PPP a été retiré du code et de l’exemple de configuration.

## A. Fait et vérifié
| Contrôle | Résultat | Preuve |
|---|---|---|
| CI de la PR #1 sur 3bde0b9 | verte (build, TypeScript, lint, tests, PostgreSQL) | run GitHub du 2026-12-10 |
| Local | tsc 0 erreur, vitest 295 verts / 14 ignorés | 2026-12-10 |
| Audit du site construit (serveur local, hôte viennoise.ca) | 0 lien interne cassé (tous 200 ou 307 vers `/`), téléphone unique (450) 999-4999, aucun « boisson », « O'Crêpe », « 6284 », « 03:00 » dans les pages de la marque | exploration de 24 routes |
| Prix affichés sur /menu | seulement 7,99 $ et 8,25 $ (prix de base du snapshot Clover, note GitHub du 2026-12-09) | rendu local |

## B. Défauts corrigés dans ce lot (sans décision de Matt)
1. `/track` affichait « PPP Pizzeria Montréal » dans le titre et la description : maintenant au nom de la marque.
2. « Nos favoris » (affirmation non documentée) remplacé par « Au menu » (FR/EN) : la liste de gâteaux vient du catalogue.
3. Lien Uber de Saint-Léonard étiqueté « hochelaga » dans l'adresse (slug) : corrigé en `saint-leonard`. Page Uber lue le 2026-12-10 : « Gâteaux Montreal (Saint-Léonard) », 5839 Rue Jean-Talon E, 11 h–23 h, livraison indiquée non disponible à ce moment.

## C. Blocages : ce que Matt doit fournir ou décider
| # | Blocage | Ce que Matt doit fournir | Ce que je fais ensuite |
|---|---|---|---|
| 1 | Logo officiel | Le fichier « Logo La Viennoise.png » (Drive) confirmé et joint | L'ajouter dans `public/brand/` et brancher en-tête, pied de page, favicon |
| 2 | [OFFRE] du moment | Texte exact (FR/EN) et dates | Créer la page d'offre et la retirer du garde (`page-guard.ts`) |
| 3 | Fidélité | Oui/non; si oui, règles | Adapter ou retirer `/rewards` |
| 4 | Règles de prix v3 | Prix affiché : base Clover (7,99 / 8,25 $) ou ×1,15 ramassage / ×1,20 livraison; DUO/TRIO/COMBO pour un dessert ? | Appliquer par canal et tester |
| 5 | Sélection des produits | Oui/non pour chaque ligne Desserts manquante (10 déclarées sur 17) | Ajouter au bloc de marque et au catalogue, avec photos réelles |
| 6 | URL Clover | Confirmer que `clover.com/online-ordering/6280` montre les gâteaux de la Viennoise | Garder ou remplacer le lien « Commander en ligne » |
| 7 | Hébergement | Accès cPanel/2FA ou cible de déploiement; état du SSL | Préparer le déploiement; déployer seulement après son « oui » |
| 8 | Adresse commerciale | Adresse officielle actuelle (Assomption / Léger fiscale / cuisines) | Mettre à jour contact, schema.org et pied de page |
| 9 | BMO_CREDITOR_NAME | Nom du créancier de la Viennoise | Mettre à jour `.env.example` et la configuration |
| 10 | Section « Même cuisine » | Garder ou retirer (affiche PPP Pizzeria et les autres marques) | Retirer ou garder; idem l'annuaire `/marques/*` |
| 11 | URL de commande officielle | on2go.ca/restaurants/gateaux-montreal/ (page provisoire actuelle) ou Clover 6280 | Aligner le site et les fiches |
| 12 | Nouveau — heures Uber NDG | La page Uber « Gâteaux Montreal (NDG) » affiche 16 h 30–3 h 15 et le code postal H4B 2V5, alors que la règle est 11 h–23 h (16 h–3 h = PPP NDG seulement); les deux pages Uber affichent « livraison non disponible » | À corriger par Matt dans Uber; je n'y touche pas |

## D. Aussi en attente (pas bloquant pour la mise en ligne de la base)
Photos Canva par article (dossier FAFkElWOIpo) ; gâteau sur mesure (délai, acompte) ; allergènes et options végane ; avis réels ; galerie ; offre B2B ; DoorDash (fiche très large, heures 16 h 30–2 h 55) et Skip : audit de cohérence ; test panier/commande de bout en bout sans débit réel ; Merchant Center 5882517788 ; doublon Google NDG ; TikTok.

## E. Pas de « 100 % » tant que : C1–C12 sont réglés, le site est déployé avec l'accord de Matt, et viennoise.ca est revérifié en direct.
