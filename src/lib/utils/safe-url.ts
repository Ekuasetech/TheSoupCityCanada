/**
 * Validation for URLs that come from external data (the Biqbaq API).
 * Only HTTPS URLs on explicitly trusted hosts are allowed through.
 */
export function getAllowedHosts(): string[] {
  return (process.env.BIQBAQ_ALLOWED_HOSTS ?? "")
    .split(",")
    .map((h) => h.trim().toLowerCase())
    .filter(Boolean);
}

function hostMatches(hostname: string, allowed: string[]): boolean {
  const host = hostname.toLowerCase();
  return allowed.some((a) => host === a);
}

/**
 * Returns the URL string unchanged if it is a well-formed HTTPS URL whose
 * host is on the allowlist; otherwise `undefined`.
 */
export function toTrustedHttpsUrl(
  value: unknown,
  allowed: string[] = getAllowedHosts(),
): string | undefined {
  if (typeof value !== "string" || value.length === 0 || value.length > 2048) {
    return undefined;
  }
  let url: URL;
  try {
    url = new URL(value);
  } catch {
    return undefined;
  }
  if (url.protocol !== "https:") return undefined;
  if (url.username || url.password) return undefined;
  if (!hostMatches(url.hostname, allowed)) return undefined;
  // Return the original string so we link to the exact canonical URL.
  return value;
}
