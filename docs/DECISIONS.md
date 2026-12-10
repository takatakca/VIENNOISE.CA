# VIENNOISE.CA — Confirmed and open decisions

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