# VIENNOISE.CA — AGENT HANDOFF (lire en premier)

## 25 décembre 2026 · Codex · PR #9

Sur `ceeec6a588ff7531bb1c8810eed197244ef6ddc8`, le dernier accent décomposé se retrouvait hors du surlignage. Deux régressions reproduites, puis 6/6 tests locaux sur les fonctions extraites avec les assertions Node. Confirmer la CI du nouveau commit et le SHA servi avant de déclarer le site à jour. Aucun changement de catalogue ou de paiement.

## 21 décembre 2026 — ChatGPT lot 6/6

Main de départ f8a46c25fad1e4334fc343796902e94b74a85c98, PR #5 fusionnée, CI 50830153721 verte 4/4. Les deux hôtes publics servent encore BMBD d8788e6c, pas Viennoise. Projet Coolify VIENNOISE.CA existant : https://coolify.takatak.ca/project/bizkg8s9vs90kwm1omykdie9/environment/yknhogmzgwliacz9po1bpv2s. Nouvelle tentative d'ouverture du formulaire Add resource échouée par délais CDP/navigation; aucun conteneur confirmé. Ne pas dupliquer le projet.

Correctif CI 0299f7754eac03e5ca5ba1e8db8bc33422b97296 sur fix/reusable-tested-image-20261221 : conservation de l'image déjà testée par SHA et ID, archive vérifiable, aucun registre ni build VPS2 lancé. CI complète et artefact requis avant toute fusion/livraison; voir [DEPLOYMENT.md](DEPLOYMENT.md). Ne pas utiliser un artefact de PR en production. Le déploiement de préproduction reste nécessaire avant la bascule des deux hôtes. Aucun secret, courriel, commande, reset ou déconnexion.

## Viennoise · 11 décembre 2026 — Taktak (Claude), reprise « Écran 7 »

**NON FINALISÉ / NON LIVE.** Avis « TERMINÉ — Viennoise » à takatak@muse.ai : **NON ENVOYÉ** (la consigne du jour interdit tout courriel). Aucun achat, aucune fusion, aucun déploiement, aucun accès à l'hébergement ou au marchand, aucune remise à zéro.

- **Point de départ relu.** La branche `taktak/clone-pppmtl-site` était à `22e62974` (d'autres agents ont poussé après mon dernier lot `e12b794`; reprise en avance rapide, sans réécriture). CI [48721098241](https://github.com/takatakca/VIENNOISE.CA/actions/runs/48721098241) : SUCCESS, trois tâches sur trois. PR nº 1 ouverte, en brouillon, sans conflit; `main` reste à `9bae5c4c`. Aucun nouveau commentaire de décision sur la PR ni sur le ticket nº 2.
- **Code poussé : `29ff7067`.** Deux défauts du site construit, trouvés par l'exploration des états qui n'apparaissent qu'après un clic. (1) `/track` montrait « PPP Direct », « Live PPP Direct tracking » et « PPP does not have access… », un lien vers `/phone-order` (protégé, renvoie à l'accueil) et un bouton « rappel » qui ne transmet rien. (2) La barre mobile du bas menait à `/account` (protégé). Corrigé hors PPP, comportement PPP inchangé (contrôlé sur le build). Nouveau test : `src/lib/brand/__tests__/track.test.ts`.
- **Vérifié localement à cette tête de code** : `tsc --noEmit` code 0; `eslint .` 0 erreur et 20 avertissements historiques; `vitest run` 353 réussis, 18 ignorés (tests PostgreSQL); `node --test scripts/audit-viennoise-public.cases.mjs` 4 sur 4; `node scripts/verify-viennoise.mjs` : santé et douze routes sur chaque hôte, SHA égal à celui de la tête. Exploration du build sur les deux hôtes : 99 liens internes et 30 ressources, tous en 200, un seul numéro (450) 999-4999.
- **Notes.** La liste de lancement ([LAUNCH-CHECKLIST.md](LAUNCH-CHECKLIST.md)) confronte les douze décisions du 10 décembre aux réponses de [DECISIONS.md](DECISIONS.md) : répondues et appliquées : 1 (logo), 2 (offre Too Good To Go), 4 (prix par canal, sauf les entiers de cheesecake), 8 (adresses, téléphone, heures), 10 (« Même cuisine » conservée), 11 (CTA interne); ouvertes : 3, 5, 6 (correction marchande), 7, 9, 12, plus les blocages 13 à 16 des autres agents.
- **Production, relue le 11 décembre.** `viennoise.ca` sert toujours la page d'attente (copie du 10 décembre 11 h 03 UTC; `/menu` de `www` illisible par l'outil, donc aucun code HTTP n'est requalifié). Uber NDG : « 16 h 30 – 03 h 15 », H4B 2V5, livraison non disponible. Uber Saint-Léonard : « 11 h 00 – 23 h 00 », livraison non disponible. CI verte ≠ site déployé.
- **Non vérifié ici.** La CI du SHA `29ff7067` et du commit de notes qui le suit : à lire dans le ticket nº 2 et dans GitHub Actions avant toute certification. Les deux liens App Store et Google Play de `/offers` (la demande d'accès à ces pages est restée sans réponse). Le journal Drive des autres agents (introuvable depuis le connecteur Drive de cette session). Hébergement, préproduction, marchand, caisse sans débit.
- **Prochaine action exacte.** (1) Lire la CI du dernier SHA de la PR. (2) Matt : décisions 3, 5, 7, 9, 12 et 13 à 16 de la liste; son « oui » pour une préproduction puis une bascule réversible. (3) Opérateur : affectation des deux hôtes dans Coolify, sauvegarde et retour arrière, préproduction Nitro. (4) Alors seulement : déployer le SHA validé et lancer `node scripts/verify-viennoise.mjs --live "$SHA_DEPLOYE"`.

---

## Viennoise · 10 décembre 2026 à 19 h 14 HNE

**NON FINALISÉ.** Aucune nouvelle publication sur les domaines. État de la branche à confirmer par lecture Git puis par la [PR nº 1](https://github.com/takatakca/VIENNOISE.CA/pull/1). Le dernier point contrôlé était de97f856. Le présent lot est construit sur [7e82c651](https://github.com/takatakca/VIENNOISE.CA/commit/7e82c651d6f6896f84febc84a882f8ce533163d5) et conserve la correction des deux cuisines. À la préparation, la limite de requêtes GitHub bloquait l’écriture. Ne pas appliquer deux fois le lot des cuisines. Consulter le [ticket nº 2](https://github.com/takatakca/VIENNOISE.CA/issues/2) et le journal de reprise avant de poursuivre.

- Voir les [décisions du 6 décembre retrouvées](DECISIONS.md). Offre Too Good To Go sur /offers en français et anglais, sans présumer de panier en stock. Les liens App Store et Google Play FR/EN ont répondu 200. Conditions du sur-mesure et demande téléphonique sur /contact#custom-cakes, FAQ et données structurées. Conserver la protection de /rewards.
- Le prix en cents est calculé sur le format complet avant les extras. Menu, recherche, fiche, panier restauré, changement de mode et serveur sont rapprochés. Le catalogue mobile prend ?mode=pickup ou ?mode=delivery. Refus des incohérences de mode et du format entier des cheesecakes en écart. Les restrictions de caisse NDG restent en vigueur. Les extras au nominal reprennent la convention de Po Poulet. Confirmer ce choix, la zone de livraison et les frais avant activation.
- Sur le lot de prix, avant le rapprochement des deux cuisines, 52 tests de marque, 17 tests mobiles et 3 tests serveur ciblés ont réussi localement. Les contrôles plus larges ont rencontré la limite de mémoire. La CI de de97f856 ne prouve pas ce lot. Confirmer la CI du SHA final, les tests PostgreSQL, le rejeu signé et le démarrage Nitro avec les douze routes par hôte, puis rejouer les parcours sur petit et grand écrans.
- Contrôle HTTPS direct à 18 h 50. Les deux accueils renvoient la page provisoire avec noindex. Huit routes sur chaque hôte ont répondu 404, dont /offers et /healthz. La console Coolify redirige vers la connexion. Identifier les deux règles et leur restauration sans remplacer le miroir partagé. Suivre [le guide](DEPLOYMENT.md) avant la préproduction et la bascule. Recontrôler les fiches Amaretto et Pistache et le comptoir Clover (6284 contre 6280). Ni compte marchand modifié, ni commande, ni paiement, ni approbation Gmail. Avis « TERMINÉ — Viennoise » NON ENVOYÉ.

---

## Viennoise · 10 décembre 2026 à 18 h 54 HNE

**Production non finalisée. Avis « TERMINÉ — Viennoise » NON ENVOYÉ.** Continuer la [PR nº 1](https://github.com/takatakca/VIENNOISE.CA/pull/1). Voir le [ticket nº 2](https://github.com/takatakca/VIENNOISE.CA/issues/2) pour la tête après les derniers ajouts.

- Le [premier lot](https://github.com/takatakca/VIENNOISE.CA/commit/75e7d8a295da271f946c9944b303ec880822a157) a ajouté l’image Docker dédiée, les retours de caisse, les reçus, l’isolation PostgreSQL, les contrôles de formats et trois essais PostgreSQL sur les desserts. [CI 48673770567](https://github.com/takatakca/VIENNOISE.CA/actions/runs/48673770567) réussie. Les lots Gâteaux Montréal d69e94b8 et 3b80c861 ont ensuite renforcé le panier web et la validation des hôtes. Les changements sont conservés.
- Le [lot de97f856](https://github.com/takatakca/VIENNOISE.CA/commit/de97f8565efc587cdc796e5f58cb161926ec1e1d) applique aussi la validation web aux commandes mobiles de ce déploiement. Dix produits, un seul comptoir de caisse (NDG), retour d’application sans prétendre prouver un paiement, reçus et pages de confidentialité FR/EN adaptés. La [CI 48676008693](https://github.com/takatakca/VIENNOISE.CA/actions/runs/48676008693) a validé les trois tâches, 335 tests applicatifs et 18 tests PostgreSQL. L’image isolée a répondu à /healthz et onze routes sur chaque hôte simulé. Le service marchand est simulé.
- Adresses corrigées après ces tests. Les réponses du 6 décembre propres à Viennoise retiennent NDG et Saint-Léonard. La liste de marques des autres sites reste intacte. Ne pas réutiliser les anciennes hypothèses concernant Hochelaga. L’offre et les commandes sur mesure font l’objet de la [reprise parallèle](https://github.com/takatakca/VIENNOISE.CA/issues/2#issuecomment-7604499128).
- Prochaine opération dans [Coolify](https://coolify.takatak.ca/) avec une session opérateur. Relever l’affectation et l’image de restauration de chaque hôte. Préparer la préproduction isolée, puis valider le marchand et les tarifs par canal. Les vérifications [publiques](DEPLOYMENT.md) et [marchandes](VIENNOISE-VISUELS-PRIX.md) sont distinctes de la CI. Ne pas activer des ventes ni envoyer de courriel pendant les essais.

---

## Gâteaux Montréal · 10 décembre 2026 à 18 h 47 HNE

**Production en attente. Avis « TERMINÉ — Gâteaux Montréal » NON ENVOYÉ.** Viennoise et Gâteaux Montréal partagent [la PR nº 1](https://github.com/takatakca/VIENNOISE.CA/pull/1). Relire le [ticket nº 2](https://github.com/takatakca/VIENNOISE.CA/issues/2) avant de reprendre. Les deux correctifs conservent les changements du commit 75e7d8a2.

- [d69e94b8](https://github.com/takatakca/VIENNOISE.CA/commit/d69e94b8896f15c9d6d1a5ad8fd1431e8787a5bd) limite le panier web aux dix desserts autorisés. Les contrôles couvrent la restauration, l’ajout, la reprise d’une commande et la validation serveur. Un panier mixte contenant un autre article est refusé. L’application mobile conserve sa validation multimarque.
- [3b80c861](https://github.com/takatakca/VIENNOISE.CA/commit/3b80c8619e4394ed101db07edfcb233eabcd25c7) vérifie le domaine des retours avant l’ouverture de la caisse et conserve le même hôte pour le panier et les reçus. L’application refuse un locataire PostgreSQL étranger, même si le groupe de connexions existe déjà.
- [CI du code](https://github.com/takatakca/VIENNOISE.CA/actions/runs/48674974626) réussie sur les trois tâches. 333 tests applicatifs, 18 tests PostgreSQL et 5 tests des migrations réussis. Le lint conserve 20 avertissements et aucune erreur. Le serveur Nitro et le conteneur isolé ont servi la révision de fusion temporaire `29cff71f4fac137a86b4832a9a9f9e4483b9326b` sur deux hôtes simulés, avec sept routes et le contrôle de santé pour chacun. Service Clover simulé. Aucun paiement ni commande réelle.
- Les deux accueils publics restent en attente et les deux contrôles de santé répondent 404. Vérifier dans Coolify la ressource qui détient chaque hôte et son image de retour, puis préparer la cible isolée selon [le guide de déploiement](DEPLOYMENT.md).
- Voir [les décisions à obtenir](TASK_QUEUE.md) sur la livraison, les heures et le Gâteau Oréo. Faire confirmer le comptoir 6280/6284, le routage de Saint-Léonard et le supplément des quatre cheesecakes. Les deux entiers en écart restent protégés dans la boutique.

---

## 10 décembre 2026 · 17 h 57 HNE · Viennoise et Gâteaux Montréal

**Production en attente. Avis « TERMINÉ — Viennoise » NON ENVOYÉ.** Le même projet couvre ces deux noms. Poursuivre la [PR nº 1](https://github.com/takatakca/VIENNOISE.CA/pull/1) en brouillon. La [dernière note du ticket nº 2](https://github.com/takatakca/VIENNOISE.CA/issues/2) donne le SHA final avec les résultats de CI. Les entrées plus anciennes ci-dessous décrivent des états historiques.

### Modifications et essais

- Le commit 7ec7ef21 isole le déploiement et la vérification de version. Les deux tâches de la [CI 48665874639](https://github.com/takatakca/VIENNOISE.CA/actions/runs/48665874639) ont réussi. Le déploiement reste désactivé.
- Le lot 881e21f9 comprend les photos, le menu, le panier et la validation du format par le serveur. Le commit 8500bb2a02ecf4d1fa29a83c9ba87dfe3b97478b corrige le type de cadrage optionnel TS2375 signalé sur 881e21f9. Il teste aussi le rendu des dix fiches dans les deux langues. Les codes de la marque, la composition de la carte et les montants Clover sont inchangés.
- Contrôles locaux en lots à mémoire limitée. 303 essais hors PostgreSQL réussis (293 et 10 en deux processus), puis deux essais de rendu sur vingt fiches FR/EN. Les 14 essais PostgreSQL ont leur propre tâche GitHub. Cinq contrôles de migrations réussis. Lint des fichiers modifiés et typage ciblé réussis. La compilation locale complète a été interrompue. Consulter les deux tâches du dernier SHA et le contrôle de démarrage Nitro avant de conclure.
- Le catalogue distingue les pointes des entiers. Les dix pointes et les huit gâteaux entiers passent le calcul. Un ancien panier de cheesecake entier à 66,58 $ est rejeté sans conversion en pointe. En simulation, un supplément de 51,75 $ permet 60,00 $ avant extras. Les deux entiers en écart renvoient au téléphone pour confirmation. Le choix d’une pointe reste explicite.

### Reprendre dans cet ordre

1. Vérifier la cible Coolify historique `static-sites`, les deux domaines, la version de retour et la préproduction. La console a dépassé le délai de connexion. Ne pas remplacer le miroir partagé. Voir [DEPLOYMENT](DEPLOYMENT.md).
2. La décision R-60 fixe le 6280 à NDG. Faire corriger l’en-tête 6284 du marchand partagé et contrôler les quatre saveurs du groupe de format commun avec l’opérateur habilité. Les deux références de la marque sont Amaretto et Pistache. Vérifier séparément le routage de Saint-Léonard. Voir [visuels et prix](VIENNOISE-VISUELS-PRIX.md).
3. Après correction marchande, relire les prix publics, actualiser le snapshot depuis la source autorisée et adapter les tests du cas historique. Vérifier en préproduction les deux entiers, les extras, la caisse sans débit, la persistance et le webhook hors production. Rejouer le contrôle public avec le SHA exact puis les parcours sur mobile et ordinateur. Ne pas publier une promesse de délai ou de nombre de portions sans données de la pâtisserie.

---

## 10 décembre 2026 — finalisation Matt, 17 h 03 HNE

**État : NON FINALISÉ / NON LIVE.** Dépôt exact : takatakca/VIENNOISE.CA. PR #1 demeure ouverte et en brouillon. Branche applicative : taktak/clone-pppmtl-site. SHA de code vérifié pendant cette relève : c435f55a5325f0bd5944a6d5ad05ad2617d327af. CI #16, run 48660025272 sur ce SHA : SUCCESS; les deux tâches (qualité, build, lint, tests et PostgreSQL/isolation) sont terminées avec succès. La branche principale main reste distincte du code applicatif de la PR.

**Production constatée.** Le site public https://viennoise.ca/ affiche encore « Notre nouveau site arrive bientôt » et propose un lien vers ON2GO. Le domaine ne sert donc pas le code de la PR. Le relevé de routes du 10 décembre consigné ci-dessous rapporte 404 pour /menu, /order, /contact, /healthz, /sitemap.xml et /robots.txt. Aucun SHA de production correspondant à la PR n’est prouvé.

**Application dans la PR.** Le logo officiel se trouve dans public/brand/la-viennoise.png. Dix produits (huit gâteaux, deux cheesecakes) et leurs visuels sont rapprochés dans VIENNOISE-VISUELS-PRIX.md. Recherche limitée au catalogue Viennoise; fiche, format, panier, ramassage/caisse, contact, navigation et données structurées sont adaptés. Le parcours local et les contrôles d’accessibilité sont décrits dans ce dossier. 299 tests ont réussi en local; 14 tests PostgreSQL sont ignorés localement et couverts par la tâche PostgreSQL dédiée en CI. Ces résultats ne certifient pas la production.

**Blocages marchands.** La fiche de marque indique 6280 avenue Somerled; la vitrine Clover On2GO affiche 6284. Les deux cheesecakes entiers affichent 66,58 $ sur Clover (8,25 $ + 58,33 $ de supplément) contre 60,00 $ au catalogue maître v3. Aucun prix, lien externe ou compte marchand n’a été modifié. Le CTA de marque reste sur le choix des produits du site, sans envoyer le client vers le comptoir non confirmé.

**Autres décisions non résolues.** Le maître v3 compte 17 entrées Desserts contre dix produits actuellement choisis. Les multiplicateurs de prix par canal et les règles DUO/TRIO/COMBO restent à confirmer. L’offre et le programme fidélité ne sont pas documentés; /offers et /rewards restent protégés. L’adresse commerciale publique, le nombre de cuisines à afficher et la section « Même cuisine » restent à arbitrer. Les heures et la disponibilité Uber Eats NDG sont incohérentes; la correction doit se faire dans le compte marchand. Le nom du créancier BMO est maintenant obligatoire et aucun défaut PPP n’est utilisé; ne pas activer Interac avant configuration propre à la marque.

**Hébergement.** Les notes historiques citent Mochahost/cPanel, mais l’accès autorisé cPanel/2FA, la préproduction et le certificat SSL détaillé ne sont pas confirmés. Aucune application Coolify de production propre à Viennoise n’est prouvée. Ne pas fusionner, pousser vers main, changer le DNS ou activer un déploiement avant la cible exacte, l’accès autorisé, la sauvegarde, le rollback et le feu vert Matt.

**Concurrent.** Le benchmark Mlles Gâteaux a été relu le 10 décembre; voir COMPETITOR-MLLES-GATEAUX.md. Sa boutique et ses délais sont des éléments de comparaison uniquement, pas des promesses de Viennoise.

Aucun achat, paiement, commande réelle, compte externe modifié, secret consulté, courriel envoyé ou déploiement effectué. Le courriel « TERMINÉ — VIENNOISE.CA » doit rester un brouillon et attendre un feu vert distinct de Matt.

Documents canoniques propres à Viennoise ajoutés : PROJECT_STATUS.md, TASK_QUEUE.md, DEPLOYMENT.md et DECISIONS.md. WORKLOG.md est le journal des agents. Les copies sous docs/source-pppmtl/ restent une référence héritée de PPP, pas le statut de production de Viennoise.

---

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

## 2026-12-30 — Claude (cloud)
Branche `claude/zod4-20261230` (base main 0ed19421) : zod 4.6.7, vérifié en local seulement ; ni PR, ni fusion, ni déploiement. CI non lancée ([skip ci]). P0 #3 inchangé.
