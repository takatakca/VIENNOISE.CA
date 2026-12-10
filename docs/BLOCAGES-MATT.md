# VIENNOISE — ce qui est bloqué et ce que Matt doit fournir ou décider

## Rectification et état vérifié — 10 décembre 2026

Les informations historiques ci-dessous sont conservées, mais les éléments de cette section les remplacent :

- **Logo : RÉSOLU.** Le fichier officiel est intégré à public/brand/la-viennoise.png; les empreintes sont dans VIENNOISE-VISUELS-PRIX.md.
- **Dix visuels : RÉSOLU pour les dix produits actuels.** Huit gâteaux et deux cheesecakes sont associés aux références Clover et intégrés. Cela n’autorise pas l’ajout des sept autres lignes du maître.
- **BMO : corrigé côté code.** .env.example laisse BMO_CREDITOR_NAME vide et config.server.ts exige un nom explicite. Aucun nom PPP par défaut. Configurer seulement si Matt veut activer Interac et confirme les informations par voie sécurisée.
- **CI : RÉSOLU pour la branche courante.** Run #16, ID 48660025272, SHA c435f55a5325f0bd5944a6d5ad05ad2617d327af : SUCCESS sur qualité/build/lint/tests et PostgreSQL/isolation. PR #1 demeure draft et non fusionnée.
- **Production : BLOQUÉE.** Le domaine affiche encore une page d’attente; la version de la PR n’est pas servie.
- **Clover/adresse : décision Matt/opérateur.** La marque indique 6280 avenue Somerled; la vitrine publique affiche 6284. Confirmer le bon point de vente et l’URL officielle.
- **Cheesecakes entiers : décision Matt/opérateur.** Amaretto et Pistache affichent 66,58 $ au calcul Clover contre 60,00 $ au maître v3. Aucun prix modifié.
- **Sélection et règles de prix : décision Matt.** Le maître v3 contient 17 lignes Desserts, la carte en publie dix. Confirmer les ajouts, les portions et les règles de prix par canal.
- **Offre et fidélité : décision Matt.** Texte et dates d’offre non fournis; existence et règles du programme non confirmées. /offers et /rewards restent protégés.
- **Adresse et marques sœurs : décision Matt.** Confirmer l’adresse publique, les cuisines à afficher et la section « Même cuisine ».
- **Plateformes : décision Matt/opérateur.** Les heures et la disponibilité Uber Eats NDG sont incohérentes; les comptes Uber, DoorDash et Skip ne sont pas modifiés depuis ce dépôt.
- **Hébergement : accès Matt requis.** Cible cPanel/staging, accès autorisé, runtime, sauvegarde, rollback et état SSL restent à établir. Aucune cible Coolify de production Viennoise n’est confirmée.

Aucune fusion ni mise en ligne n’a été effectuée. Ce relevé ne constitue pas une approbation de lancement.

---

Signé Taktak (Claude), 2026-12-09. Statut du projet : **NON FINALISÉ**. Rien n'est déployé; viennoise.ca affiche encore « Notre nouveau site arrive bientôt ».

## Fait et vérifié (PR #1 brouillon, branche `taktak/clone-pppmtl-site`)
- CI GitHub verte sur la tête 2500407 (run 48412896852) : build, TypeScript, lint, tests, PostgreSQL schéma/isolation. Relu le 2026-12-09.
- Local après reprise : tsc 0 erreur, vitest 295 verts / 14 ignorés.
- Pages au nom de la marque (vérifiées en local avec l'hôte viennoise.ca le 2026-12-06) : `/`, `/menu`, `/order`, `/contact`, `/checkout`; FAQ + schema FAQPage; liens Uber/DoorDash corrigés; heures 11 h–23 h (16 h–3 h seulement PPP NDG).
- Analyse du concurrent Mlles Gâteaux : `docs/COMPETITOR-MLLES-GATEAUX.md`.

## Ce que Matt doit fournir ou décider (aucun achat ni choix d'hébergement demandé)
| # | Élément | Ce qu'il faut | État actuel |
|---|---------|---------------|-------------|
| 1 | Logo officiel | Confirmer que « Logo La Viennoise.png » (Drive) est le bon et me le joindre (le shell n'atteint pas Drive/Canva) | Logo-texte généré (icône gâteau) utilisé; intégration du fichier officiel non faite |
| 2 | [OFFRE] du moment | Texte exact de l'offre officielle | `/offers` redirige vers l'accueil; rien d'inventé |
| 3 | Programme de fidélité | Existe-t-il un programme pour la Viennoise (oui/non, règles) | `/rewards` redirige vers l'accueil |
| 4 | Règles de prix v3 | Le site doit-il afficher le prix de base Clover (7,99 $ gâteaux, 8,25 $ cheesecakes) ou le prix ramassage ×1,15 / livraison ×1,20 ? DUO/TRIO/COMBO s'appliquent-ils à un dessert ? | Le site affiche le prix du snapshot Clover (base); aucun multiplicateur dans le code |
| 5 | Sélection des produits | Le menu maître v3 a 17 lignes Desserts; la marque en déclare 10 (8 gâteaux + 2 cheesecakes). Ajouter cheesecake Oréo/fraise et formats entiers ? | Aucun produit ajouté sans validation |
| 6 | Confirmation URL Clover | Que `clover.com/online-ordering/6280` montre bien les gâteaux de la Viennoise (page JavaScript, illisible par mes outils) | Non confirmé; aucun panier ni paiement soumis |
| 7 | Déploiement | Accès cPanel/2FA ou cible d'hébergement; certificat SSL du domaine | Aucun accès; aucun déploiement; aucune demande d'achat |
| 8 | Adresse commerciale actuelle | Adresse officielle (3355 boul. de l'Assomption / 6241 boul. Léger fiscale / cuisines NDG et Saint-Léonard) | Le site affiche seulement les 2 cuisines (NDG 6280 Somerled, Saint-Léonard 5839 Jean-Talon E) |
| 9 | BMO_CREDITOR_NAME | Nom du créancier de la Viennoise (ne pas réutiliser « PPP Pizzeria ») | `.env.example` contient encore « PPP Pizzeria » |
| 10 | Section « Même cuisine » | Garder ou retirer l'affichage de PPP Pizzeria et des autres marques sur la page d'accueil | Actuellement affichée |

> Liste de lancement à jour : [`LAUNCH-CHECKLIST.md`](LAUNCH-CHECKLIST.md) (12 décisions, avec ce que je fais après chacune).

## Vérification en direct du 2026-12-10
- viennoise.ca : page provisoire « Notre nouveau site arrive bientôt », robots noindex, sans téléphone, adresse ni heures; deux liens « Voir le menu et commander » pointent vers https://on2go.ca/restaurants/gateaux-montreal/ (pas vers l'URL Clover 6280). HTTP 200. Le site de la PR n'est pas déployé.
- PR #1 : ouverte, brouillon, tête 629b6c6, CI verte, aucun nouveau commentaire de Matt. main inchangé.
- Concurrent : voir `docs/COMPETITOR-MLLES-GATEAUX.md` (prix et commande lus sur 3 pages).
- Nouvelle question pour Matt (11) : quelle URL de commande officielle la Viennoise doit-elle utiliser — on2go.ca/restaurants/gateaux-montreal/ (actuelle sur le site provisoire) ou clover.com/online-ordering/6280 ?

## Aussi en attente (non demandé pour terminer ce lot)
- Photos Canva : certification par article (dossier FAFkElWOIpo; huit gâteaux repérés; le site utilise les photos du snapshot Clover). Images plaines pour DoorDash.
- Gâteau sur mesure (délai, acompte), allergènes et options, avis clients réels avec permission, galerie, offre B2B.
- Plateformes (contrôle public du 2026-12-09, pas une preuve de commande réelle) : Skip « Patisserie Boulangerie Viennoise » 6280 Somerled; Uber Eats « Gâteaux Montreal (Saint-Léonard) » avec menu non pâtisserie et heures divergentes; DoorDash « Gateau Montreal » (menu très large, heures 16 h 30–2 h 55, note 2,5). Audit de cohérence à faire par Matt.
- Test panier/commande de bout en bout avec PostgreSQL sans débit réel; Merchant Center 5882517788; doublon Google NDG; TikTok.

## Rappel
Pas de « projet complété à 100 % » tant que le déploiement et la vérification en direct ne sont pas faits.
