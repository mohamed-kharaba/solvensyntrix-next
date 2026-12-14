import { siteConfig, absoluteUrl, socialUrl } from "@/lib/site";

const ORG_ID = `${siteConfig.url}/#organization`;
/** One WebSite node per language: /ar and /en are different URLs. */
const websiteId = (locale: string) => absoluteUrl(`/${locale}#website`);

type JsonLdNode = Record<string, unknown>;

/** Renders a schema.org graph as a server-side <script type="application/ld+json">. */
export function JsonLd({ graph }: { graph: JsonLdNode[] }) {
  const jsonLd = { "@context": "https://schema.org", "@graph": graph };
  return (
    <script
      type="application/ld+json"
      // No user input is interpolated; "<" is escaped so the payload can never
      // close the script tag.
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
      }}
    />
  );
}

interface StructuredDataProps {
  locale: string;
  description: string;
  /** Localized brand name (e.g. "سولفن سينتريكس" on Arabic pages). */
  localizedName: string;
}

/**
 * Site-wide JSON-LD (Organization + WebSite), rendered in the locale layout.
 * Helps search engines build the brand entity and connect both language
 * versions to one organization.
 */
export function StructuredData({ locale, description, localizedName }: StructuredDataProps) {
  // Only real, confirmed profile URLs. Placeholders like
  // "https://linkedin.com/company/#" are dropped by socialUrl().
  const sameAs = [
    socialUrl(process.env.NEXT_PUBLIC_SOCIAL_LINKEDIN),
    socialUrl(process.env.NEXT_PUBLIC_SOCIAL_INSTAGRAM),
    socialUrl(process.env.NEXT_PUBLIC_SOCIAL_FACEBOOK),
  ].filter((u): u is string => Boolean(u));

  const graph: JsonLdNode[] = [
    {
      "@type": "Organization",
      "@id": ORG_ID,
      name: siteConfig.name,
      // The Arabic brand name shown on the site.
      alternateName: ["سولفن سينتريكس"],
      url: siteConfig.url,
      logo: {
        "@type": "ImageObject",
        "@id": `${siteConfig.url}/#logo`,
        url: absoluteUrl(siteConfig.logo),
        contentUrl: absoluteUrl(siteConfig.logo),
        width: 512,
        height: 512,
        caption: siteConfig.name,
      },
      image: absoluteUrl(siteConfig.ogImage),
      description,
      email: "info@solvensyntrix.com",
      knowsLanguage: ["ar", "en"],
      ...(sameAs.length > 0 ? { sameAs } : {}),
    },
    {
      "@type": "WebSite",
      "@id": websiteId(locale),
      url: absoluteUrl(`/${locale}`),
      name: localizedName,
      alternateName: siteConfig.name === localizedName ? undefined : siteConfig.name,
      description,
      inLanguage: locale,
      publisher: { "@id": ORG_ID },
    },
  ];

  return <JsonLd graph={graph} />;
}

interface ServiceCard {
  number: string;
  title: string;
  points: string[];
}

/**
 * Service + OfferCatalog for the home page, built from the same "What we build"
 * cards the visitor sees, so the markup always matches the visible copy.
 */
export function ServicesStructuredData({
  locale,
  pageName,
  catalogName,
  cards,
}: {
  locale: string;
  /** The home page title. */
  pageName: string;
  catalogName: string;
  cards: ServiceCard[];
}) {
  const pageUrl = absoluteUrl(`/${locale}`);
  const separator = locale === "ar" ? "، " : ", ";
  const services: JsonLdNode[] = cards.map((card) => ({
    "@type": "Service",
    "@id": `${pageUrl}#service-${card.number}`,
    name: card.title,
    description: card.points.join(separator),
    serviceType: card.title,
    provider: { "@id": ORG_ID },
    areaServed: { "@type": "Country", name: locale === "ar" ? "سوريا" : "Syria" },
    inLanguage: locale,
  }));

  const catalogId = `${pageUrl}#services`;
  const graph: JsonLdNode[] = [
    ...services,
    {
      "@type": "OfferCatalog",
      "@id": catalogId,
      name: catalogName,
      inLanguage: locale,
      itemListElement: services.map((s) => ({ "@id": s["@id"] })),
    },
    {
      "@type": "WebPage",
      "@id": `${pageUrl}#webpage`,
      url: pageUrl,
      name: pageName,
      inLanguage: locale,
      isPartOf: { "@id": websiteId(locale) },
      about: { "@id": ORG_ID },
      mainEntity: { "@id": catalogId },
    },
  ];

  return <JsonLd graph={graph} />;
}

/** WebPage + BreadcrumbList for a secondary page such as the legal pages. */
export function PageStructuredData({
  locale,
  path,
  name,
  homeName,
  dateModified,
}: {
  locale: string;
  /** Path below the locale root, e.g. "/privacy-policy". */
  path: string;
  name: string;
  homeName: string;
  dateModified?: string;
}) {
  const url = absoluteUrl(`/${locale}${path}`);
  const graph: JsonLdNode[] = [
    {
      "@type": "WebPage",
      "@id": `${url}#webpage`,
      url,
      name,
      inLanguage: locale,
      isPartOf: { "@id": websiteId(locale) },
      publisher: { "@id": ORG_ID },
      breadcrumb: { "@id": `${url}#breadcrumb` },
      ...(dateModified ? { dateModified } : {}),
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${url}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: homeName, item: absoluteUrl(`/${locale}`) },
        { "@type": "ListItem", position: 2, name },
      ],
    },
  ];

  return <JsonLd graph={graph} />;
}

interface Crumb {
  name: string;
  /** Absolute URL; omitted for the current page (the last crumb). */
  item?: string;
}

function breadcrumbList(id: string, crumbs: Crumb[]): JsonLdNode {
  return {
    "@type": "BreadcrumbList",
    "@id": id,
    itemListElement: crumbs.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      ...(c.item ? { item: c.item } : {}),
    })),
  };
}

/**
 * Services hub (/<locale>/services): CollectionPage listing the service pages,
 * plus its breadcrumb. Names and URLs match the visible cards.
 */
export function ServicesHubStructuredData({
  locale,
  name,
  description,
  homeName,
  services,
  dateModified,
}: {
  locale: string;
  name: string;
  description: string;
  homeName: string;
  services: { name: string; path: string }[];
  dateModified: string;
}) {
  const url = absoluteUrl(`/${locale}/services`);
  const graph: JsonLdNode[] = [
    {
      "@type": "CollectionPage",
      "@id": `${url}#webpage`,
      url,
      name,
      description,
      inLanguage: locale,
      isPartOf: { "@id": websiteId(locale) },
      publisher: { "@id": ORG_ID },
      breadcrumb: { "@id": `${url}#breadcrumb` },
      dateModified,
      mainEntity: {
        "@type": "ItemList",
        itemListElement: services.map((s, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: s.name,
          url: absoluteUrl(`/${locale}${s.path}`),
        })),
      },
    },
    breadcrumbList(`${url}#breadcrumb`, [
      { name: homeName, item: absoluteUrl(`/${locale}`) },
      { name },
    ]),
  ];

  return <JsonLd graph={graph} />;
}

/**
 * One service page: Service (provided by the Organization), its WebPage and
 * the Home > Services > page breadcrumb. The FAQ markup is rendered by the
 * FAQ block itself so it always matches the visible questions.
 */
export function ServicePageStructuredData({
  locale,
  path,
  name,
  description,
  homeName,
  hubName,
  dateModified,
}: {
  locale: string;
  /** Path below the locale root, e.g. "/services/seo". */
  path: string;
  name: string;
  description: string;
  homeName: string;
  hubName: string;
  dateModified: string;
}) {
  const url = absoluteUrl(`/${locale}${path}`);
  const graph: JsonLdNode[] = [
    {
      "@type": "Service",
      "@id": `${url}#service`,
      name,
      serviceType: name,
      description,
      url,
      provider: { "@id": ORG_ID },
      inLanguage: locale,
    },
    {
      "@type": "WebPage",
      "@id": `${url}#webpage`,
      url,
      name,
      description,
      inLanguage: locale,
      isPartOf: { "@id": websiteId(locale) },
      publisher: { "@id": ORG_ID },
      about: { "@id": `${url}#service` },
      breadcrumb: { "@id": `${url}#breadcrumb` },
      dateModified,
    },
    breadcrumbList(`${url}#breadcrumb`, [
      { name: homeName, item: absoluteUrl(`/${locale}`) },
      { name: hubName, item: absoluteUrl(`/${locale}/services`) },
      { name },
    ]),
  ];

  return <JsonLd graph={graph} />;
}
