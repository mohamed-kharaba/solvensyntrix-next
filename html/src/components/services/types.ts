import type { FaqItem } from "@/components/sections/faq-section";
import type { ServiceGroup } from "@/lib/services";

/** Copy of one service page: `services.items.<slug>` in the messages. */
export interface ServiceCopy {
  /** Short name for links, breadcrumbs and the hub card. */
  name: string;
  /** One line for the hub card. */
  summary: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  /** Answer-first opening paragraph. */
  intro: string;
  includesIntro: string;
  includes: string[];
  when: string[];
  faq: FaqItem[];
}

/** Shared labels: `services.labels` in the messages. */
export interface ServiceLabels {
  includes: string;
  when: string;
  faqBadge: string;
  related: string;
  allServices: string;
  start: string;
  viewService: string;
  ctaTitle: string;
  ctaBody: string;
  startFaq: FaqItem;
  groups: Record<ServiceGroup, { title: string; body: string }>;
  more: { title: string; body: string; link: string };
}
