// Build an absolute site base URL from runtime config values.
// Adds https:// when the configured value has no scheme (for example "baderidris.com").
export const resolveSiteBaseUrl = (
  siteUrl?: string,
  originUrl?: string,
  fallback = "https://baderidris.com",
): string => {
  const raw = String(siteUrl || originUrl || fallback).trim();
  const withScheme = /^https?:\/\//i.test(raw) ? raw : `https://${raw}`;
  return withScheme.replace(/\/+$/, "");
};
