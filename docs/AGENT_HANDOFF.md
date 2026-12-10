# VIENNOISE.CA — AGENT HANDOFF (lire en premier)

## 10 décembre 2026 — reprise après e12b794

PR #1 en brouillon. Visuels, logo, prix et deux écarts de cheesecake dans [le rapprochement par produit](VIENNOISE-VISUELS-PRIX.md). Le menu, les fiches et les données structurées utilisent les visuels vérifiés. Le champ d’instructions a un libellé associé et les pages de franchise ont un accès clavier au contenu. Les demandes automatiques BMO exigent désormais un créancier configuré explicitement.

Le domaine public renvoie HTTP 200 avec une page d’attente et la directive noindex. Les liens FR/EN ouvrent la fiche ON2GO, qui mène à Clover pour NDG. La vitrine Clover montre les dix desserts et indique le 6284. Prochaine étape commerciale : confirmer ce rattachement NDG et le tarif entier des cheesecakes. Prochaine étape technique : vérifier la cible de déploiement Mochahost/cPanel et l’environnement de préproduction du site. La CI PostgreSQL de e12b794 a réussi (run 48593105133). L’avis TERMINÉ reste NON ENVOYÉ.


## 2026-12-09 soir — reprise (Taktak / Claude)

- État relu : PR #1 brouillon, tête de branche 2500407 (autre agent : formatage Prettier, retrait du workflow mobile); CI verte sur cette tête (run 48412896852). Local : tsc 0, vitest 295 verts / 14 ignorés. main inchangé (9bae5c4).
- Liste exacte des blocages et des décisions de Matt : [`docs/BLOCAGES-MATT.md`](BLOCAGES-MATT.md). Statut : NON FINALISÉ; rien déployé.
- Google Drive : écriture OK, lecture/recherche renvoie zéro résultat depuis ce shell : logo Drive non récupérable.

## 2026-12-06 soir — étape 2 : pages adaptées + analyse du concurrent (même branche, PR #1 brouillon)

- Fait et vérifié en local (build + serveur avec l'hôte viennoise.ca, tsc 0, vitest 295 verts / 14 ignorés) : /menu, /order, /contact, /checkout au nom de la marque; correctif des liens Uber/DoorDash qui pointaient vers PPP; FAQ + schema FAQPage; analyse du concurrent Mlles Gâteaux : [`docs/COMPETITOR-MLLES-GATEAUX.md`](COMPETITOR-MLLES-GATEAUX.md).
- Reste (liste complète dans [`docs/CLONE-PPP.md`](CLONE-PPP.md), section « étape 2 ») : /offers et /rewards (en attente de l'offre de Matt), logo officiel, prix v3, URL Clover à confirmer, déploiement Coolify, vérification du site en ligne, Drive à reconnecter pour y écrire les notes.
- « Projet complété à 100 % » : NON atteint.
- SHA du code poussé : 04251dc (le commit de notes suivant ne change que WORKLOG.md).

## 2026-12-06 — Clone de pppmtl.com, étape 1 (branche `taktak/clone-pppmtl-site`, PR brouillon)

- Base de code de `takatakca/pppmtl` copiée ; marque par défaut = Viennoise ; heures 11 h–23 h ; garde sur les pages encore PPP. Détail, preuves et reste à faire : [`docs/CLONE-PPP.md`](CLONE-PPP.md).
- SHA poussé avant cette note : 70454d5. Vérifié : `tsc --noEmit` 0 erreur, `vite build` OK, `vitest` 294 verts / 14 ignorés (tests PostgreSQL sans base).
- NON vérifié : site vivant viennoise.ca, déploiement Coolify, prix v3, liens Uber/DoorDash en direct.
- Prochaine action exacte : adapter /menu puis /order, /checkout, /contact, /offers, /rewards (retirer chaque page de `src/lib/brand/page-guard.ts` au même commit). Logo officiel et offre du moment : en attente de Matt.
- Les documents de passation de PPP sont dans `docs/source-pppmtl/` (référence seulement).

— Taktak
