/** Terms for custom cakes only. These are not conditions for items sold from the regular menu. */
export const customCakeTerms = {
  fr: "Prévoyez un délai de 48 heures et un acompte de 50 % pour un gâteau sur mesure.",
  en: "Custom cakes require 48 hours’ notice and a 50% deposit.",
} as const;

// No store-specific listing has been verified. Let the customer check the current pickup details in the app.
export const surpriseBags = {
  fr: {
    label: "Offre du moment",
    intro:
      "Envie de sauver un dessert de la journée ? Consultez les paniers surprise dans l’application Too Good To Go.",
    steps: [
      "Cherchez La Viennoise ou Gâteau Montréal près de chez vous.",
      "Si un panier est proposé, vérifiez le prix, l’adresse et l’heure de collecte avant de le réserver dans l’application.",
      "Présentez votre réservation sur place pendant le créneau indiqué.",
    ],
    note: "Le contenu des paniers varie selon les invendus du jour. Si vous avez une allergie, appelez la pâtisserie avant de réserver.",
    download: "Télécharger Too Good To Go",
    apple: "https://apps.apple.com/ca/app/too-good-to-go-pas-de-gaspi/id1060683933?l=fr-CA",
    google: "https://play.google.com/store/apps/details?gl=ca&hl=fr&id=com.app.tgtg",
    question: "Une question sur les paniers ?",
    menu: "Voir les gâteaux à la carte",
  },
  en: {
    label: "Current offer",
    intro:
      "Looking to save a dessert at the end of the day? Check the Too Good To Go app for Surprise Bags.",
    steps: [
      "Search for La Viennoise or Gâteau Montréal near you.",
      "If a bag is available, check its price, pickup address and time before reserving it in the app.",
      "Show your reservation at the shop during the pickup window.",
    ],
    note: "What’s in the bag depends on the day’s surplus. If you have a food allergy, call the bakery before reserving.",
    download: "Download Too Good To Go",
    apple: "https://apps.apple.com/ca/app/too-good-to-go-end-food-waste/id1060683933",
    google: "https://play.google.com/store/apps/details?gl=ca&hl=en&id=com.app.tgtg",
    question: "Questions about Surprise Bags?",
    menu: "Browse our regular cake menu",
  },
} as const;
