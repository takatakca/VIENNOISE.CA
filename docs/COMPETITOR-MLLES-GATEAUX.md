# Analyse d'un concurrent direct : Mlles Gâteaux (Montréal)

Signé Taktak. Source : https://www.mllesgateaux.com/ lu en direct le 2026-12-06 (une seule lecture de la page d'accueil ; rien d'autre n'a été vérifié).

## Ce que le concurrent affiche (vérifié sur la page)
- Navigation : Services, Créations (galerie), Mlles (à propos), Contact, Panier, Boutique en ligne.
- Précommandes en ligne : gâteaux d'anniversaire, cake pops, cupcakes, bûche de Noël. Boutique : gâteaux, cupcakes, pâtisseries, tartes, viennoiseries, petits fours à la douzaine, bougies.
- Gâteau sur mesure : forme, saveur/garniture, couverture, décoration; occasions (anniversaire, mariage, baptême, baby shower). Délai : 48 h pour une précommande, 14 jours minimum pour du sur mesure.
- Environ 16 témoignages, adresse 363 rue Villeray, téléphone 514 903 6553, collection pour cafés/restaurants.
- Absent chez lui : heures précises, livraison, allergènes, cartes-cadeaux, FAQ, acompte.

## Ce que nous avons déjà et pas lui (vérifié dans notre code)
Heures publiées (11 h–23 h), 3 cuisines avec adresses, livraison Uber Eats/DoorDash, commande en ligne directe, bilingue FR/EN, données structurées schema.org.

## Ajouté dans cette PR
FAQ factuelle sur la page de la marque + FAQPage schema.org, construite seulement à partir des données approuvées (heures, adresses, téléphone, liens de commande). Le concurrent n'a pas de FAQ.

## Écarts NON comblés : il faut une décision ou une donnée de Matt (rien n'est inventé)
1. Gâteau sur mesure : acceptons-nous des commandes sur mesure, avec quel délai, quel acompte ? (le concurrent affiche 14 jours).
2. Allergènes et options (sans gluten, végane) pour nos gâteaux.
3. Témoignages : seulement de vrais avis clients, avec permission.
4. Galerie « créations » : photos réelles seulement.
5. Offre pour cafés/restaurants (vente en gros) : oui ou non.
