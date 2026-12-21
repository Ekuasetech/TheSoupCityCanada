import { images, type SiteImage } from "./images";

/** Gallery entries, in display order. Add new photos to /public/images/food. */
export const galleryCategories = ["rice", "soups", "proteins", "trays", "sides"] as const;

export type GalleryCategory = (typeof galleryCategories)[number];

export interface GalleryItem {
  id: string;
  image: SiteImage;
  category: GalleryCategory;
  featured?: boolean;
}

export const galleryItems: GalleryItem[] = [
  { id: "spread", image: images.spread, category: "rice", featured: true },
  { id: "soup-bowls", image: images.soupBowls, category: "soups", featured: true },
  { id: "tray-assorted", image: images.trayAssorted, category: "trays", featured: true },
  { id: "egusi-tubs", image: images.egusiTubs, category: "soups", featured: true },
  { id: "jollof-platter", image: images.jollofPlatter, category: "rice" },
  { id: "peppered-meat", image: images.pepperedMeat, category: "proteins" },
  { id: "moi-moi", image: images.moiMoi, category: "sides" },
  { id: "tray-fried-rice", image: images.trayFriedRice, category: "trays" },
  { id: "efo-riro", image: images.efoRiro, category: "soups" },
  { id: "jollof-spaghetti", image: images.jollofSpaghetti, category: "proteins" },
  { id: "tray-rice-chicken", image: images.trayRiceChicken, category: "trays" },
  { id: "vegetable-soup", image: images.vegetableSoup, category: "soups" },
  { id: "fried-rice-chicken", image: images.friedRiceChicken, category: "rice" },
  { id: "egusi-tub", image: images.egusiTub, category: "soups" },
];
