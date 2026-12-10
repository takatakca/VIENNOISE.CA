# VIENNOISE.CA — AGENT HANDOFF (lire en premier)

## 10 décembre 2026 — Gâteaux Montréal / Viennoise — mandat de 16 h 53 HNE

NON FINALISÉ. La PR nº 1 réunit le logo et les dix visuels de f87ed36 et les corrections du parcours client de 416b7085abaff391abceb1d655cc7223296305fb. Les deux tâches de la CI 48659124221 ont réussi, y compris l’isolation PostgreSQL. La production sert encore la page d’attente avec noindex. L’accueil a répondu 200 et les routes /menu, /order, /contact, /healthz, /sitemap.xml et /robots.txt ont répondu 404.

Parcours corrigé dans la PR. La recherche ouvre la fiche du dessert et reste dans les dix produits de la carte. Le panier de Gâteaux Montréal utilise les liens marchands de la marque. Le bouton du site conduit au choix du dessert au lieu de diriger le client vers le comptoir Clover partagé. Le panier et la caisse présentent le comptoir de la marque, les horaires documentés et le téléphone. Les liens du pied de page atteignent le menu et les adresses. Le sitemap et llms.txt pointent vers la page de contact. La fiche produit comprend un libellé pour les instructions et le choix du format est lisible au clavier.

Vérification sur la version construite. Aux formats 390 × 844 et 1440 × 900, le parcours recherche Ferrero → gâteau complet → panier à 58,95 $ → caisse → validation des coordonnées a réussi. Le formulaire vide a ciblé le nom, avec zéro requête POST lors du clic. Axe n’a relevé aucune violation sur les quatre vues examinées aux deux dimensions (menu, fiche, coordonnées, contact). Les 39 destinations internes (routes et ancres) collectées sur six pages répondent correctement. Les cinq URL du sitemap répondent 200 directement. Sur le menu mobile, une mesure locale, ressources tierces bloquées, donne LCP 200 ms et CLS 0. Ces résultats ne mesurent pas la performance des clients en production.

La suite locale a réussi 299 tests. Les 14 tests dépendant de PostgreSQL ont été ignorés localement et sont couverts par une tâche GitHub dédiée.

Prix et ramassage. Les 20 options de format des dix desserts ont été exercées dans l’interface. Les huit gâteaux donnent 7,99 $ la portion et 58,95 $ entiers. Les deux cheesecakes donnent 8,25 $ la portion et 66,58 $ entiers. Les fiches Clover publiques Amaretto CN917JJCM514Y et Pistache 6JV0JDXBMS79A affichent chacune un supplément de 58,33 $ pour le format complet. Le catalogue maître v3 indique 60,00 $ l’unité entière, soit 6,58 $ d’écart sur chacun. La vitrine marchande Clover affiche 6284 avenue Somerled, contre 6280 pour Gâteaux Montréal. Aucune configuration marchande ni aucun prix modifié.

Relève. Matt ou l’opérateur marchand doit identifier la fiche officielle correspondant au 6280 et faire concorder le prix du format entier pour Amaretto et Pistache entre le maître et Clover. Reprendre sur la PR nº 1 et le ticket nº 2 de VIENNOISE.CA. Relire ces deux fiches et le supplément sur le menu public. Identifier la cible de préproduction de viennoise.ca avec un accès au domaine, vérifier le certificat et le parcours de commande sans débit, puis publier et recontrôler les routes et la version servie. Les notes d’hébergement citent Mochahost/cPanel. Aucun rattachement de production Coolify n’a été vérifié. Le périmètre commercial au-delà des dix desserts, les disponibilités par canal, les délais de précommande et les portions des entiers restent à valider. Mlles Gâteaux publie une offre de précommande que nos conditions commerciales actuelles ne permettent pas de promettre.

Aucune transaction, signature ou approbation Gmail. Avis « TERMINÉ — Gâteaux Montréal » NON ENVOYÉ.

[CI du code](https://github.com/takatakca/VIENNOISE.CA/actions/runs/48659124221) · [Suivi du projet](https://github.com/takatakca/VIENNOISE.CA/issues/2) · [Catalogue et visuels](VIENNOISE-VISUELS-PRIX.md)

## 10 décembre 2026 — reprise après e12b794

Code et visuels publiés dans la PR au SHA `f87ed3619f6572006104c723c6f3f495fa4a9519`. La CI 48658577950 a réussi ses deux tâches. Le build local a servi les sept routes vérifiées et toutes les images déclarées. Les 20 essais du panier (portion et entier pour chaque produit) ont réussi sur les tarifs du snapshot, y compris les deux écarts tarifaires documentés. Les deux fiches Clover confirment le supplément de 58,33 $.

PR #1 en brouillon. Visuels, logo, prix et deux écarts de cheesecake dans [le rapprochement par produit](VIENNOISE-VISUELS-PRIX.md). Le menu, les fiches et les données structurées utilisent les visuels vérifiés. Le champ d’instructions a un libellé associé et les pages de franchise ont un accès clavier au contenu. Les demandes automatiques BMO exigent désormais un créancier configuré explicitement.

Le domaine public renvoie HTTP 200 avec une page d’attente et la directive noindex. Les liens FR/EN ouvrent la fiche ON2GO, qui mène à Clover pour NDG. La vitrine Clover montre les dix desserts et indique le 6284. Prochaine étape commerciale : confirmer ce rattachement NDG et le tarif entier des cheesecakes. Prochaine étape technique : identifier, par le domaine et le dépôt, l’application qui sert la page d’attente. Les notes historiques indiquent Mochahost/cPanel. L’enregistrement A observé pointe vers un bloc IP attribué à Contabo Inc. au registre ARIN. Aucun de ces indices ne désigne à lui seul le panneau de publication. Vérifier ensuite la branche, le SHA servi et l’environnement de préproduction. La CI PostgreSQL de e12b794 a réussi (run 48593105133). L’avis TERMINÉ reste NON ENVOYÉ.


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
