import type { Language } from "./LanguageProvider";

type Localized = Record<Language, string>;

export type DonutId =
  | "vanille" | "chocolat" | "marbre" | "pistache" | "rose"
  | "matcha" | "myrtille" | "citron" | "coco" | "chai";

export type Donut = {
  id: DonutId;
  kind: "classic" | "creation";
  name: Localized;
  description: Localized;
  nuts?: boolean;
  tile: string;
};

/** Chaque case prend la couleur du glaçage, comme un plateau de vitrine. */
export const donuts: readonly Donut[] = [
  {
    id: "vanille", kind: "classic", tile: "bg-[#FFD08A]",
    name: { fr: "Vanille", en: "Vanilla" },
    description: { fr: "Glaçage vanille lisse et brillant.", en: "Smooth, glossy vanilla glaze." },
  },
  {
    id: "chocolat", kind: "classic", tile: "bg-[#F5BFA3]",
    name: { fr: "Chocolat", en: "Chocolate" },
    description: { fr: "Glaçage cacao intense, cœur moelleux.", en: "Deep cocoa glaze, tender crumb." },
  },
  {
    id: "marbre", kind: "classic", tile: "bg-[#F0D3AE]",
    name: { fr: "Marbré", en: "Marble" },
    description: { fr: "Vanille et chocolat, pour ne pas choisir.", en: "Vanilla and chocolate, no need to choose." },
  },
  {
    id: "pistache", kind: "creation", tile: "bg-[#E3E68F]", nuts: true,
    name: { fr: "Pistache", en: "Pistachio" },
    description: { fr: "Chocolat blanc et éclats de pistache.", en: "White chocolate and chopped pistachio." },
  },
  {
    id: "rose", kind: "creation", tile: "bg-[#FFB8BE]",
    name: { fr: "Rose", en: "Rose" },
    description: { fr: "Glaçage fruité, notes florales.", en: "Fruity glaze with floral notes." },
  },
  {
    id: "matcha", kind: "creation", tile: "bg-[#C9DA8B]",
    name: { fr: "Matcha", en: "Matcha" },
    description: { fr: "Chocolat et thé vert japonais.", en: "Chocolate and Japanese green tea." },
  },
  {
    id: "myrtille", kind: "creation", tile: "bg-[#D6C0EE]",
    name: { fr: "Bleuet", en: "Blueberry" },
    description: { fr: "Glaçage au bleuet et fruits entiers.", en: "Blueberry glaze and whole berries." },
  },
  {
    id: "citron", kind: "creation", tile: "bg-[#FFE578]",
    name: { fr: "Citron", en: "Lemon" },
    description: { fr: "Glaçage citron et zestes, bien frais.", en: "Bright lemon glaze and zest." },
  },
  {
    id: "coco", kind: "creation", tile: "bg-[#A9E2E7]", nuts: true,
    name: { fr: "Coco noir", en: "Black coconut" },
    description: { fr: "Cacao noir, charbon actif et coco râpée.", en: "Black cocoa, activated charcoal, coconut." },
  },
  {
    id: "chai", kind: "creation", tile: "bg-[#FFC394]",
    name: { fr: "Chai", en: "Chai" },
    description: { fr: "Cannelle, vanille et cardamome.", en: "Cinnamon, vanilla and cardamom." },
  },
];

export const donutImage = (id: DonutId) => `/petit-bleu/donut-${id}.webp`;

export type Drink = { name: Localized; note: Localized; price: number };

export const coffees: readonly Drink[] = [
  { name: { fr: "Espresso", en: "Espresso" }, note: { fr: "Court et intense", en: "Short and intense" }, price: 3.25 },
  { name: { fr: "Americano", en: "Americano" }, note: { fr: "Espresso allongé", en: "Espresso, lengthened" }, price: 3.75 },
  { name: { fr: "Cappuccino", en: "Cappuccino" }, note: { fr: "Mousse épaisse, cacao", en: "Thick foam, cocoa" }, price: 4.75 },
  { name: { fr: "Latte", en: "Latte" }, note: { fr: "Tout en douceur", en: "Smooth and milky" }, price: 5.25 },
];

export const lattes: readonly Drink[] = [
  { name: { fr: "Chai latte", en: "Chai latte" }, note: { fr: "Cannelle, cardamome", en: "Cinnamon, cardamom" }, price: 5.75 },
  { name: { fr: "Matcha latte", en: "Matcha latte" }, note: { fr: "Sur glace", en: "Over ice" }, price: 6.25 },
  { name: { fr: "Matcha coco", en: "Coconut matcha" }, note: { fr: "Doux et frais", en: "Soft and fresh" }, price: 6.5 },
  { name: { fr: "Thé thaï", en: "Thai tea" }, note: { fr: "Épicé, lait crémeux", en: "Spiced, creamy milk" }, price: 6.25 },
  { name: { fr: "Ube latte", en: "Ube latte" }, note: { fr: "Igname violette, vanille", en: "Purple yam, vanilla" }, price: 6.5 },
  { name: { fr: "Ube matcha", en: "Ube matcha" }, note: { fr: "Violet dessous, vert dessus", en: "Purple below, green above" }, price: 6.75 },
];
