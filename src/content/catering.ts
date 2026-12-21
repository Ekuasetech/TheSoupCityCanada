import { images, type SiteImage } from "./images";

/**
 * Catering offerings. Titles and descriptions live in /messages under
 * `catering.offerings.<messageKey>`.
 *
 * ⚠️ No prices are shown. Add `priceFrom` (CAD) only when the owner confirms.
 */
export const offeringIds = ["party-trays", "small-chops", "soups", "office-lunch", "events"] as const;

export type OfferingId = (typeof offeringIds)[number];
export type OfferingMessageKey = "partyTrays" | "smallChops" | "soups" | "officeLunch" | "events";

export interface Offering {
  id: OfferingId;
  messageKey: OfferingMessageKey;
  image?: SiteImage;
  /** Starting price in CAD. Leave undefined until confirmed. */
  priceFrom?: number;
}

export const offerings: Offering[] = [
  { id: "party-trays", messageKey: "partyTrays", image: images.trayAssorted },
  { id: "small-chops", messageKey: "smallChops", image: images.moiMoi },
  { id: "soups", messageKey: "soups", image: images.egusiTubs },
  { id: "office-lunch", messageKey: "officeLunch", image: images.friedRiceChicken },
  { id: "events", messageKey: "events", image: images.trayRiceChicken },
];

export function isOfferingId(value: unknown): value is OfferingId {
  return typeof value === "string" && (offeringIds as readonly string[]).includes(value);
}
