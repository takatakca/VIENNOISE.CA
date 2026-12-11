# Clone de pppmtl.com pour Viennoise / Gâteau Montréal — état vérifié

Méthode (directive de Matt, 2026-12-05/06) : on copie la base de code de `takatakca/pppmtl` telle quelle, puis on change seulement le logo, le nom, les textes, le menu et les données de la marque. Rien ne se réinvente.

Source copiée : `takatakca/pppmtl` @ main (clone du 2026-12-05). Copie exclue : QUADRO-HOLDINGS, mobile, notes marketing PPP (`ppp-*.md`, SOCIO, plans), `public/brand` (logo et artwork PPP), historique git. Les 5 documents de passation de PPP sont rangés dans `docs/source-pppmtl/` (référence, ne décrivent pas ce site).

## Déjà fait et vérifié (tsc 0 erreur, `vite build` OK, 294 tests verts)

| Sujet | Changement |
|---|---|
| Marque par défaut | `DEFAULT_BRAND_ID = "viennoise"` : tout hôte inconnu, dont `viennoise.ca`, est Viennoise (avant : PPP). Test mis à jour. |
| Heures | 11 h–23 h partout. Le 16 h–3 h est réservé à PPP NDG seulement (`kitchenFor`). Avant, toutes les marques de NDG héritaient du 16 h–3 h (contraire à COMPANY-INFORMATION v3). Tests ajoutés. |
| Pages encore écrites pour PPP | Garde `src/lib/brand/page-guard.ts` : /menu, /offers, /rewards, /about, /contact, /account, etc. renvoient vers l'accueil sur le site d'une autre marque, pour ne jamais afficher du contenu PPP (pizza, PPP Rewards) sous le nom de Viennoise. Chaque page sort de la liste quand elle est adaptée. |
| Mot « breuvage » | Remplacé à la place de « boisson » dans les textes de marque (`brands.ts`, `social-feed.ts`). Non touché volontairement : le catalogue PPP (`catalog.generated.ts`), car ses noms servent à fabriquer les identifiants stables des articles Clover (test `keeps the site's ids stable`). |
| Adresse Hochelaga | `README.md` : code postal corrigé H1W 3E4 → H1W 2E6 (COMPANY-INFORMATION.md et le code disent H1W 2E6). |

Données de la marque lues dans `src/config/brands.ts` (bloc `viennoise`) : nom public « Gâteau Montréal » (alias La Viennoise, Gâteaux Montréal), 10 articles Clover avec photos réelles dans `public/menu/clover/`, téléphone du groupe 450-999-4999 (repli quand `phone` est null), NDG 6280 av. Somerled H3X 2B6, Saint-Léonard 5839 rue Jean-Talon E H1S 1M4. Aucune donnée d'O'Crêpe (6284) dans le bloc Viennoise (vérifié par recherche).

## Reste à faire (ordre de priorité) — NON fait, ne pas déclarer complet

1. **Adapter chaque page PPP à la marque**, puis la retirer de `page-guard.ts` : /menu, /offers, /rewards, /contact, /about, /locations, /faq, /account… (même structure, nom, logo, textes, menu et données de Viennoise). Plusieurs centaines de références « PPP » vivent dans `src/` ; beaucoup sont des identifiants internes (`ppp-header`, `pppBusiness`) qui n'ont pas besoin de changer, les textes visibles oui.
2. **Parcours de commande** (/order, /checkout) : encore des textes PPP. Ouverts pour ne pas casser la commande, à adapter en priorité.
3. **Logo officiel** : le dépôt n'a que le logo-texte généré (`brand-mark.ts`, icône gâteau). Le fichier logo officiel de la marque est à fournir (Matt) ou à exporter de Canva (dossier client `FAFkElWOIpo`).
4. **Menu maître v3 / prix** : les 10 articles et leurs prix viennent du catalogue Clover de la source. Je n'ai pas retrouvé le fichier du catalogue maître v3 pour comparer. Les règles livraison ×1,20, ramassage DoorDash ×1,15, DUO +2,50 $ breuvage, TRIO +5 $, COMBO +7 $ ne sont pas vérifiées dans ce code.
5. **Offres et récompenses** : aucune offre Viennoise confirmée ([OFFRE] attend Matt). Aucune invention.
6. **Assets** : `src/assets` contient les photos d'ambiance de PPP (hors Clover). « Photos réelles seulement » : à remplacer par les vraies photos de la marque.
7. **Hochelaga** : heures non approuvées, donc non publiées.
8. **Liens de livraison** : drapeaux `live` (Uber Eats, DoorDash) repris de la source, non vérifiés en direct. La fiche maître indique Uber nº 2 SL déployé, NDG clos, DoorDash entreprise « Gateau » 12847317.
9. **Déploiement** : aucun déploiement fait (aucun accès Coolify dans cette session). Le site vivant viennoise.ca n'a pas pu être lu (la lecture a échoué), son état n'est pas vérifié.
10. **Base de données** : le code copié utilise PostgreSQL (`DATABASE_URL`), pas MongoDB. Aucun WordPress.

## Divergence relevée

- Fiche maître Viennoise (Drive, 2026-10-26) : adresse « actuelle » de la Viennoise = décision ouverte de Matt (3355 boul. de l'Assomption, 6241 boul. Léger fermé, adresse fiscale 6241 Léger). Le site n'affiche que NDG et Saint-Léonard (liste des 18 et scripts pub du 2026-11-13). À confirmer par Matt avant TripAdvisor et Cylex.

— Taktak

## Réglages à revoir avant tout déploiement

- `.env.example` : `PUBLIC_SITE_URL` mis à `https://viennoise.ca`. `BMO_CREDITOR_NAME=PPP Pizzeria` (virement) reste celui de PPP : nom du créancier à confirmer par Matt, rien changé sans son accord.


## État au 2026-12-06 soir (étape 2) — vérifié localement, PAS en ligne

Vérifié (build + serveur local avec l'hôte viennoise.ca, tsc 0 erreur, vitest 295 passés / 14 ignorés) :
- `/`, `/menu`, `/order` : menu de la Viennoise (gâteaux et cheesecakes, photos réelles), 0 texte « PPP » dans le contenu de la marque, téléphone 450-999-4999.
- `/contact` : 450-999-4999, 6280 Av Somerled, 5839 Rue Jean-Talon E, 11 h–23 h, itinéraire.
- `/checkout` : titre et textes au nom de la marque.
- Corrigé : les boutons Uber/DoorDash de la feuille de commande pointaient vers les pages de PPP (comparaison à DEFAULT_BRAND_ID au lieu de "ppp").
- `/offers`, `/rewards`, `/about`, `/faq`… redirigent vers `/` (garde) : aucune offre ni programme de fidélité de la Viennoise n'est documenté ([OFFRE] attendue de Matt). Rien n'est inventé.

NON vérifié / bloqué :
- Site en ligne viennoise.ca : jamais vu en direct; déploiement (Coolify) non fait, aucun accès.
- Bouton « Commander en ligne » : l'URL Clover par défaut (clover.com/online-ordering/6280) n'a pas été ouverte; à confirmer qu'elle montre les gâteaux.
- Logo officiel : seul un logo-texte généré existe (pas d'artwork dans le dépôt).
- Prix du menu maître v3 (×1,20 livraison, ×1,15 ramassage/DoorDash, DUO/TRIO/COMBO) : non appliqués ni vérifiés.
- Section « Même cuisine, d'autres restaurants » : affiche PPP Pizzeria et les autres marques du groupe. Décision de Matt : garder ou retirer.
- Google Drive déconnecté pendant cette session : notes Drive non écrites (à refaire après reconnexion).
- Questions ouvertes pour Matt : adresse actuelle de la Viennoise (3355 boul. de l'Assomption / 6241 Léger / adresse fiscale), BMO_CREDITOR_NAME, doublon Google NDG, Merchant Center 5882517788, TikTok.
- « Projet complété à 100 % » : NON atteint.
