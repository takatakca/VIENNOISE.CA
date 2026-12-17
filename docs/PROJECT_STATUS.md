# VIENNOISE.CA — Project status

## 11 décembre 2026 · recontrôle public et état de livraison

**Statut : NON FINALISÉ — NON LIVE.** Le domaine public affiche toujours « Notre nouveau site arrive bientôt » et le CTA renvoie vers ON2GO. La vitrine construite reste sur la branche `taktak/clone-pppmtl-site`; PR #1 est ouverte et en brouillon, HEAD `e7c0e2d6`, CI 48726561980 SUCCESS 3/3. `main` reste à `9bae5c4c` et ne contient pas encore l'application. Un succès CI ne signifie pas que la production est déployée.

**Recontrôle menu :** la fiche ON2GO du 10 décembre publie NDG 16 h–3 h et Saint-Léonard 9 h–21 h. Les pages Uber Eats lues le 11 décembre indiquent respectivement 16 h 30–3 h 15 et 11 h–23 h, et affichent « livraison non disponible » dans le rendu sans adresse saisie. Les menus Uber montrent également des plats au-delà des desserts. Les heures, la livraison, le périmètre du menu et la correspondance du marchand doivent être confirmés par l'opérateur.

**Blocages P0 :** correspondance Clover 6280/6284; prix des cheesecakes entiers (écart documenté avec le catalogue maître); sélection finale des 17 lignes Desserts; décisions offre/fidélité/prix par canal; confirmation des cuisines et heures; accès et cible d'hébergement, sauvegarde/rollback/SSL; autorisation de fusion et déploiement, puis vérification des deux hôtes et test sans débit.

**Google Drive :** le connecteur est désactivé par l'administrateur et non installable; le journal Drive n'a pas pu être mis à jour. Le détail public est consigné dans [la note de recontrôle du 11 décembre](agent-notes/2026-12-11-public-live-recheck.md). Aucun courriel, achat, commande, paiement, fusion, déploiement, accès aux secrets, permission externe ou reset n'a été effectué.

---

## 10 décembre 2026 · offre et prix du site

La PR ajoute l’offre Too Good To Go, les conditions des gâteaux sur mesure et la tarification par canal. Les [décisions commerciales](DECISIONS.md) précisent la distinction entre le prix de base, le prix final web et les prix des plateformes. Le statut de production et les essais de la révision se trouvent dans la [passation](AGENT_HANDOFF.md). Les anciennes listes de décisions ci-dessous sont historiques.

---

## 10 décembre 2026, 18 h 54 HNE

**La production sert toujours la page d’attente.** Les trois tâches de la [CI de97f856](https://github.com/takatakca/VIENNOISE.CA/actions/runs/48676008693) ont réussi, y compris le serveur et l’image isolée. Sur le domaine public et www, les deux accueils répondent 200 et les 22 autres requêtes répondent 404. Voir [la dernière passation](AGENT_HANDOFF.md) pour la correction des adresses et [le ticket nº 2](https://github.com/takatakca/VIENNOISE.CA/issues/2) pour la CI du dernier SHA. La rédaction des pages de confidentialité reste à valider avant publication, notamment la boîte de contact du groupe. Aucun changement de production.

---

## État prioritaire du 10 décembre 2026 à 17 h 57 HNE

Le site public reste en attente. La [passation actuelle](AGENT_HANDOFF.md) et [le ticket nº 2](https://github.com/takatakca/VIENNOISE.CA/issues/2) remplacent les anciens SHA ci-dessous. Les deux cheesecakes entiers en écart sont à confirmer par téléphone. Dix pointes et huit gâteaux entiers sont contrôlés dans la PR. Le contrôle de version identifie désormais Viennoise. La cible historique `static-sites` reste à vérifier dans Coolify.

### État antérieur

---

Dernière réconciliation : 10 décembre 2026. Mandat Matt reçu à 17 h 03 HNE.

## État

**NON FINALISÉ — NON LIVE.** Ne pas annoncer 100 %.

Dépôt : takatakca/VIENNOISE.CA. PR #1 ouverte et en brouillon sur taktak/clone-pppmtl-site. SHA de code vérifié : c435f55a5325f0bd5944a6d5ad05ad2617d327af. La branche main reste distincte du code applicatif de la PR.

CI la plus récente : run #16, ID 48660025272, sur le SHA ci-dessus, SUCCESS. Les deux tâches sont terminées : qualité, build, TypeScript, lint, tests, PostgreSQL et isolation des tenants. Le relevé local indique 299 tests réussis et 14 tests PostgreSQL ignorés localement, couverts par le job PostgreSQL séparé.

## Implémenté dans la PR

- Identité Gâteau Montréal / La Viennoise et logo officiel dans public/brand/la-viennoise.png.
- Dix produits sélectionnés : huit gâteaux et deux cheesecakes, avec visuels rapprochés; voir VIENNOISE-VISUELS-PRIX.md.
- Recherche limitée au catalogue Viennoise, fiche, formats, panier, ramassage/caisse, contact, navigation et données structurées adaptés.
- Parcours local et contrôles d’accessibilité décrits dans AGENT_HANDOFF.md; ce n’est pas une validation de production.
- /offers et /rewards protégés faute d’offre officielle et de règles de fidélité confirmées.
- BMO_CREDITOR_NAME exige une valeur explicite; aucun défaut PPP.

## Production

La page publique https://viennoise.ca/ affiche encore « Notre nouveau site arrive bientôt » et un lien ON2GO. L’application de la PR n’est pas vérifiée comme servie par le domaine. Le dernier relevé technique du 10 décembre rapporte 404 pour /menu, /order, /contact, /healthz, /sitemap.xml et /robots.txt. Le succès CI n’est pas une preuve de déploiement.

## Décisions marchandes ouvertes

- Le bloc de marque indique 6280 avenue Somerled; la vitrine Clover publique affiche 6284. Le point de vente et l’URL de commande officiels restent à confirmer.
- Les deux cheesecakes entiers calculent 66,58 $ sur Clover contre 60,00 $ au maître v3; aucun tarif modifié.
- Le maître v3 contient 17 lignes Desserts, contre dix produits publiés. Ne pas ajouter d’articles sans sélection.
- Multiplicateurs de prix par canal, DUO/TRIO/COMBO, offre officielle, fidélité, adresse publique, liste des cuisines, affichage « Même cuisine » et heures/disponibilité Uber Eats NDG restent à confirmer.

## Hébergement

Les notes historiques citent Mochahost/cPanel. L’accès cPanel/2FA, la cible de préproduction, le runtime Node, les sauvegardes, le rollback et la vérification détaillée SSL ne sont pas établis. Aucune application Coolify de production propre à Viennoise n’est confirmée.

Voir TASK_QUEUE.md, DECISIONS.md, DEPLOYMENT.md, BLOCAGES-MATT.md, LAUNCH-CHECKLIST.md et AGENT_HANDOFF.md. Les copies docs/source-pppmtl/ sont des références héritées de PPP, pas le statut Viennoise.