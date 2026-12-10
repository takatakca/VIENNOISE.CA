2026-12-10 | Taktak (Claude) | taktak/clone-pppmtl-site → PR #1 brouillon | notes poussées (voir SHA du commit) | Audit du site construit, 3 défauts corrigés (/track, « favoris », slug Uber), docs/LAUNCH-CHECKLIST.md | Matt : décisions 1–12 de la liste de lancement
2026-12-10 | Taktak (Claude) | taktak/clone-pppmtl-site → PR #1 brouillon | notes poussées (voir SHA du commit) | Analyse concurrent Mlles Gâteaux relue en direct avec prix; viennoise.ca = page provisoire vérifiée; PR #1 CI verte | Matt : décisions 1–11 de docs/BLOCAGES-MATT.md
2026-12-09 | Taktak (Claude) | taktak/clone-pppmtl-site → PR #1 brouillon | notes poussées (voir SHA du commit) | Reprise : relu GitHub/Drive, CI verte sur 2500407, liste des blocages docs/BLOCAGES-MATT.md | Matt : logo, [OFFRE], fidélité, prix v3, Clover, déploiement, adresse, BMO, « Même cuisine »
2026-12-06 | Taktak (Claude) | taktak/clone-pppmtl-site → PR #1 brouillon | code poussé SHA 04251dc | Étape 2 : /menu /order /contact /checkout adaptés, correctif liens Uber/DoorDash, FAQ, analyse concurrent | /offers /rewards (offre de Matt), logo, prix v3, déploiement, vérif en ligne ; Drive à reconnecter
2026-12-06 | Taktak (Claude) | taktak/clone-pppmtl-site → PR brouillon | PR #1 brouillon, SHA 70454d5, tests non-PostgreSQL verts |  Clone de pppmtl.com pour Viennoise : base copiée, marque par défaut, heures, garde des pages PPP | adapter /menu, /order, /contact, /offers, /rewards (voir docs/CLONE-PPP.md)


## 2026-12-09 — Correctifs CI Prettier et workflow mobile (ChatGPT)

- Point de départ vérifié : PR #1, branche `taktak/clone-pppmtl-site`, HEAD initial `14ba648921d0859e4e099bfc5831e0dde9184dcd`.
- Lecture du journal de reprise Drive 13:39 et de `docs/CLONE-PPP.md` avant intervention.
- Huit fichiers applicatifs/test corrigés uniquement pour les erreurs Prettier signalées par le run CI : `brand-store.tsx`, `location-sheet.tsx`, `order-sheet.tsx`, `delivery-address-form.tsx`, `brands.test.ts`, `page-guard.test.ts`, `facts.ts`, `routes/order.tsx`. Aucune logique métier intentionnellement changée.
- Première nouvelle CI : build et TypeScript PASS; lint réduit de 16 à 7 erreurs; tests sautés à cause du lint. Les 7 erreurs restantes étaient toutes dans `src/lib/brand/facts.ts`; corrections additionnelles poussées.
- Workflow mobile hérité supprimé : le dépôt Viennoise est un site web; aucun dossier `mobile/`, `mobile/package.json` ni `mobile/package-lock.json` n'existe sur la branche. Le workflow échouait à `setup-node` en raison du chemin de cache inexistant et ciblait une application native MontrealHub/PPP non présente dans ce dépôt. Ne pas recréer un projet mobile sans mandat.
- Commit de correction final de cette passe : `efb86b67fa6909a49c419f1321bcda4bc42de1ff`; workflow de suppression mobile : `ebffbed0ea0bb96d64c0c974911ccbefbc692650`.
- Vérification finale CI du SHA après les derniers correctifs : EN ATTENTE d'un nouveau run; le dernier run observé sur la composition précédente avait encore 7 erreurs Prettier, maintenant corrigées, mais cette correction n'est pas encore certifiée.
- Avertissements ESLint restants (21) : `react-refresh/only-export-components`, non bloquants; ne pas les supprimer mécaniquement sans refactor séparé.
- Toujours NON FINALISÉ : hébergement Mochahost/cPanel/SSL, catalogue Clover v3 complet, certification Canva, tests panier/PostgreSQL intégrés, réconciliation Uber Eats/DoorDash/Skip, déploiement et certification LIVE. Aucun merge, aucun déploiement, aucune commande/paiement réel, aucun courriel externe.
