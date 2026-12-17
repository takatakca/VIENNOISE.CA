# Viennoise.ca — recontrôle public et état de livraison

**Relevé :** 11 décembre 2026, 09 h 08 HNE (America/Toronto)  
**Disposition :** **PARTIEL — NON LIVE / NON FINALISÉ.** Ne pas déclarer « TERMINÉ — VIENNOISE.CA ».  
**Portée :** audit public en lecture seule, état GitHub, mise à jour documentaire. Aucun courriel envoyé, aucune commande, transaction, fusion, publication, permission externe ou remise à zéro.

## 1. État public actuel

### Site de marque

- `https://viennoise.ca/` est toujours lisible aujourd'hui, mais la page ne contient que le titre « La Viennoise — Gâteaux Montréal », la mention « Gâteaux et cheesecakes — Montréal », « Notre nouveau site arrive bientôt » et un lien sortant vers ON2GO.
- Le site construit dans la branche GitHub n'est donc pas confirmé en production. Le fetch web n'expose pas le code HTTP, les entêtes ni le temps de réponse exacts.
- Une tentative de contrôle HTTP depuis l'environnement d'audit a échoué à résoudre le nom de domaine. Il s'agit d'une limite DNS de cet environnement d'exécution, **pas d'une preuve de panne DNS du domaine**.
- Les valeurs actuelles de `robots.txt`, sitemap, canonical, hreflang, JSON-LD, TLS et les en-têtes de réponse n'ont pas été recertifiées dans cette passe. Les anciens relevés d'autres dates ne sont pas présentés comme des mesures d'aujourd'hui.

### ON2GO — fiche « Gâteaux Montréal »

La fiche indique explicitement « Aussi connu sous le nom de Gâteau Montréal, La Viennoise ». Elle publie deux cuisines, avec un instantané de données daté du 10 décembre 2026 :

| Cuisine | Adresse publique | Heures publiées par ON2GO | Commande |
|---|---|---|---|
| NDG | 6280, avenue Somerled, Montréal, QC H3X 2B6 | Tous les jours, 16 h–3 h | Clover |
| Saint-Léonard | 5839, rue Jean-Talon E, Montréal, QC H1S 1M4 | Tous les jours, 9 h–21 h | Uber Eats |

Le catalogue au comptoir publié par ON2GO est de huit gâteaux et deux cheesecakes : 7,99 $ pour les gâteaux (Oréo 8,00 $), 8,25 $ pour les cheesecakes, taxes en sus. La fiche précise que les applications de livraison ont leurs propres prix.

### Parcours externes

- **Clover NDG :** le lien ON2GO ouvre bien `https://www.clover.com/online-ordering/6280`, mais la page renvoie seulement « You need to enable JavaScript to run this app » dans le lecteur web. Catalogue, modificateurs, panier et checkout restent non inspectés; aucun article n'a été ajouté.
- **Uber Eats Saint-Léonard :** le lien de la fiche mène à la page officielle « Gâteaux Montreal (Saint-Léonard) », 5839 rue Jean-Talon E. La page lue aujourd'hui indique 11 h–23 h et « Livraison non disponible » dans le rendu courant, tout en demandant une adresse pour calculer la disponibilité. Son catalogue comprend desserts mais également poulet, pâtes, sandwichs, pizzas, casse-croûte et autres plats.
- **Uber Eats NDG :** la page publique lue aujourd'hui affiche 16 h 30–3 h 15 et « Livraison non disponible » dans le rendu courant; elle expose également un catalogue de restauration générale en plus des desserts.
- Les heures Uber/ON2GO divergent : NDG 16 h 30–3 h 15 vs 16 h–3 h; Saint-Léonard 11 h–23 h vs 9 h–21 h. La disponibilité de livraison varie avec l'adresse et l'heure; une page sans adresse ne permet pas de conclure à une indisponibilité générale.

### Autre listing à rapprocher

Une page publique de la marque sur PPPMTL présente aussi une cuisine à Hochelaga (3583, rue Sainte-Catherine E) et un numéro de téléphone. Cette troisième adresse n'apparaît pas sur la fiche dédiée ON2GO La Viennoise/Gâteaux Montréal. Ne pas l'ajouter au site ni aux données structurées avant confirmation du propriétaire; il peut s'agir d'une cuisine partagée, d'une autre marque ou d'une fiche non synchronisée.

## 2. État GitHub vérifié

Dépôt : [takatakca/VIENNOISE.CA](https://github.com/takatakca/VIENNOISE.CA)  
Suivi principal : [issue #2 — reprise et blocages](https://github.com/takatakca/VIENNOISE.CA/issues/2)  
Pull request : [PR #1 — clone / adaptation Viennoise](https://github.com/takatakca/VIENNOISE.CA/pull/1)

- Accès GitHub vérifié : droits admin/maintain/push disponibles.
- Branche applicative : `taktak/clone-pppmtl-site`, HEAD `e7c0e2d6ee2abccd88e4e30511c60bf54c93a02e`.
- PR #1 : ouverte, brouillon, mergeable, **non fusionnée**; 841 fichiers modifiés, 80 947 ajouts, 1 suppression.
- Dernier workflow observé sur ce HEAD : [CI 48726561980](https://github.com/takatakca/VIENNOISE.CA/actions/runs/48726561980), terminé avec succès.
- La branche `main` est toujours à `9bae5c4c23a362141e3e88456ab7eea32a59bc90`; son arbre contient seulement `README.md` et `COMPANY-INFORMATION.md`. Le code de la vitrine reste dans la PR.
- La réussite CI prouve que la révision construite passe les contrôles exécutés; elle ne prouve ni fusion, ni déploiement, ni santé de la production.
- Les documents du dépôt indiquent des validations locales antérieures (TypeScript, lint sans erreur, tests unitaires et audit de routes), mais elles ne remplacent pas le test du site effectivement servi.

## 3. Correctifs classés

### P0 — bloquants avant lancement

1. Confirmer le rattachement exact du marchand Clover : la fiche publique Clover historiquement observée indiquait 6284 avenue Somerled, alors que la fiche ON2GO et la fiche Uber indiquent 6280. Ne pas changer l'adresse ou le marchand sans confirmation.
2. Faire confirmer par l'opérateur les heures exactes des deux cuisines et synchroniser ON2GO, Clover, Uber Eats et le futur site.
3. Confirmer si les menus Uber plus larges sont réellement voulus pour ces cuisines ou s'ils regroupent des marques/cuisines différentes; ne rien retirer sans décision de l'opérateur.
4. Rapprocher les deux prix de gâteau entier cheesecake : le dossier de projet signale un calcul Clover de 66,58 $ contre 60,00 $ au catalogue maître. Aucun prix ne doit être changé sans validation marchande.
5. Identifier l'hébergement et la cible de préproduction Viennoise, vérifier sauvegarde, restauration, runtime, certificat et routage des deux hôtes; aucun accès opérateur n'a été établi.
6. Après autorisation distincte, fusionner/déployer uniquement le SHA validé, puis effectuer le test live de santé, des routes et du parcours sans débit.

### P1 — contenu et conversion

7. Publier une vitrine réellement déployée : produits, photos approuvées, formats pointe/entier, portions, prix par canal, coordonnées publiques, heures et deux CTA de succursale.
8. Décider si les produits supplémentaires du catalogue maître (17 lignes Desserts vs 10 produits actuellement publiés) doivent être proposés. Ne pas compléter la carte par inférence.
9. Confirmer l'offre, le programme de fidélité, les règles DUO/TRIO/COMBO, la livraison et toute condition de gâteau sur mesure avant d'ouvrir les pages correspondantes.
10. Décider si la cuisine Hochelaga doit figurer comme La Viennoise ou non.

### P2 — vérification technique restante

11. Relever depuis un réseau externe indépendant les codes HTTP, la chaîne de redirection, les entêtes, DNS autoritatif et certificat TLS.
12. Confirmer canonical, hreflang, Open Graph, JSON-LD, robots et sitemap sur les deux hôtes.
13. Exécuter PageSpeed Insights/Lighthouse et consigner LCP, INP, CLS et TTFB sur mobile et ordinateur.
14. Tester réellement les viewports 360/390 px, clavier, focus, contraste et lecteur d'écran.
15. Effectuer un test autorisé du panier/commande en environnement sandbox ou dry-run, sans débit ni commande réelle.

## 4. Google Drive — blocage d'accès

La recherche d'intégrations confirme que le connecteur Google Drive est **désactivé par l'administrateur** (`DISABLED_BY_ADMIN`, installation non disponible). Aucun outil Google Drive connecté n'est présent dans cette session. Je n'ai donc pas pu ouvrir, modifier ou remplacer le journal Drive. Aucune tentative de contournement, connexion ou modification de permission n'a été faite.

## 5. Conclusion

**NON FINALISÉ — NON LIVE.** La note est actualisée et le dépôt GitHub est mis à jour, mais la production reste sur sa page d'attente. La PR demeure en brouillon. Les décisions marchandes, l'accès d'hébergement, le rapprochement des données de succursale et la certification de production ne peuvent pas être déduits d'une inspection publique.

## Sources publiques

- https://viennoise.ca/
- https://on2go.ca/restaurants/gateaux-montreal/
- https://on2go.ca/en/restaurants/gateaux-montreal/
- https://www.clover.com/online-ordering/6280
- https://www.ubereats.com/ca-fr/store/gateaux-montreal-saint-leonard/1OAMUJcfXrSvotSCMfmKSA
- https://www.ubereats.com/ca/store/gateaux-montreal-ndg/wg1V8WYaVtax2715JCO3dw
- https://www.pppmtl.com/marques/viennoise
- https://www.patisseriedenancy.com/
- https://alatibakery.com/
