import type { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";
import { absoluteUrl, CONTENT_UPDATED } from "@/lib/site";
import { SERVICES, servicePath } from "@/lib/services";

// Public routes, relative to a locale root (""=home), with the date their
// content last changed. Use the real content date (not the build time) and
// bump it whenever the page's copy changes. Google ignores changefreq and
// priority, so they are not emitted.
const ROUTES = [
  { path: "", lastModified: CONTENT_UPDATED.home },
  { path: servicePath(), lastModified: CONTENT_UPDATED.services },
  ...SERVICES.map(({ slug }) => ({
    path: servicePath(slug),
    lastModified: CONTENT_UPDATED.services,
  })),
  { path: "/privacy-policy", lastModified: CONTENT_UPDATED.legal },
  { path: "/terms", lastModified: CONTENT_UPDATED.legal },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];

  for (const { path, lastModified } of ROUTES) {
    // Per-route hreflang map so every locale variant links to the others.
    const languages: Record<string, string> = {};
    for (const locale of routing.locales) {
      languages[locale] = absoluteUrl(`/${locale}${path}`);
    }
    languages["x-default"] = absoluteUrl(`/${routing.defaultLocale}${path}`);

    for (const locale of routing.locales) {
      entries.push({
        url: absoluteUrl(`/${locale}${path}`),
        lastModified,
        alternates: { languages },
      });
    }
  }

  return entries;
}
