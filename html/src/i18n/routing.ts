import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["ar", "en"],
  defaultLocale: "ar",
  // Detect the visitor's preferred language from the Accept-Language header
  // (and a stored cookie) and redirect "/" to the matching locale.
  localeDetection: true,
  // Don't send hreflang via the HTTP `Link` header. The pages already emit
  // reciprocal <link rel="alternate" hrefLang> tags (generateMetadata) and the
  // sitemap carries the same map; the middleware header pointed x-default at
  // "/" (a 307 redirect), which conflicted with both.
  alternateLinks: false,
});
