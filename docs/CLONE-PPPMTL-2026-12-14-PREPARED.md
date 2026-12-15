# Clone pppmtl → VIENNOISE.CA (Gateau Montréal) — préparé 2026-12-14, approuvé Matt — Taktak

- Source re-pinnée : `takatakca/pppmtl` main `a3fbf33ece369690876ec3c7f129208b0a2b6404` (healthz live pppmtl.com = même SHA) ; recette `takatakca/BMBD.CA` `f3d61954bb458e9a1d957f804b48da31f5c90d83`.
- Payload poussé sur `clone-pppmtl-2026-12-14` : `.clone-bootstrap/apply_clone.py` + `locations-72.json` assainies (67 confirmés affichés, 5 pending « à venir » sans adresse, aucune adresse inventée, aucune référence fiscale, aucun candidat) + `clone-bootstrap.yml.txt` + `ci.yml.txt`.
- Canoniques : 450-999-4999, livraison 5,00 $, menu/prix source intacts, marque par défaut `viennoise`. README + COMPANY-INFORMATION préservés byte-identiques par le script. Exclusions : QUADRO-HOLDINGS/, mobile/, workflows ppp seulement.
- Blocage vérifié en direct 2026-12-15 : créer `.github/workflows/*` via l'app GitHub du connecteur = 403 « Resource not accessible by integration » (permission workflows toujours absente malgré l'approbation). Aucun contournement, aucun paiement, aucun courriel, aucun domaine déplacé.
- Geste exact (session GitHub Matt, 2 fichiers, contenu = les .txt du payload) : créer `.github/workflows/ci.yml` puis `.github/workflows/clone-bootstrap.yml` sur cette branche — https://github.com/takatakca/VIENNOISE.CA/new/clone-pppmtl-2026-12-14?filename=.github/workflows/clone-bootstrap.yml — le push du bootstrap déclenche le clone (binaires inclus), puis CI de la PR ; merger seulement CI verte, mergeable revérifié juste avant.
- Alternative durable : accorder « Workflows: Read and write » à l'app GitHub sur takatakca, puis Taktak crée les 2 fichiers et suit les runs.

— Taktak
