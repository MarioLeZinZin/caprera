/**
 * MENU — faithfully transcribed from Caprera Pizza's own flyer.
 *
 * ✅ Product names and ingredients are transcribed verbatim from the flyer.
 * ⚠️ PRICES: the flyer scan is compressed and per-pizza euro values are not
 *    all legible with certainty. To respect "never invent a price", pizzas use
 *    a per-size "from" tier (clearly printed on the flyer) rather than 37 guessed
 *    individual prices. Formule/roulé/sandwich prices below ARE printed clearly.
 *    → Owner: confirm the numbers marked `// verify` and adjust here in one place.
 */

export type Pizza = { name: string; ingredients: string; signature?: boolean };

export type PizzaBase = {
  id: string;
  title: string;
  kicker: string;
  /** Per-size starting prices (euros). Sizes: 29cm Junior / 33cm Senior / 40cm Mega */
  from: { junior: number; senior: number; mega: number };
  pizzas: Pizza[];
};

export const pizzaBases: PizzaBase[] = [
  {
    id: "tomate",
    title: "Base tomate",
    kicker: "Sauce tomate & mozzarella",
    from: { junior: 8, senior: 11.5, mega: 16 }, // verify (à partir de, à emporter)
    pizzas: [
      { name: "Marguerita", ingredients: "Tomate, mozzarella, olives, origan" },
      { name: "Napolitaine", ingredients: "Tomate, mozzarella, anchois, câpres, olives" },
      { name: "Reine", ingredients: "Tomate, mozzarella, jambon, champignons", signature: true },
      { name: "Campione", ingredients: "Tomate, mozzarella, bœuf haché, champignons, œuf" },
      { name: "Calzone", ingredients: "Chausson — tomate, mozzarella ou bœuf haché, œuf" },
      { name: "Al Thono", ingredients: "Tomate, mozzarella, thon, poivrons, oignons, olives, œuf" },
      { name: "Calabraise", ingredients: "Tomate, mozzarella, chorizo, poivrons, oignons, olives, œuf" },
      { name: "Andrellini", ingredients: "Tomate, mozzarella, jambon, chèvre, poivrons, oignons, persillade" },
      { name: "Orientale", ingredients: "Tomate, mozzarella, merguez, poivrons, oignons, œuf, olives" },
      { name: "Boursin", ingredients: "Tomate, mozzarella, bœuf haché, oignons, boursin, ail, fines herbes" },
      { name: "4 Fromages", ingredients: "Tomate, mozzarella, gorgonzola, reblochon, chèvre, parmesan", signature: true },
      { name: "Fajitas", ingredients: "Tomate, mozzarella, poulet, oignons, poivrons, olives" },
      { name: "4 Saisons", ingredients: "Tomate, mozzarella, jambon, champignons, poivrons, olives" },
      { name: "Casa Nova", ingredients: "Tomate, mozzarella, bœuf haché, chorizo, merguez, œuf" },
      { name: "Campagnarde", ingredients: "Tomate, mozzarella, pommes de terre, reblochon" },
      { name: "Oslo", ingredients: "Tomate, mozzarella, saumon fumé, crème fraîche" },
      { name: "Grec", ingredients: "Tomate, mozzarella, viande de kebab, poivrons, oignons, olives" },
      { name: "Raclette", ingredients: "Tomate, mozzarella, jambon, pommes de terre, raclette" },
      { name: "Julietta", ingredients: "Tomate, mozzarella, jambon, chorizo, champignons, gorgonzola" },
      { name: "Végétarienne", ingredients: "Tomate, mozzarella, pommes de terre, champignons, poivrons, oignons" },
      { name: "Pavaroti", ingredients: "Tomate, mozzarella, bœuf haché, chorizo, raclette" },
      { name: "Chilli Thaï", ingredients: "Tomate, mozzarella, bœuf haché, poivrons, oignons, sauce chilli thaï" },
      { name: "BBQ", ingredients: "Tomate, mozzarella, bœuf haché, pommes de terre, sauce BBQ" },
    ],
  },
  {
    id: "creme",
    title: "Base crème fraîche",
    kicker: "Crème fraîche & mozzarella",
    from: { junior: 8, senior: 11.5, mega: 16 }, // verify (à partir de, à emporter)
    pizzas: [
      { name: "Rimini", ingredients: "Crème fraîche, mozzarella, poulet, gorgonzola, champignons" },
      { name: "Milano", ingredients: "Crème fraîche, mozzarella, lardons, pommes de terre, champignons, oignons" },
      { name: "Tartiflette", ingredients: "Crème fraîche, mozzarella, lardons, pommes de terre, reblochon", signature: true },
      { name: "Capri", ingredients: "Crème fraîche, mozzarella, bœuf haché, pommes de terre, gorgonzola" },
      { name: "Pomodorra", ingredients: "Crème fraîche, mozzarella, poulet, pommes de terre, chèvre, oignons" },
      { name: "Chèvre Miel", ingredients: "Crème fraîche, mozzarella, chèvre, miel", signature: true },
      { name: "Anglaise", ingredients: "Crème fraîche, mozzarella, lardons, jambon, bœuf haché, merguez" },
      { name: "Bretonne", ingredients: "Crème fraîche, mozzarella, jambon, chèvre, tomates" },
      { name: "Bari", ingredients: "Crème fraîche, mozzarella, jambon, bacon grillé, reblochon" },
      { name: "Hawaïenne", ingredients: "Crème fraîche, mozzarella, jambon, ananas" },
      { name: "Charcutière", ingredients: "Crème fraîche, mozzarella, bacon américaine, lardons, chorizo" },
      { name: "Savoyard", ingredients: "Crème fraîche, mozzarella, pommes de terre, jambon, chèvre" },
      { name: "Roma", ingredients: "Crème fraîche, mozzarella, pommes de terre, jambon, oignons, raclette" },
      { name: "California", ingredients: "Crème fraîche, mozzarella, pommes de terre, bœuf haché, raclette" },
    ],
  },
  {
    id: "exclusives",
    title: "Recettes exclusives",
    kicker: "Les créations de la maison",
    from: { junior: 10, senior: 13.5, mega: 19 }, // verify (à partir de, à emporter)
    pizzas: [
      { name: "La Boisée", ingredients: "Tomate, mozzarella, poulet, pommes de terre, oignons, sauce boisée", signature: true },
      { name: "Curry Madras", ingredients: "Sauce curry, mozzarella, poulet, oignons, cheddar" },
      { name: "Dijonnais", ingredients: "Sauce moutarde à l'ancienne, mozzarella, poulet, champignons, gorgonzola" },
      { name: "Mexico", ingredients: "Sauce barbecue, mozzarella, bœuf haché, oignons" },
      { name: "Istanbul", ingredients: "Crème fraîche, mozzarella, viande de kebab, cheddar, tomates, sauce boisée" },
      { name: "Venezia", ingredients: "Tomate, mozzarella, bacon grillé, champignons, raclette" },
      { name: "Massimo", ingredients: "Crème fraîche, mozzarella, bœuf haché, bacon, chèvre, champignons", signature: true },
      { name: "Provençale", ingredients: "Tomate, mozzarella, bœuf haché, copeaux de parmesan" },
      { name: "Frenchy", ingredients: "Crème fraîche, mozzarella, bœuf haché, poulet, boursin, cheddar" },
      { name: "Delija", ingredients: "Crème fraîche, mozzarella, poulet, pommes de terre" },
      { name: "Algérienne", ingredients: "Sauce chili thaï, mozzarella, poulet, chorizo, poivrons" },
      { name: "Pimento", ingredients: "Crème fraîche, mozzarella, jambon, champignons, chèvre" },
      { name: "San Piétro", ingredients: "Crème fraîche, mozzarella, jambon, champignons, chèvre" },
      { name: "Maestro", ingredients: "Sauce andalouse, mozzarella, viande hachée, chorizo, oignons" },
      { name: "Al Pesto", ingredients: "Crème pesto, mozzarella, poulet, pommes de terre" },
      { name: "Mexicaine", ingredients: "Crème fraîche, mozzarella, bœuf haché, poivrons, oignons, sauce curry madras" },
    ],
  },
];

/** Pizza sizes shown as a legend above the pizza lists. */
export const pizzaSizes = [
  { key: "junior", label: "Junior", diameter: "29 cm" },
  { key: "senior", label: "Senior", diameter: "33 cm" },
  { key: "mega", label: "Mega", diameter: "40 cm" },
] as const;

/** Roulés — sandwich farci de pâte à pizza, gratiné au four. 8,50 € · +1 € boisson 33cl */
export const roules = {
  price: 8.5,
  drink: 1,
  items: [
    { name: "Thaïlandais", ingredients: "Poulet, pommes de terre, oignons, sauce boisée" },
    { name: "NYC", ingredients: "Bœuf haché, bacon, oignons" },
    { name: "Mexicain", ingredients: "Bœuf haché, oignons, boursin" },
    { name: "Le Marseillais", ingredients: "Merguez, poivrons, oignons" },
    { name: "Le Carnivore", ingredients: "Poulet, viande hachée, jambon, mozzarella" },
    { name: "Hot Peppers", ingredients: "Sauce chili thaï, mozzarella, poulet, chorizo, poivrons" },
    { name: "Bollywood", ingredients: "Sauce curry, mozzarella, poulet, pomme de terre, poivrons" },
    { name: "Turc", ingredients: "Sauce blanche, kebab, oignons, poivrons, mozzarella" },
    { name: "Papel", ingredients: "Base crème, pommes de terre, jambon, mozzarella, raclette" },
    { name: "Miel", ingredients: "Base crème, poulet, mozzarella, chèvre, miel" },
    { name: "Dallas", ingredients: "Sauce algérienne, mozzarella, viande hachée, merguez, poivrons, cheddar" },
    { name: "Boursin", ingredients: "Poulet, viande hachée, cheddar, mozzarella, boursin" },
    { name: "Brooklyne", ingredients: "Sauce BBQ, viande hachée, pommes de terre, oignons, cheddar, mozzarella" },
  ],
};

/** Sandwichs au four — 8,50 € · +1 € boisson 33cl · avec frites */
export const sandwichs = {
  price: 8.5,
  drink: 1,
  items: [
    { name: "L'Oriental", ingredients: "Salade, tomates, oignons, poulet, poivrons, olives, cheddar" },
    { name: "Le Boisée", ingredients: "Salade, tomates, oignons, sauce boisé, poulet, cheddar" },
    { name: "Le Musclé", ingredients: "Salade, tomates, oignons, merguez, cheddar râpé" },
    { name: "Le Bolo", ingredients: "Salade, tomates, oignons, bœuf haché à la bolognaise" },
    { name: "Montagniard", ingredients: "Salade, tomates, oignons, poulet, reblochon" },
    { name: "Fermier", ingredients: "Salade, tomates, oignons, poulet, bacon, raclette" },
    { name: "Boursin", ingredients: "Salade, tomates, oignons, poulet, fromage à boursin" },
    { name: "Parisien", ingredients: "Salade, tomates, oignons, poulet, champignons de paris" },
    { name: "Crousty", ingredients: "Salade, tomates, oignons, poulet, tenders, raclette" },
    { name: "Kebab", ingredients: "Salade, tomates, oignons, viande de kebab" },
  ],
};

/** Menu Midi — 12 € chacun */
export const menuMidi = {
  price: 12,
  items: [
    { name: "Pizza", detail: "1 pizza junior + 1 brownie + 1 boisson 33cl" },
    { name: "Salade", detail: "1 salade + 1 brownie + 1 boisson 33cl" },
    { name: "Pâtes", detail: "1 plat de pâtes + 1 brownie + 1 boisson 33cl" },
    { name: "Roulé", detail: "1 roulé + 1 brownie + 1 boisson 33cl" },
    { name: "Gratin", detail: "1 gratin + 1 brownie + 1 boisson 33cl" },
    { name: "Sandwich", detail: "1 sandwich au choix + frites + 1 brownie + 1 boisson 33cl" },
  ],
};

/** Menu Bambino */
export const menuBambino = {
  contents: ["5 nuggets", "Frites", "Capri-Sun", "Compote"],
};

/** Sides & extras (transcribed; prices where legible on the flyer). */
export const salades = [
  { name: "Salade Fraîcheur", ingredients: "Salade fraîche, servie avec pain" },
  { name: "Chèvre Chaud", ingredients: "Salade, tomates, chèvre chaud sur toast, pommes de terre, persillé, lardons" },
  { name: "Niçoise", ingredients: "Salade, tomates, thon, poivrons, œuf, olives, pommes de terre" },
  { name: "Al Pollo", ingredients: "Salade, tomates, poulet, pommes de terre, œuf, cheddar" },
  { name: "César", ingredients: "Salade, tomates, poulet, croûtons, parmesan" },
  { name: "Salade Grecque", ingredients: "Salade, tomates, oignons, poivrons, olives, feta" },
];

export const pates = [
  { name: "Carbonara", ingredients: "Penne al dente, lardons, crème fraîche, oignons, parmesan" },
  { name: "Fromages 4", ingredients: "Penne al dente, crème fraîche, sauce 4 fromages" },
  { name: "Al Salmon", ingredients: "Penne al dente, crème fraîche, saumon" },
  { name: "Bolognaise", ingredients: "Penne al dente, sauce à base de tomate et de bœuf haché" },
  { name: "Du Chef", ingredients: "Penne al dente, crème fraîche, champignons de paris, poulet, saumon" },
];

export const gratins = [
  { name: "Dauphinois", ingredients: "Crème fraîche, pommes de terre, lardons, fromage gratiné" },
  { name: "Savoyard", ingredients: "Crème fraîche, pommes de terre, lardons, reblochon, fromage gratiné" },
  { name: "Fermier", ingredients: "Crème fraîche, pommes de terre, poulet, oignons, fromage gratiné" },
  { name: "Marin", ingredients: "Crème fraîche, pommes de terre, saumon, fromage gratiné" },
  { name: "Boisé", ingredients: "Crème fraîche, pommes de terre, champignons de paris, poulet, fromage gratiné" },
];

export const desserts = [
  { name: "Brownie", ingredients: "Fondant chocolat" },
  { name: "Tarte au citron", ingredients: "Tarte au citron meringuée" },
  { name: "Tarte au Daim", ingredients: "Caramel & éclats de Daim" },
  { name: "Tiramisu", ingredients: "Café & mascarpone" },
];

export const glaces = [
  { name: "Häagen-Dazs", ingredients: "Le pot de 100 ml" },
  { name: "Ben & Jerry's", ingredients: "Le pot de 500 ml" },
];

export const boissons = [
  { name: "Sodas", ingredients: "Coca, Coca Zero, Fanta, Oasis… 33cl · 1L5 · Maxi 2L" },
  { name: "Eau", ingredients: "Plate ou pétillante" },
];
