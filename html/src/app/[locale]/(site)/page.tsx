import { HeroSection } from "@/components/sections/hero-section";
import { AboutSection } from "@/components/sections/about-section";
import { WhyNowSection } from "@/components/sections/why-now-section";
import { WhatWeBuildSection } from "@/components/sections/what-we-build-section";
import { BusinessModelSection } from "@/components/sections/business-model-section";
import { ValuePropositionSection } from "@/components/sections/value-proposition-section";
import { VisionSection } from "@/components/sections/vision-section";
import { GovernanceSection } from "@/components/sections/governance-section";
import { CtaSection } from "@/components/sections/cta-section";
import { ContactSection } from "@/components/sections/contact-section";
import { FaqSection } from "@/components/sections/faq-section";
import { PartnersSection } from "@/components/sections/partners-section";
import { Navbar } from "@/components/sections/navbar";
import { Footer } from "@/components/sections/footer";
import { ServicesStructuredData } from "@/components/structured-data";
import { getTranslations, setRequestLocale } from "next-intl/server";

interface PageProps {
  params: Promise<{ locale: string }>;
}

export default async function LandingPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  const [
    tHero,
    tPartners,
    tWhyNow,
    tWhatWeBuild,
    tBusinessModel,
    tValueProp,
    tVision,
    tCta,
    tFooter,
    tMeta,
  ] = await Promise.all([
    getTranslations({ locale, namespace: "hero" }),
    getTranslations({ locale, namespace: "partners" }),
    getTranslations({ locale, namespace: "whyNow" }),
    getTranslations({ locale, namespace: "whatWeBuild" }),
    getTranslations({ locale, namespace: "businessModel" }),
    getTranslations({ locale, namespace: "valueProposition" }),
    getTranslations({ locale, namespace: "vision" }),
    getTranslations({ locale, namespace: "cta" }),
    getTranslations({ locale, namespace: "footer" }),
    getTranslations({ locale, namespace: "meta" }),
  ]);

  const serviceCards = tWhatWeBuild.raw("cards") as {
    number: string;
    title: string;
    points: string[];
  }[];

  return (
    <>
      <ServicesStructuredData
        locale={locale}
        pageName={tMeta("title")}
        catalogName={tMeta("servicesCatalog")}
        cards={serviceCards}
      />
      <Navbar locale={locale} />
      <main className="overflow-hidden">
        <HeroSection t={tHero} locale={locale} />
        <PartnersSection
          badge={tPartners("badge")}
          headline={tPartners("headline")}
          techLabel={tPartners("techLabel")}
        />
        <AboutSection />
        <WhyNowSection t={tWhyNow} />
        <WhatWeBuildSection t={tWhatWeBuild} locale={locale} />
        <BusinessModelSection t={tBusinessModel} />
        <ValuePropositionSection t={tValueProp} />
        <VisionSection t={tVision} />
        <GovernanceSection />
        <CtaSection t={tCta} locale={locale} />
        <FaqSection locale={locale} />
        <ContactSection />
        <Footer t={tFooter} locale={locale} />
      </main>
    </>
  );
}
