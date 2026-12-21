export const primaryNav = [
  { href: "/", key: "home" },
  { href: "/menu", key: "menu" },
  { href: "/catering", key: "catering" },
  { href: "/gallery", key: "gallery" },
  { href: "/about", key: "about" },
  { href: "/contact", key: "contact" },
] as const;

export type NavKey = (typeof primaryNav)[number]["key"];

export function isActive(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}
