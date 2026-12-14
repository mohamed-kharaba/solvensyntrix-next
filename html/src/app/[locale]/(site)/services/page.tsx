import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { AnimatedSection } from "@/components/animated-section";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ContactLink } from "@/components/contact-link";
import { Section } from "@/components/section";
import { BusinessModelSection } from "@/components/sections/business-model-section";
import { Footer } from "@/components/sections/footer";
import { Navbar } from "@/components/sections/navbar";
import { ServiceCta } from "@/components/services/service-cta";
import { ServicesHubStructuredData } from "@/components/structured-data";
import { pageMetadata } from "@/lib/page-metadata";
import { SERVICE_GROUPS, SERVICES, servicePath } from "@/lib/services";
import { CONTENT_UPDATED } from "@/lib/site";
import type { ServiceCopy, ServiceLabels } from "@/components/services/types";

interface PageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "services" });
  return pageMetadata({
    locale,
    path: servicePath(),
    title: t("hub.metaTitle"),
    description: t("hub.metaDescription"),
  });
}

export default async function ServicesHubPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  const [t, tMeta, tFooter, tModel] = await Promise.all([
    getTranslations({ locale, namespace: "services" }),
    getTranslations({ locale, namespace: "meta" }),
    getTranslations({ locale, namespace: "footer" }),
    getTranslations({ locale, namespace: "businessModel" }),
  ]);
  const copy = t.raw("items") as Record<string, ServiceCopy>;
  const labels = t.raw("labels") as ServiceLabels;

  return (
    <>
      <ServicesHubStructuredData
        locale={locale}
        name={t("hub.breadcrumb")}
        description={t("hub.metaDescription")}
        homeName={tMeta("homeBreadcrumb")}
        services={SERVICES.map((s) => ({ name: copy[s.slug].name, path: servicePath(s.slug) }))}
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
                { label: t("hub.breadcrumb") },
              ]}
            />
            <AnimatedSection variant="rise" className="mt-6">
              <span className="mb-6 inline-flex items-center rounded-ds-full border border-hairline-strong bg-surface-elevated px-3 py-1 font-sans text-xs text-body-text">
                {t("hub.badge")}
              </span>
              <h1 className="max-w-3xl font-display text-[clamp(2.2rem,5vw,4rem)] leading-[1.05] tracking-tight text-ink">
                {t("hub.title")}
              </h1>
              <p className="mt-6 max-w-2xl font-body text-lg leading-relaxed text-body-text">
                {t("hub.intro")}
              </p>
              <ContactLink
                locale={locale}
                type="general"
                className="mt-8 inline-flex h-11 items-center gap-2 rounded-ds-md bg-ink px-5 font-sans text-sm font-medium text-canvas transition-colors hover:bg-surface-light"
              >
                {labels.start}
                <ArrowRight size={15} aria-hidden className="rtl:-scale-x-100" />
              </ContactLink>
            </AnimatedSection>
          </div>
        </section>

        {SERVICE_GROUPS.map((group) => (
          <Section key={group} id={group}>
            <AnimatedSection variant="fade-up">
              <h2 className="font-display text-[clamp(1.8rem,3.5vw,2.6rem)] leading-none tracking-tight text-ink">
                {labels.groups[group].title}
              </h2>
              <p className="mt-4 max-w-2xl font-body text-base leading-relaxed text-body-text">
                {labels.groups[group].body}
              </p>
            </AnimatedSection>
            <ul className="mt-10 grid gap-px overflow-hidden rounded-ds-lg border border-hairline-strong bg-hairline sm:grid-cols-3">
              {SERVICES.filter((s) => s.group === group).map((s) => (
                <li key={s.slug} className="bg-surface-card">
                  <Link
                    href={`/${locale}${servicePath(s.slug)}`}
                    className="group flex h-full flex-col p-7 transition-colors hover:bg-surface-elevated"
                  >
                    <h3 className="font-sans text-lg font-medium leading-snug text-ink">
                      {copy[s.slug].name}
                    </h3>
                    <p className="mt-3 flex-1 font-body text-sm leading-relaxed text-body-text">
                      {copy[s.slug].summary}
                    </p>
                    <span className="mt-6 inline-flex items-center gap-2 font-sans text-sm text-ink">
                      {labels.viewService}
                      <ArrowRight
                        size={14}
                        aria-hidden
                        className="transition-transform group-hover:translate-x-0.5 rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5"
                      />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </Section>
        ))}

        <Section>
          <AnimatedSection variant="fade-up">
            <div className="rounded-ds-lg border border-hairline-strong bg-surface-card p-8 lg:p-10">
              <h2 className="font-display text-[clamp(1.6rem,3vw,2.2rem)] leading-tight tracking-tight text-ink">
                {labels.more.title}
              </h2>
              <p className="mt-4 max-w-2xl font-body text-base leading-relaxed text-body-text">
                {labels.more.body}
              </p>
              <Link
                href={`/${locale}/#what-we-build`}
                className="mt-6 inline-flex min-h-11 items-center gap-2 font-sans text-sm font-medium text-ink underline-offset-4 hover:underline"
              >
                {labels.more.link}
                <ArrowRight size={14} aria-hidden className="rtl:-scale-x-100" />
              </Link>
            </div>
          </AnimatedSection>
        </Section>

        <BusinessModelSection t={tModel} />

        <ServiceCta
          locale={locale}
          type="general"
          title={labels.ctaTitle}
          body={labels.ctaBody}
          button={labels.start}
        />
        <Footer t={tFooter} locale={locale} />
      </main>
    </>
  );
}
