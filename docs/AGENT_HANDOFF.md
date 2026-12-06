# VIENNOISE.CA — AGENT HANDOFF (lire en premier)

## 2026-12-06 — Clone de pppmtl.com, étape 1 (branche `taktak/clone-pppmtl-site`, PR brouillon)

- Base de code de `takatakca/pppmtl` copiée ; marque par défaut = Viennoise ; heures 11 h–23 h ; garde sur les pages encore PPP. Détail, preuves et reste à faire : [`docs/CLONE-PPP.md`](CLONE-PPP.md).
- SHA poussé avant cette note : 70454d5. Vérifié : `tsc --noEmit` 0 erreur, `vite build` OK, `vitest` 294 verts / 14 ignorés (tests PostgreSQL sans base).
- NON vérifié : site vivant viennoise.ca, déploiement Coolify, prix v3, liens Uber/DoorDash en direct.
- Prochaine action exacte : adapter /menu puis /order, /checkout, /contact, /offers, /rewards (retirer chaque page de `src/lib/brand/page-guard.ts` au même commit). Logo officiel et offre du moment : en attente de Matt.
- Les documents de passation de PPP sont dans `docs/source-pppmtl/` (référence seulement).

— Taktak
