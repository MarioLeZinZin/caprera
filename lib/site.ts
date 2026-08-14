/**
 * Single source of truth for the pizzeria's real, verified information.
 * Everything here is taken from Caprera Pizza's own material (flyer + current site).
 * Nothing is invented. Edit values here and they propagate across the whole site.
 */

export const site = {
  name: "Caprera Pizza",
  tagline: "Plus de goût, plus de plaisir.", // real tagline from the flyer
  city: "Saint-Martin-sur-le-Pré",

  address: {
    street: "2 rue des Castors",
    postalCode: "51520",
    city: "Saint-Martin-sur-le-Pré",
    region: "Marne",
    country: "France",
    full: "2 rue des Castors, 51520 Saint-Martin-sur-le-Pré",
  },

  phone: {
    // Order line
    orderDisplay: "03 51 15 12 43",
    orderTel: "+33351151243",
    // Backup line, used only when the main line is saturated
    backupDisplay: "06 67 93 00 31",
    backupTel: "+33667930031",
  },

  email: "aoudihaithem@gmail.com",

  // Facebook page exists (referenced on the current site). The exact handle is not
  // certain from the source, so this points at a reliable Facebook search for the
  // business. Replace with the exact page URL once confirmed.
  facebook: "https://www.facebook.com/search/top?q=caprera%20pizza%20saint-martin-sur-le-pr%C3%A9",

  // Google Maps directions to the exact postal address (no invented GPS coordinates).
  directionsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=" +
    encodeURIComponent("Caprera Pizza, 2 rue des Castors, 51520 Saint-Martin-sur-le-Pré"),

  delivery: "Livraison jusqu'à 20 km autour de Saint-Martin-sur-le-Pré (selon conditions).",

  priceRange: "€€",
} as const;

/**
 * Opening hours, exactly as provided.
 * `days` uses schema.org day names for the JSON-LD generator.
 */
export const hours = [
  {
    label: "Mardi au jeudi",
    days: ["Tuesday", "Wednesday", "Thursday"],
    slots: [
      ["11:00", "14:00"],
      ["18:00", "22:30"],
    ],
    display: ["11h à 14h", "18h à 22h30"],
    closed: false,
  },
  {
    label: "Vendredi au dimanche",
    days: ["Friday", "Saturday", "Sunday"],
    slots: [
      ["11:00", "14:00"],
      ["18:00", "23:00"],
    ],
    display: ["11h à 14h", "18h à 23h"],
    closed: false,
  },
  {
    label: "Lundi",
    days: ["Monday"],
    slots: [],
    display: ["Fermé"],
    closed: true,
  },
] as const;

export type HoursBlock = (typeof hours)[number];
