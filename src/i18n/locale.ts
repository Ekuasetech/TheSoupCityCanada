import { hasLocale } from "next-intl";
import { routing, type AppLocale } from "./routing";

export function resolveLocale(value: string | undefined): AppLocale {
  return hasLocale(routing.locales, value) ? value : routing.defaultLocale;
}
