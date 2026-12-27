/**
 * Les vraies informations de la boutique. C'est LE fichier à compléter avant la mise en ligne.
 *
 * Règle : tout ce qui est `null` ou `confirmed: false` s'affiche en local avec une
 * étiquette « à confirmer », et reste masqué dans le build de production.
 */

export type OpeningHours = readonly [open: number, close: number] | null;

export const business = {
  name: "Le Petit Bleu",
  city: "Moncton",
  timeZone: "America/Moncton",

  /** Ex. : "123, rue Main, Moncton (N.-B.) E1C 1B9" */
  address: null as string | null,
  /** Ex. : "506 555-0123". L'ancien +34 603 861 349 appartenait à une boutique de Madrid. */
  phone: null as string | null,
  /** Une fois l'adresse vérifiée, les commandes partent par courriel plutôt que par Instagram. */
  orderEmail: null as string | null,

  instagram: "claudine_eyram",

  hours: {
    confirmed: false,
    /** Minutes depuis minuit, de dimanche (0) à samedi (6). */
    week: [
      [13 * 60 + 30, 20 * 60 + 30],
      [11 * 60, 20 * 60 + 30],
      null,
      null,
      null,
      [13 * 60, 20 * 60 + 30],
      [17 * 60, 20 * 60 + 30],
    ] as readonly OpeningHours[],
  },

  prices: {
    confirmed: false,
    classic: 3.5,
    creation: 4.5,
    boxes: { 6: 20, 12: 38, 24: 72 },
  },
} as const;

export const isPreview = process.env.NODE_ENV !== "production" || process.env.NEXT_PUBLIC_PREVIEW === "1";
export const showPrices = business.prices.confirmed || isPreview;
export const showHours = business.hours.confirmed || isPreview;

export const instagramUrl = `https://www.instagram.com/${business.instagram}/`;
export const instagramMessageUrl = `https://ig.me/m/${business.instagram}`;
