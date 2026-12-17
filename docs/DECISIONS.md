# VIENNOISE.CA — Confirmed and open decisions

## Viennoise · 10 décembre 2026 · décisions commerciales retrouvées

Ces précisions remplacent les mentions « à confirmer » correspondantes dans les anciennes notes. Les deux réponses de coordination « Re: TERMINÉ — VIENNOISE » du 6 décembre 2026 à 22 h 41 et 22 h 42 HNE ont été relues. Les liens privés restent dans le journal interne.

- L’offre du moment est Too Good To Go. Les paniers, les lieux et les créneaux dépendent de l’application. Aucun rabais sur la commande directe. Programme de fidélité en attente.
- Gâteaux sur mesure uniquement, délai de 48 heures et acompte de 50 %. Les demandes se font par téléphone. Aucun acompte perçu par le site. Avant de confirmer, vérifier nombre de parts, prix, personnalisation et allergènes. Aucun avis inventé.
- Adresses de la marque confirmées au 6280 avenue Somerled et au 5839 rue Jean-Talon Est. Téléphone 450 999-4999. Heures de 11 h à 23 h. Conserver la section « Même cuisine ». Le comptoir affiché par Clover et le routage effectif restent à vérifier séparément.
- Prix v3 du site, ramassage ×1,15 et livraison ×1,20. Le format entier est un prix de base complet. On arrondit une fois ce format au cent, puis on ajoute les extras sans les majorer, comme dans le calcul de Po Poulet. Ce dernier point est un choix d’implémentation à confirmer avant production. Le catalogue de la caisse reste inchangé. Pas de DUO, TRIO ou COMBO proposé sur ces dix desserts.

| Format hors extras | Comptoir | Ramassage web | Livraison web |
| --- | ---: | ---: | ---: |
| Pointe de gâteau | 7,99 $ | 9,19 $ | 9,59 $ |
| Gâteau entier | 58,95 $ | 67,79 $ | 70,74 $ |
| Pointe de cheesecake | 8,25 $ | 9,49 $ | 9,90 $ |
| Cheesecake entier, calcul théorique bloqué | 60,00 $ | 69,00 $ | 72,00 $ |

La carte publique ne doit proposer ni 66,58 $ ni un entier de cheesecake au prix recalculé tant que le format Clover reste en écart. Les fiches génériques d’entiers, sans choix de saveur vérifié, ne remplacent pas les deux références. Oréo est calculé sur 7,99 $ comme les sept autres gâteaux. Le prix de plateforme de 9,60 $ et le prix ON2GO de 8,00 $ relèvent de sources distinctes à rapprocher.

---

Mise à jour : 10 décembre 2026. Preuves seulement; aucune hypothèse ne vaut approbation.

## Confirmé

- Marque : Gâteau Montréal / La Viennoise.
- Logo officiel intégré à public/brand/la-viennoise.png.
- Dix produits courants publiés : huit gâteaux et deux cheesecakes.
- Prix portion snapshot : 7,99 $ gâteaux, 8,25 $ cheesecakes. Les huit gâteaux entiers sont à 58,95 $.
- CTA de commande primaire conservé dans le parcours interne /order#menu pour éviter le renvoi vers une vitrine Clover dont le comptoir n’est pas confirmé.
- /offers et /rewards protégés jusqu’à validation d’une offre et de règles de fidélité.
- BMO exige un nom de créancier explicite; aucun nom PPP n’est utilisé par défaut.
- CI #16 verte sur SHA c435f55a5325f0bd5944a6d5ad05ad2617d327af; site public toujours en attente.

## Ouvert — ne pas inférer ni modifier

- Application de la décision R-60 sur le marchand partagé de NDG. Le 6280 est confirmé, la vitrine affiche toujours 6284. Le lien de Saint-Léonard reste à établir.
- Prix entier cheesecake : 66,58 $ calcul Clover contre 60,00 $ maître v3 pour Amaretto et Pistache.
- Produits supplémentaires du catalogue maître, formats et portions.
- Canal tarifaire du site. Aucun trio ou combo pour les desserts Viennoise.
- Offre officielle, dates et conditions; existence et règles de fidélité.
- Adresse commerciale publique, cuisines à publier et affichage « Même cuisine ».
- Heures et disponibilité Uber Eats NDG.
- Créancier BMO et configuration de production, seulement si Interac est souhaité.
- Hôte/staging, SSL, runtime Node, autorisation d’accès et rollback.

## Politique de sortie

Ne pas inventer offres, fidélité, avis, délais de précommande, services sur mesure, allergènes ou disponibilité. Ne pas connecter le site à un Clover non confirmé. Ne pas effectuer de commande ni de paiement réel. Le projet n’est complet que quand le domaine sert le SHA vérifié et que les routes et le parcours de commande passent les tests sans débit réel.