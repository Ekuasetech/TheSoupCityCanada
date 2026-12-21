/**
 * Business details for the food vendor.
 *
 * ⚠️  Only publish verified information. Leave a field `undefined` (or an
 * empty array) until the owner supplies it; the UI hides anything missing
 * instead of inventing it.
 */
export type SocialPlatform = "instagram" | "tiktok" | "facebook" | "youtube" | "pinterest";

export interface SocialLink {
  platform: SocialPlatform;
  /** Full https URL to the official profile. */
  url: string;
  /** Display handle, e.g. "@yourkitchen". */
  handle?: string;
}

export interface SiteConfig {
  /**
   * Business name — used in the logo, page titles, footer and structured data.
   */
  name: string;
  /** Short letters shown in the round logo mark and image placeholders. */
  monogram: string;
  /** How the name is set in the logo: a main line plus a small caption beneath. */
  wordmark: { main: string; caption?: string };
  /** Region served. Do not add a street address unless the owner provides one. */
  serviceArea: { region: string; country: string; countryCode: string };
  /** Ontario cities actually served for delivery / catering (local SEO). */
  serviceCities: string[];
  contact: {
    email?: string;
    /** E.164 format, e.g. "+16475550123". */
    phone?: string;
  };
  socials: SocialLink[];
  chef: {
    /** Chef / owner's public name, if they want it shown. */
    name?: string;
    /** Path under /public, e.g. "/images/chef-portrait.jpg". */
    portrait?: string;
    /**
     * Verified experience only (training, years cooking professionally,
     * food-handler certification). The About section stays hidden while empty.
     */
    qualifications: { en: string; fr?: string }[];
  };
}

export const siteConfig: SiteConfig = {
  name: "The Soup City Canada",
  monogram: "SC",
  wordmark: { main: "The Soup City", caption: "Canada" },
  serviceArea: { region: "Ontario", country: "Canada", countryCode: "CA" },
  serviceCities: [],
  contact: {
    email: undefined,
    phone: undefined,
  },
  socials: [],
  chef: {
    name: undefined,
    portrait: undefined,
    qualifications: [],
  },
};

export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"
).replace(/\/$/, "");
