import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["en", "fr"],
  defaultLocale: "en",
  localePrefix: "always",
  // English is the initial default; visitors switch explicitly and the
  // locale prefix in every URL keeps their choice while navigating.
  localeDetection: false,
});

export type AppLocale = (typeof routing.locales)[number];
