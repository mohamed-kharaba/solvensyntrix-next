import { routing } from "@/i18n/routing";

/** Production origin, no trailing slash. Falls back for local/dev builds. */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://solvensyntrix.com"
).replace(/\/$/, "");

export const siteConfig = {
  url: SITE_URL,
  name: "Solven Syntrix",
  /** Default OG image, served from /public. */
  ogImage: "/og.png",
  /** Square PNG logo (512×512) for structured data. */
  logo: "/logo-512.png",
  /** 180×180 PNG for iOS home-screen icons (iOS ignores SVG touch icons). */
  appleTouchIcon: "/apple-touch-icon.png",
  twitter: "@solvensyntrix",
  locales: routing.locales,
  defaultLocale: routing.defaultLocale,
} as const;

/**
 * Date each page's content last changed (YYYY-MM-DD). Feeds the sitemap
 * <lastmod> and the "last updated" line on the legal pages; bump it when the
 * copy changes, not on every deploy.
 */
export const CONTENT_UPDATED = {
  home: "2026-12-14",
  legal: "2026-06-11",
  services: "2026-12-14",
} as const;

/** Template values that must never be published as a real profile. */
const PLACEHOLDER_PATTERN = /#|your-?(company|handle|page)|x{4,}|example/i;

/**
 * Real social profile URL, or undefined. Rejects empty values and placeholders
 * such as "#", "https://linkedin.com/company/#" or "https://wa.me/9665XXXXXXXX"
 * so they never reach the footer or the JSON-LD sameAs list.
 */
export function socialUrl(value: string | undefined): string | undefined {
  const url = value?.trim();
  if (!url || PLACEHOLDER_PATTERN.test(url) || !/^https:\/\/[^/]+\.[^/]+\/.+/.test(url)) {
    return undefined;
  }
  return url;
}

/** Absolute URL for a path (e.g. "/en" -> "https://…/en"). */
export function absoluteUrl(path = ""): string {
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

/**
 * hreflang alternates for a localized path. Given a per-locale path builder,
 * returns { languages: { ar, en }, x-default } for <link rel="alternate">.
 */
export function languageAlternates(
  pathForLocale: (locale: string) => string,
): Record<string, string> {
  const languages: Record<string, string> = {};
  for (const locale of routing.locales) {
    languages[locale] = absoluteUrl(pathForLocale(locale));
  }
  // x-default points at the default locale's URL.
  languages["x-default"] = absoluteUrl(pathForLocale(routing.defaultLocale));
  return languages;
}
