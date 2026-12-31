2026-12-31 | Claude (cloud) | claude/zod4-20261230 → PR brouillon | revérifié en local (build, typecheck, lint, tests) ; PR ouverte pour la revue | CI, puis oui du propriétaire avant fusion
2026-12-30 | Claude (cloud) | claude/zod4-20261230 → sans PR | done | zod ^3.25.76 → ^4.6.7 (alerte haute ; audit 5 → 4 modérées) ; build node-server, typecheck, lint 0 erreur, 359 tests (18 ignorés) | Revue puis fusion si voulue ; aucun déploiement

2026-12-25 | Codex | claude/search-highlight-20261225 → PR #9 | correctif | Surlignage des accents combinés en fin de mot, deux échecs reproduits puis six tests réussis sous Node. | CI et version publique à vérifier.
2026-12-25 | Claude (mission Matt) | claude/search-highlight-20261225 → PR | PR ouverte, fusion retenue (projet Coolify, déploiement auto non vérifiable) | Surlignage de recherche décalé corrigé + 4 tests | rien à faire côté code

2026-12-21 | ChatGPT lot 6/6 | fix/reusable-tested-image-20261221 | candidat prêt, CI requise | Image CI testée réutilisable à 0299f775; archive, ID et SHA256; pas de second build VPS2 | CI complète puis reprendre projet Coolify dédié, LIVE non certifié.
2026-12-16 | Taktak (Claude) | taktak/clone-pppmtl-site → PR #1 brouillon | active | Reprise « Écran 7 » : relecture des notes GitHub (tickets #2 et #3, PR #4) et Drive, recontrôle public (viennoise.ca répond avec le menu multimarque BMBD, P0 #3 toujours ouvert), vérification des textes PPP côté client, liste de lancement mise à jour | Notes finales avec SHA poussé et CI lue; Matt : décisions 3, 5, 6, 7, 9, 12 à 16 et la nouvelle 17 (PR #1 ou PR #4 pour viennoise.ca); opérateur : Coolify/VPS2 (ticket #3)
2026-12-11 | Taktak (Claude) | taktak/clone-pppmtl-site → PR #1 brouillon | code poussé 29ff7067, notes poussées (voir SHA du commit) | /track et barre mobile sans texte PPP ni lien mort; liste de lancement du 11 décembre (12 décisions face aux notes); 353 tests verts; viennoise.ca = page d'attente, non déployé | Matt : décisions 3, 5, 7, 9, 12 à 16 et « oui » staging; lire la CI du dernier SHA
2026-12-10 | ChatGPT | taktak/clone-pppmtl-site → PR #1 | production bloquée | Offre, sur-mesure et tarifs web/mobile sur 7e82c651, parent de97f856 | Vérifier la dernière tête et les trois tâches de CI, puis la préproduction et le marchand. Voir le ticket nº 2 et la passation.
2026-12-10 | Codex | taktak/clone-pppmtl-site → PR #1 | bloqué en production | 75e7d8a2 et de97f856, image Nitro, formats, reçus et catalogue mobile, deux CI 3/3 réussies puis correction des deux adresses | Voir #2 pour le dernier SHA et vérifier les affectations, la restauration et la préproduction dans Coolify.
2026-12-10 | ChatGPT | taktak/clone-pppmtl-site → PR #1 | bloqué en production | Gâteaux Montréal, d69e94b8 et 3b80c861, panier web, reçus et PostgreSQL, CI 48674974626 réussie (3/3) | Contrôler les deux hôtes et le retour arrière dans Coolify, puis rapprocher le marchand et la livraison.
2026-12-10 | Codex | taktak/clone-pppmtl-site → PR #1 | bloqué en production | 8500bb2a, visuels des deux cheesecakes et protection des formats, contrôle Nitro ajouté dans cette relève | Vérifier la CI du dernier SHA dans le ticket nº 2, le groupe Clover commun et les hôtes dans Coolify.
2026-12-10 | Codex | PR #1 | Contrôles locaux du menu | Nom accessible du lien d’accueil aligné sur son texte, deux logos allégés, catégorie pâtisserie dans les textes français et anglais | Certifier le site public après rapprochement marchand et identification de l’hébergement.
2026-12-10 | GPT-6 | taktak/clone-pppmtl-site → PR #1 | active | Créer les notes canoniques Viennoise et réconcilier les états périmés | Après commit, relire les notes, CI et le SHA final.
2026-12-10 | Codex | taktak/clone-pppmtl-site → PR #1 | PR #1, production en attente | Logo officiel, 10 visuels Canva, accessibilité, contrôle du créancier Interac | Rapprocher les deux cheesecakes entiers et l’adresse Clover, puis vérifier la cible de déploiement. Lot publié f87ed361, CI 48658577950 verte. Deux libellés de navigation corrigés après audit.
2026-12-10 | Codex | taktak/clone-pppmtl-site → PR #1 | code 416b708, CI verte, production en attente | Gâteaux Montréal : recherche, ramassage, panier et référencement vérifiés sur mobile et ordinateur | Rapprocher 6280/6284 et les deux cheesecakes entiers avant préproduction. Voir docs/AGENT_HANDOFF.md.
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


## 2026-12-11 — Recontrôle live du domaine et mise à jour des notes (GPT-6)

- Site public revérifié : `viennoise.ca` affiche encore « Notre nouveau site arrive bientôt » et renvoie vers ON2GO; aucune preuve de déploiement de la vitrine de la PR.
- ON2GO (instantané daté du 10 décembre) : 6280 Somerled, NDG, 16 h–3 h; 5839 Jean-Talon E, Saint-Léonard, 9 h–21 h; huit gâteaux et deux cheesecakes publiés.
- Pages Uber Eats lues le 11 décembre : NDG 16 h 30–3 h 15 et Saint-Léonard 11 h–23 h; les deux rendus affichent « livraison non disponible » avant saisie d'adresse. Les deux catalogues comprennent aussi des plats de restauration générale. À confirmer avec l'opérateur, sans modifier les comptes.
- Clover `/online-ordering/6280` exige JavaScript; pas de panier ou commande soumis.
- État GitHub relu : PR #1 toujours ouverte/brouillon, HEAD `e7c0e2d6`, CI 48726561980 SUCCESS; main toujours sur `9bae5c4c`. Aucun merge ni déploiement.
- Note détaillée : `docs/agent-notes/2026-12-11-public-live-recheck.md`.
- Google Drive : connecteur vérifié `DISABLED_BY_ADMIN`, installation indisponible; aucun accès ni changement de permission possible dans cette session.
- Aucun courriel, achat, commande, paiement, fusion, déploiement, permission externe ou reset effectué. Statut **NON FINALISÉ / NON LIVE**.
