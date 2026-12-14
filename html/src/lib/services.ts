/**
 * The service pages under /<locale>/services. Copy lives in the messages
 * (`services.items.<slug>`); this list fixes the order, the URL slug, the
 * group each page belongs to on the hub, and the contact-form inquiry type
 * (a key of `contact.types`) that its call-to-action preselects.
 */
export const SERVICES = [
  { slug: "software-development", group: "tech", contactType: "software" },
  { slug: "web-design", group: "tech", contactType: "software" },
  { slug: "mobile-app-development", group: "tech", contactType: "software" },
  { slug: "seo", group: "grow", contactType: "marketing" },
  { slug: "social-media-management", group: "grow", contactType: "marketing" },
  { slug: "paid-advertising", group: "grow", contactType: "marketing" },
] as const;

export type Service = (typeof SERVICES)[number];
export type ServiceSlug = Service["slug"];
export type ServiceGroup = Service["group"];

export const SERVICE_GROUPS: readonly ServiceGroup[] = ["tech", "grow"];

export function getService(slug: string): Service | undefined {
  return SERVICES.find((s) => s.slug === slug);
}

/** Path below the locale root: "/services" or "/services/<slug>". */
export function servicePath(slug?: string): string {
  return slug ? `/services/${slug}` : "/services";
}
