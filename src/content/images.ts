/**
 * Food photography used across the site (supplied by the owner).
 * Swap a file by replacing it in /public/images/food or pointing `src` elsewhere.
 */
export interface SiteImage {
  src: string;
  width: number;
  height: number;
  alt: { en: string; fr: string };
  /** Focal point for object-position, e.g. "50% 25%". */
  focus?: string;
}

const img = (file: string, width: number, height: number, en: string, fr: string, focus?: string): SiteImage => ({
  src: `/images/food/${file}`,
  width,
  height,
  alt: { en, fr },
  focus,
});

export const images = {
  spread: img(
    "nigerian-spread.jpg", 1200, 800,
    "A Nigerian spread: jollof rice, fried plantain, chicken, white rice with stew, beans and yam",
    "Un festin nigérian : riz jollof, plantain frit, poulet, riz blanc et sauce, haricots et igname",
  ),
  jollofPlatter: img(
    "jollof-goat-dodo-efo.jpg", 554, 554,
    "Trays of jollof rice, peppered goat meat, fried plantain and efo vegetable soup",
    "Plateaux de riz jollof, chèvre pimentée, plantain frit et soupe aux légumes efo",
  ),
  soupBowls: img(
    "soup-bowls.jpg", 1325, 1145,
    "Bowls of Nigerian soups with assorted meats and leafy greens",
    "Bols de soupes nigérianes aux viandes variées et légumes verts",
  ),
  egusiTubs: img(
    "egusi-tubs.jpg", 814, 1024,
    "Containers of egusi soup with assorted proteins",
    "Contenants de soupe egusi aux protéines variées",
  ),
  egusiTub: img(
    "egusi-tub.jpg", 736, 892,
    "A generous container of egusi soup",
    "Un généreux contenant de soupe egusi",
  ),
  vegetableSoup: img(
    "vegetable-soup-fish.jpg", 499, 480,
    "Vegetable soup with fish and palm oil",
    "Soupe aux légumes avec poisson et huile de palme",
  ),
  efoRiro: img(
    "efo-riro.jpg", 1024, 658,
    "Close-up of efo riro, a rich spinach stew",
    "Gros plan sur l'efo riro, un riche ragoût d'épinards",
  ),
  moiMoi: img(
    "moi-moi-leaves.jpg", 1500, 1125,
    "Moi moi bean pudding, some wrapped in leaves",
    "Moi moi (pouding de haricots), certains enveloppés dans des feuilles",
  ),
  trayAssorted: img(
    "party-tray-assorted.jpg", 403, 496,
    "Party trays of jollof rice, fried rice, peppered meat, fried plantain and pasta",
    "Plateaux de fête : riz jollof, riz frit, viande pimentée, plantain frit et pâtes",
  ),
  trayFriedRice: img(
    "party-tray-fried-rice.jpg", 387, 516,
    "Party trays of fried rice with mixed vegetables, jollof rice and soups",
    "Plateaux de fête de riz frit aux légumes, riz jollof et soupes",
  ),
  trayRiceChicken: img(
    "party-tray-rice-chicken.jpg", 548, 559,
    "Party trays of fried rice, jollof rice and peppered chicken",
    "Plateaux de fête de riz frit, riz jollof et poulet pimenté",
  ),
  pepperedMeat: img(
    "peppered-meat-jollof.jpg", 447, 447,
    "Trays of peppered meat and jollof rice",
    "Plateaux de viande pimentée et de riz jollof",
  ),
  jollofSpaghetti: img(
    "jollof-spaghetti-proteins.jpg", 458, 669,
    "Trays of jollof rice, spaghetti and peppered proteins",
    "Plateaux de riz jollof, spaghetti et protéines pimentées",
  ),
  friedRiceChicken: img(
    "fried-rice-chicken-trays.jpg", 480, 639,
    "Containers of fried rice topped with chicken",
    "Contenants de riz frit garni de poulet",
  ),
} satisfies Record<string, SiteImage>;
