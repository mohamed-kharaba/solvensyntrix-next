import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { siteConfig, absoluteUrl, languageAlternates } from "@/lib/site";

type TitleKey = "privacyTitle" | "termsTitle";
type DescriptionKey = "privacyDescription" | "termsDescription";

/**
 * Metadata for a secondary page (e.g. /ar/privacy-policy).
 *
 * Next.js merges metadata shallowly, so a page that sets `openGraph` replaces
 * the layout's object entirely. This builds the full Open Graph / Twitter
 * objects with the page's own URL, title and description instead of inheriting
 * the home page's.
 */
export async function secondaryPageMetadata({
  locale,
  path,
  titleKey,
  descriptionKey,
}: {
  locale: string;
  /** Path below the locale root, e.g. "/privacy-policy". */
  path: string;
  titleKey: TitleKey;
  descriptionKey: DescriptionKey;
}): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: "meta" });
  return pageMetadata({
    locale,
    path,
    title: t(titleKey),
    description: t(descriptionKey),
  });
}

/**
 * Same as secondaryPageMetadata, for pages whose title and description come
 * from another namespace (e.g. the service pages).
 */
export async function pageMetadata({
  locale,
  path,
  title,
  description,
}: {
  locale: string;
  /** Path below the locale root, e.g. "/services/seo". */
  path: string;
  /** Page name only; the layout's title template adds the brand. */
  title: string;
  description: string;
}): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: "meta" });
  const pagePath = (l: string) => `/${l}${path}`;
  const fullTitle = t("titleTemplate").replace("%s", title);
  const url = absoluteUrl(pagePath(locale));

  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: languageAlternates(pagePath),
    },
    openGraph: {
      type: "website",
      siteName: t("siteName"),
      title: fullTitle,
      description,
      url,
      locale: locale === "ar" ? "ar_SY" : "en_US",
      alternateLocale: locale === "ar" ? "en_US" : "ar_SY",
      images: [{ url: siteConfig.ogImage, width: 1200, height: 630, alt: t("ogAlt") }],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [siteConfig.ogImage],
    },
  };
}
