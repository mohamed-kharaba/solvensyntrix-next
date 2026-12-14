import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle } from "lucide-react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { AnimatedSection } from "@/components/animated-section";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ContactLink } from "@/components/contact-link";
import { Section } from "@/components/section";
import { BusinessModelSection } from "@/components/sections/business-model-section";
import { FaqBlock } from "@/components/sections/faq-section";
import { Footer } from "@/components/sections/footer";
import { Navbar } from "@/components/sections/navbar";
import { ServiceCta } from "@/components/services/service-cta";
import type { ServiceCopy, ServiceLabels } from "@/components/services/types";
import { ServicePageStructuredData } from "@/components/structured-data";
import { pageMetadata } from "@/lib/page-metadata";
import { getService, SERVICES, servicePath } from "@/lib/services";
import { CONTENT_UPDATED } from "@/lib/site";

interface PageProps {
  params: Promise<{ locale: string; slug: string }>;
}

// Only the slugs listed in SERVICES exist; anything else is a real 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return SERVICES.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  const t = await getTranslations({ locale, namespace: "services" });
  const copy = (t.raw("items") as Record<string, ServiceCopy>)[slug];
  if (!copy) return {};
  return pageMetadata({
    locale,
    path: servicePath(slug),
    title: copy.metaTitle,
    description: copy.metaDescription,
  });
}

export default async function ServicePage({ params }: PageProps) {
  const { locale, slug } = await params;
  const service = getService(slug);
  if (!service) notFound();
  setRequestLocale(locale);

  const [t, tMeta, tFooter, tModel] = await Promise.all([
    getTranslations({ locale, namespace: "services" }),
    getTranslations({ locale, namespace: "meta" }),
    getTranslations({ locale, namespace: "footer" }),
    getTranslations({ locale, namespace: "businessModel" }),
  ]);
  const all = t.raw("items") as Record<string, ServiceCopy>;
  const copy = all[slug];
  const labels = t.raw("labels") as ServiceLabels;
  const path = servicePath(slug);
  const related = SERVICES.filter((s) => s.group === service.group && s.slug !== slug);

  return (
    <>
      <ServicePageStructuredData
        locale={locale}
        path={path}
        name={copy.name}
        description={copy.metaDescription}
        homeName={tMeta("homeBreadcrumb")}
        hubName={t("hub.breadcrumb")}
        dateModified={CONTENT_UPDATED.services}
      />
      <Navbar locale={locale} />
      <main className="overflow-hidden">
        <section className="relative bg-canvas px-6 pb-10 pt-10 lg:px-8 lg:pt-14">
          <div className="relative mx-auto max-w-300">
            <Breadcrumbs
              locale={locale}
              items={[
                { label: tMeta("homeBreadcrumb"), href: `/${locale}` },
                { label: t("hub.breadcrumb"), href: `/${locale}${servicePath()}` },
                { label: copy.name },
              ]}
            />
            <AnimatedSection variant="rise" className="mt-6">
              <span className="mb-6 inline-flex items-center rounded-ds-full border border-hairline-strong bg-surface-elevated px-3 py-1 font-sans text-xs text-body-text">
                {labels.groups[service.group].title}
              </span>
              <h1 className="max-w-3xl font-display text-[clamp(2.2rem,5vw,4rem)] leading-[1.05] tracking-tight text-ink">
                {copy.h1}
              </h1>
              <p className="mt-6 max-w-2xl font-body text-lg leading-relaxed text-body-text">
                {copy.intro}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <ContactLink
                  locale={locale}
                  type={service.contactType}
                  className="inline-flex h-11 items-center gap-2 rounded-ds-md bg-ink px-5 font-sans text-sm font-medium text-canvas transition-colors hover:bg-surface-light"
                >
                  {labels.start}
                  <ArrowRight size={15} aria-hidden className="rtl:-scale-x-100" />
                </ContactLink>
                <Link
                  href={`/${locale}${servicePath()}`}
                  className="inline-flex h-11 items-center rounded-ds-md border border-hairline-strong bg-surface-elevated px-5 font-sans text-sm font-medium text-ink transition-colors hover:bg-surface-card"
                >
                  {labels.allServices}
                </Link>
              </div>
            </AnimatedSection>
          </div>
        </section>

        <Section>
          <div className="grid gap-px overflow-hidden rounded-ds-lg border border-hairline-strong bg-hairline lg:grid-cols-2">
            <AnimatedSection variant="fade-up" className="bg-surface-card p-8 lg:p-10">
              <h2 className="font-display text-[clamp(1.6rem,3vw,2.2rem)] leading-tight tracking-tight text-ink">
                {labels.includes}
              </h2>
              <p className="mt-3 font-body text-sm leading-relaxed text-body-text">
                {copy.includesIntro}
              </p>
              <ul className="mt-6 space-y-3">
                {copy.includes.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle size={15} aria-hidden className="mt-1 shrink-0 text-accent-green" />
                    <span className="font-body text-base leading-relaxed text-body-text">{item}</span>
                  </li>
                ))}
              </ul>
            </AnimatedSection>
            <AnimatedSection variant="fade-up" delay={0.1} className="bg-surface-card p-8 lg:p-10">
              <h2 className="font-display text-[clamp(1.6rem,3vw,2.2rem)] leading-tight tracking-tight text-ink">
                {labels.when}
              </h2>
              <ul className="mt-6 space-y-3">
                {copy.when.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <ArrowRight size={15} aria-hidden className="mt-1 shrink-0 text-accent-blue rtl:-scale-x-100" />
                    <span className="font-body text-base leading-relaxed text-body-text">{item}</span>
                  </li>
                ))}
              </ul>
            </AnimatedSection>
          </div>
        </Section>

        <BusinessModelSection t={tModel} />

        <FaqBlock
          locale={locale}
          pagePath={`/${locale}${path}`}
          badge={labels.faqBadge}
          headline={t("labels.faqHeadline", { name: copy.name })}
          items={[...copy.faq, labels.startFaq]}
        />

        <Section>
          <h2 className="font-display text-[clamp(1.6rem,3vw,2.2rem)] leading-tight tracking-tight text-ink">
            {labels.related}
          </h2>
          <ul className="mt-8 grid gap-3 sm:grid-cols-3">
            {related.map((s) => (
              <li key={s.slug}>
                <Link
                  href={`/${locale}${servicePath(s.slug)}`}
                  className="group flex h-full flex-col rounded-ds-lg border border-hairline-strong bg-surface-card p-6 transition-colors hover:bg-surface-elevated"
                >
                  <span className="font-sans text-base font-medium text-ink">{all[s.slug].name}</span>
                  <span className="mt-2 font-body text-sm leading-relaxed text-body-text">
                    {all[s.slug].summary}
                  </span>
                </Link>
              </li>
            ))}
            <li>
              <Link
                href={`/${locale}${servicePath()}`}
                className="flex h-full min-h-11 items-center justify-between gap-2 rounded-ds-lg border border-dashed border-hairline-strong p-6 font-sans text-base font-medium text-ink transition-colors hover:bg-surface-card"
              >
                {labels.allServices}
                <ArrowRight size={15} aria-hidden className="shrink-0 rtl:-scale-x-100" />
              </Link>
            </li>
          </ul>
        </Section>

        <ServiceCta
          locale={locale}
          type={service.contactType}
          title={labels.ctaTitle}
          body={labels.ctaBody}
          button={labels.start}
        />
        <Footer t={tFooter} locale={locale} />
      </main>
    </>
  );
}
